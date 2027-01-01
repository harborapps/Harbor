import * as THREE from 'three'
import type { Front } from './city'
import { ALLCHIPS, BIZ, CHIPS, HOMES, TILL, clock } from './extra'
import type { Game } from './game'
import type { Human } from './humans'
import { Pet } from './pets'
import { SPECS, type Vehicle } from './vehicles'
import { mat, mulberry, pick, wrap } from './util'
import type { Owned } from './dealer'
type P2 = { x: number; z: number }
const D = (a: P2, b: P2) => Math.hypot(a.x - b.x, a.z - b.z)

/** Clock, property, planes, lost chips and the things that just happen on these streets. */
export class World {
  group = new THREE.Group(); chips: { id: string; x: number; y: number; z: number; i: number }[] = []; private cm!: THREE.InstancedMesh; way: { x: number; z: number; y: number; n: string } | null = null; ev: { k: string; t: number; tick: (dt: number) => boolean; end: () => void; at: () => P2; use?: () => void; act?: string; r?: number } | null = null; next = 95; private planes: Vehicle[] = []; private ps = 0; private last = -1; private bz = 0
  constructor(public g: Game) {}
  /** Called for each new map. */
  spawn() {
    const g = this.g; this.stop(); this.group.clear(); this.way = null; this.next = 80 + Math.random() * 60; this.planes = []; this.last = -1; g.city.air.stands.forEach((_, i) => this.stand(i)); this.lay(); this.sky(true)
  }
  private stand(i: number) { const g = this.g, s = g.city.air.stands[i], v = g.add(s.t, pick(s.t === 'jet' ? [0xf2f2f0, 0x16181c] : [0xe8b820, 0xc22a20, 0x2f6fc2, 0xe8e4d8])); v.place(s.x, s.z, s.h, 0); v.keep = true; v.driver = false; v.mode = 'idle'; this.planes[i] = v }
  // ---------- homes ----------
  door(id: string): Front { const c = this.g.city, sp = c.spots, t = c.places.find(p => p.id === 'trailer0'); if (id === 'trailer' && t) return t; if (id === 'house' && sp.pool) return { ...sp.pool, nx: 0, nz: 1, y: 0.15 }; if (id === 'estate' && sp.estate3) return { ...sp.estate3, nx: 0, nz: 1, y: 0.15 }; const i = Math.max(0, ['motel', 'studio', 'house', 'pent'].indexOf(id)); return this.g.mis.addr('home-' + id, [260, 180, 300, 40][i] * (c.cfg.kind === 'strip' ? 1 : 0.8), [900, 460, 900, 260][i]) }
  homeDoor() { return this.door(this.g.save.home) }
  atHome() { const g = this.g; if (g.room || g.me.down) return null; const p = { x: g.px, z: g.pz }; return g.save.homes.map(h => ({ h, d: this.door(h) })).find(q => D(q.d, p) < (g.car ? 8 : 3)) || null }
  get spaces() { return Math.max(...this.g.save.homes.map(h => HOMES.find(q => q.id === h)!.cars)) }
  buyHome(id: string) { const S = this.g.save, h = HOMES.find(q => q.id === id)!; if (S.homes.includes(id) || S.cash < h.price) return; S.cash -= h.price; S.homes = [...S.homes, id]; S.home = id; S.lf.sold = S.lf.sold.filter(q => q !== id); this.g.snd.cash(); this.g.persist(); this.g.autosave() }
  /** What a buyer offers for a place you no longer need. The last roof over your head is not for sale. */
  offerFor(id: string) { return id === 'trailer' ? 12000 : Math.round((HOMES.find(q => q.id === id)?.price || 1000) * 0.6) }
  sellHome(id: string) { const S = this.g.save; if (!S.homes.includes(id) || S.homes.length < 2) return; S.homes = S.homes.filter(h => h !== id); S.lf.sold = [...S.lf.sold, id]; if (S.home === id) S.home = S.homes[S.homes.length - 1]; S.cash += this.offerFor(id); this.g.snd.cash(); this.g.persist(); this.g.autosave() }
  /** Pull up outside in a stolen car and it is yours. */
  stash() {
    const g = this.g, v = g.car, S = g.save; if (!v || v.own || v.heli || v.s.id === 'tow' || v.s.id === 'beater') return false; if (g.heat) { g.toast('Not with the police watching your driveway.', 3); return false } if (g.mis.on) { return false } if (S.cars.length >= this.spaces) { g.toast('Your garage is full.', 3); return false }
    const o: Owned = { ...v.loose, t: v.s.id, c: v.color, rim: v.rim === 0xffffff ? undefined : v.rim, n: v.glass ? 'A+ Glass truck' : v.s.id === 'police' ? 'Borrowed police car' : v.s.name, glass: v.glass || undefined }; S.cars = [...S.cars, o]; v.own = o; g.snd.cash(); g.toast(`The ${o.n} is in your garage now. It has always been in your garage.`, 5); g.persist(); return true
  }
  // ---------- businesses ----------
  owns(id: string) { return this.g.save.biz[id] !== undefined }
  buyBiz(id: string) { const S = this.g.save, b = BIZ.find(q => q.id === id)!; if (this.owns(id) || !b.price || S.cash < b.price) return; S.cash -= b.price; S.biz = { ...S.biz, [id]: 0 }; this.g.snd.cash(); this.g.persist() }
  get tills() { return Math.floor(BIZ.reduce((a, b) => a + (this.g.save.biz[b.id] || 0) * b.rate, 0)) }
  collect() { const S = this.g.save, n = this.tills; if (n < 1) return 0; S.cash += n; S.biz = Object.fromEntries(Object.keys(S.biz).map(k => [k, 0])); this.g.snd.cash(); this.g.persist(); return n }
  // ---------- time ----------
  sky(force = false) { const m = Math.floor(this.g.save.time * 2) / 2; if (force || m !== this.last) { this.last = m; this.g.e.setTime(m) } }
  sleep(to?: number) { const g = this.g, S = g.save; const t = to ?? (S.time >= 6 * 60 && S.time < 19 * 60 ? 19 * 60 + 30 : 8 * 60); if (t < S.time) S.lf.day = (S.lf.day || 1) + 1; S.time = t; g.hp = 100; g.stam = 1; g.buff.stam = Math.max(g.buff.stam, 90); this.sky(true); g.persist(); g.autosave(); g.toast(`You slept until ${clock(t)}. ${pick(['Nobody came in through the window.', 'You dreamed about soup.', 'The neighbors were fighting. The neighbors won.'])}`, 5) }
  // ---------- lost chips ----------
  private lay() {
    const g = this.g, c = g.city, id = g.map.id, n = CHIPS[id], r = mulberry(4242 + id.length * 77); this.chips = []; const roofs = c.roofs.filter((_, i) => i % 2 === 0).slice(0, 3); let k = 0; for (const f of roofs) if (k < n) this.chips.push({ id: id + k, i: k++, x: f.x, y: f.y + 0.9, z: f.z })
    const A = c.air; for (const [x, z] of [[A.rx, A.z0 + 16], [c.X0 - 70, c.Z1 - 60]]) this.chips.push({ id: id + k, i: k++, x, y: (x < c.X0 ? -0.35 : 0) + 0.9, z })
    for (let q = 0; q < 9000 && k < n; q++) { const b = c.blocks[Math.floor(r() * c.core)], x = b.x0 + 2 + r() * (b.x1 - b.x0 - 4), z = b.z0 + 2 + r() * (b.z1 - b.z0 - 4); if ([[0, 0], [0.9, 0], [-0.9, 0], [0, 0.9], [0, -0.9]].some(([a, e]) => c.hash.solid(x + a, 0.8, z + e)) || !c.hash.los(x, z, b.x0 + 1, z, 1) && !c.hash.los(x, z, b.x1 - 1, z, 1) && !c.hash.los(x, z, x, b.z0 + 1, 1) && !c.hash.los(x, z, x, b.z1 - 1, 1) || this.chips.some(o => D(o, { x, z }) < (q < 5000 ? 110 : 50))) continue; this.chips.push({ id: id + k, i: k++, x, y: 1.05, z }) }
    const t = document.createElement('canvas'); t.width = t.height = 128; const q = t.getContext('2d')!; q.fillStyle = '#c4142a'; q.fillRect(0, 0, 128, 128); q.fillStyle = '#fff4d8'; for (let i = 0; i < 8; i++) { q.save(); q.translate(64, 64); q.rotate(i * Math.PI / 4); q.fillRect(-9, -64, 18, 20); q.restore() } q.beginPath(); q.arc(64, 64, 34, 0, 7); q.fill(); q.fillStyle = '#c4142a'; q.font = 'bold 34px Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('500', 64, 66); const tx = new THREE.CanvasTexture(t); tx.colorSpace = THREE.SRGBColorSpace
    this.cm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.42, 0.09, 28).rotateX(Math.PI / 2), [new THREE.MeshBasicMaterial({ color: 0xffd24a }), new THREE.MeshBasicMaterial({ map: tx, color: 0xffffff }), new THREE.MeshBasicMaterial({ map: tx, color: 0xffffff })], n); this.cm.frustumCulled = false; this.group.add(this.cm)
  }
  left(id = this.g.map.id) { return CHIPS[id] - this.g.save.chips.filter(c => c.startsWith(id)).length }
  hint() { const S = this.g.save, p = { x: this.g.px, z: this.g.pz }, c = this.chips.filter(o => !S.chips.includes(o.id)).sort((a, b) => D(a, p) - D(b, p))[0]; if (!c || S.cash < 1000) return false; S.cash -= 1000; this.go(c.x, c.z, 'a lost chip', c.y - 0.9); this.g.persist(); return true }
  go(x: number, z: number, n: string, y = 0.15) { this.way = { x, z, y, n }; this.g.routeT = 0 }
  private take(c: { id: string }) {
    const g = this.g, S = g.save; S.chips = [...S.chips, c.id]; S.cash += 500; const n = S.chips.length; g.snd.cash(); if (this.way?.n === 'a lost chip') this.way = null
    if (n >= ALLCHIPS && !S.fits.includes('chip')) { S.cash += 1000000; S.fits = [...S.fits, 'chip']; g.toast('All 50 lost chips. $1,000,000, and a suit made of them is in your closet.', 9) } else if (n % 10 === 0) { S.cash += 10000; g.toast(`${n} of ${ALLCHIPS} lost chips. $10,000 bonus.`, 5) } else g.toast(`Lost chip, $500. ${n} of ${ALLCHIPS}.`, 3); g.persist()
  }
  // ---------- each frame ----------
  tick(dt: number) {
    const g = this.g, S = g.save; S.time += dt; if (S.time >= 1440) { S.time -= 1440; S.lf.day = (S.lf.day || 1) + 1 } this.sky(); if ((this.bz += dt) > 1) { for (const k in S.biz) S.biz[k] = Math.min(TILL, S.biz[k] + this.bz / 60); this.bz = 0 } if (g.room) return
    const p = { x: g.px, z: g.pz }; for (const c of this.chips) if (!S.chips.includes(c.id) && Math.abs(c.x - p.x) < 4 && Math.abs(c.z - p.z) < 4 && Math.abs(g.py + 0.9 - c.y) < 3 && D(c, p) < (g.car ? 3.4 : 1.7)) this.take(c)
    if (this.way && D(this.way, p) < (g.car ? 9 : 4)) this.way = null
    if ((this.ps -= dt) < 0) { this.ps = 6; this.planes.forEach((v, i) => { const s = g.city.air.stands[i]; if (v !== g.car && (v.dead || v.hp <= 0 || !g.vs.includes(v) || D(v, s) > 60) && D(s, p) > 90) { if (g.vs.includes(v) && D(v, p) > 90) { g.vs = g.vs.filter(q => q !== v); g.e.scene.remove(v.root) } if (!g.vs.includes(v)) this.stand(i) } }) }
    if (this.ev) { this.ev.t += dt; if (this.ev.tick(dt) || this.ev.t > 80 || D(this.ev.at(), p) > 260) this.stop() } else if ((this.next -= dt) < 0) { this.next = 100 + Math.random() * 80; if (!g.mis.on && !g.heat && !g.crime.stand && g.py < 5 && !g.thief) this.happen() }
  }
  draw(t: number) { if (!this.cm) return; const S = this.g.save, near = this.g.room ? [] : this.chips; let n = 0; for (const c of near) if (!S.chips.includes(c.id)) this.cm.setMatrixAt(n++, mat(c.x, c.y + Math.sin(t * 2 + c.i) * 0.12, c.z, t * 2.2 + c.i)); this.cm.count = n; this.cm.instanceMatrix.needsUpdate = true; this.group.visible = !this.g.room }
  stop() { const e = this.ev; if (!e) return; this.ev = null; e.end() }
  near() { const e = this.ev, g = this.g; return e?.use && e.act && !g.car && !g.room && !g.me.down && D(e.at(), g.me) < (e.r ?? 3) ? e : null }
  // ---------- street events ----------
  happen(k?: string) {
    const g = this.g, c = g.city, p = { x: g.px, z: g.pz }, grp = new THREE.Group(), mine: Human[] = []; this.group.add(grp); const clear = () => { this.group.remove(grp); grp.traverse((o: any) => o.geometry?.dispose()); for (const h of mine) { h.role = ''; h.keep = false; h.ai = null; if (h.st === 'dance' || h.st === 'npc') { h.st = 'walk'; h.block = -1 } } }
    const person = (x: number, z: number, o: Partial<Human>) => { const h = g.human(x, z, 'dance'); Object.assign(h, { robbed: true, asked: true, neck: false, ring: false, keep: true, ...o }); mine.push(h); return h }, kind = k || pick(['float', 'tiger', 'wedding', 'truck'])
    if (kind === 'float') { // a giant inflatable burger, off its leash
      const R = 3.4, vert = Math.random() < 0.5, road = (vert ? c.rx : c.rz).reduce((m, r) => (Math.abs(r.c - (vert ? p.x : p.z)) < Math.abs(m.c - (vert ? p.x : p.z)) ? r : m)), s = Math.random() < 0.5 ? 1 : -1, o = { x: vert ? road.c : p.x - s * 75, z: vert ? p.z - s * 75 : road.c }, B = new THREE.Group(), m = (g2: THREE.BufferGeometry, col: number, y: number, sy: number) => { const q = new THREE.Mesh(g2, new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })); q.position.y = y; q.scale.y = sy; q.castShadow = true; B.add(q) }, sp = new THREE.SphereGeometry(R, 26, 16); m(sp, 0xd9903a, 0.9, 0.75); m(new THREE.CylinderGeometry(R * 1.05, R * 1.05, 0.7, 26), 0x5a2a14, 0.1, 1); m(new THREE.CylinderGeometry(R * 1.12, R * 1.0, 0.35, 9), 0x4aa83a, 0.6, 1); m(sp, 0xc98030, -0.8, 0.6); grp.add(B); let roll = 0; const v = 8.5 * s; g.toast('A parade float got loose. It is a burger. It is not stopping.', 5)
      this.ev = { k: kind, t: 0, at: () => o, end: clear, tick: dt => { if (vert) o.z += v * dt; else o.x += v * dt; roll += Math.abs(v) / R * dt; B.position.set(o.x, R * 0.86, o.z); B.rotation.set(vert ? roll * s : 0, 0, vert ? 0 : -roll * s); for (const h of g.hs) if (!h.down && !h.veh && D(h, o) < R + 0.3 && h.y < 4) { h.knock((h.x - o.x) * 2.4, (h.z - o.z) * 2.4, 4); g.say(h, pick(['BURGER!', 'I am a VEGAN!', 'Not like this!']), 2) } for (const q of g.vs) if (q.y < 3 && D(q, o) < R + 1.7) { const a = Math.atan2(q.x - o.x, q.z - o.z); q.vx += Math.sin(a) * 26 * dt; q.vz += Math.cos(a) * 26 * dt; if (q.mode === 'traffic' || q.mode === 'parked') { q.mode = 'idle'; q.turn = null } } if (!g.car && !g.me.down && D(g.me, o) < R + 0.4 && g.py < 4) { g.me.knock((g.me.x - o.x) * 2.6, (g.me.z - o.z) * 2.6, 5); g.harm(18); g.shake = 0.8; g.snd.punch(); g.toast('Flattened by lunch.', 3) } return o.x < c.X0 - 20 || o.x > c.X1 + 20 || o.z < c.Z0 - 20 || o.z > c.Z1 + 20 } }
    } else if (kind === 'tiger') {
      const q = g.mis.walk(p, 28, 60), T = new Pet('tiger', true); T.x = q.x; T.z = q.z; T.y = 0.15; grp.add(T.root); let to = g.mis.walk(q, 6, 40), done = false; g.toast('Somebody lost a tiger. There is a reward for whoever calms it down.', 5); this.way = { x: q.x, z: q.z, y: 0.15, n: 'the loose tiger' }
      this.ev = { k: kind, t: 0, at: () => T, end: () => { clear(); if (this.way?.n === 'the loose tiger') this.way = null }, act: 'Scratch behind its ears', r: 2.6, use: () => { done = true; if (Math.random() < 0.8 || g.save.pets.includes('tiger')) { g.save.cash += 1500; g.snd.cash(); g.crime.karma(6, 'calmed a tiger'); g.persist(); g.toast('It purrs like a truck. The owner pays you $1,500 and asks you to forget his name.', 6) } else { T.roar = 1; g.harm(45); g.snd.tone(115, 0.9, 'sawtooth', 0.32, 0, 58); g.toast('That was not its scratching spot.', 4) } }, tick: dt => { if (D(T, to) < 2) to = g.mis.walk(T, 6, 40); const a = Math.atan2(to.x - T.x, to.z - T.z); T.h += wrap(a - T.h) * Math.min(1, dt * 3); T.sp = D(T, p2()) < 5 ? 0 : 2.3; T.x += Math.sin(T.h) * T.sp * dt; T.z += Math.cos(T.h) * T.sp * dt; if (c.hash.push(T, 0.15, 0.6, { nx: 0, nz: 0 })) to = g.mis.walk(T, 6, 40); T.y = Math.max(0, c.ground(T.x, T.z)); T.sync(dt); if (this.way?.n === 'the loose tiger') { this.way.x = T.x; this.way.z = T.z } for (const h of g.hs) if ((h.st === 'walk' || h.st === 'drunk') && D(h, T) < 8) { h.st = 'flee'; h.t = 1; if (Math.random() < 0.2) g.say(h, pick(['TIGER!', 'That is a TIGER!', 'I am going back to Ohio!']), 2) } return done } }
      const p2 = () => ({ x: g.px, z: g.pz })
    } else if (kind === 'wedding') { // nine drunk people and no plan, dancing across a road
      const R = c.rz.reduce((m, r) => (Math.abs(r.c - p.z) < Math.abs(m.c - p.z) ? r : m)), i = Math.max(0, c.rx.findIndex(r => r.c > p.x)), a = c.rx[Math.max(0, i - 1)], b = c.rx[Math.min(c.rx.length - 1, Math.max(1, i))], x = Math.abs((a.c + b.c) / 2 - p.x) > 22 ? (a.c + b.c) / 2 : (a.c + b.c) / 2 + 24, z = R.c, w = R.w / 2 - 1; for (let k = 0; k < 9; k++) person(x + (k % 3) * 1.4 - 1.4, z - w + k * (w * 2 / 8), k === 0 ? { fem: true, shirt: [1.1, 1.1, 1.1], pants: [1.1, 1.1, 1.1], robe: true, hat: 0 } : k === 1 ? { fem: false, shirt: [0.02, 0.02, 0.03], pants: [0.02, 0.02, 0.03], hat: 0 } : { fem: k % 2 === 0, shirt: [0.7, 0.25, 0.5] }); g.toast('A wedding party is dancing in the road. Honk, wait, or congratulate them.', 5); let paid = false
      this.ev = { k: kind, t: 0, at: () => ({ x, z }), end: clear, act: 'Congratulate them, $50', r: 7, use: () => { if (g.save.cash < 50) { g.toast('You are too broke to congratulate anybody.', 3); return } g.save.cash -= 50; paid = true; g.crime.karma(5, 'blessed a doomed marriage'); g.persist(); g.toast('“We met at the buffet!” They move to the sidewalk. It will not last, but tonight it is lovely.', 6) }, tick: () => paid || mine.filter(h => h.st === 'dance').length < 3 }
    } else { // an armored truck that did not latch its doors
      const q = g.mis.curb(g.mis.walk(p, 35, 80)), v = g.add('box', 0x3a4048); v.place(q.x, q.z, q.h); v.mode = 'idle'; v.driver = false; v.hp = 45; const N: { m: THREE.Mesh; x: number; z: number; got: boolean }[] = []; for (let k = 0; k < 12; k++) { const x = q.x - Math.sin(q.h) * (3 + k * 1.3) + (Math.random() - 0.5) * 4, z = q.z - Math.cos(q.h) * (3 + k * 1.3) + (Math.random() - 0.5) * 4; if (c.hash.solid(x, 0.5, z)) continue; const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.28), new THREE.MeshStandardMaterial({ color: 0x2f9a4a, emissive: 0x0c4a1c })); m.position.set(x, 0.3, z); m.rotation.y = k; grp.add(m); N.push({ m, x, z, got: false }) } g.toast('An armored truck lost its back door. And its cash. Finders, keepers, felons.', 5); let hot = false, sum = 0; this.way = { ...q, y: 0.15, n: 'the money truck' }
      this.ev = { k: kind, t: 0, at: () => q, end: () => { clear(); if (this.way?.n === 'the money truck') this.way = null; if (sum) g.persist() }, tick: () => { const m = { x: g.px, z: g.pz }; for (const o of N) if (!o.got && D(o, m) < (g.car ? 2.3 : 1.4)) { o.got = true; o.m.visible = false; const n = 100 + Math.floor(Math.random() * 40) * 10; sum += n; g.save.cash += n; g.snd.cash(); g.toast(`$${n}. Somebody will miss that.`, 1.6); if (!hot && sum > 900) { hot = true; g.addHeat(1.6) } } for (const h of g.hs) if (h.st === 'walk' && D(h, q) < 26 && Math.random() < 0.01) { const o = N.find(b => !b.got); if (o && D(h, o) < 3) { o.got = true; o.m.visible = false; g.say(h, 'Rent money!', 2); h.st = 'flee'; h.t = 0 } } return N.every(o => o.got) } }
    }
  }
}
export const carSpec = (t: string) => SPECS[t]
