import type { Game } from './game'
import * as THREE from 'three'
import { gear, type Tool, type Vehicle } from './vehicles'
import type { Prop } from './city'
import { clamp, damp, pick, wrap } from './util'

/** The skid steer waits at the ranch, and nowhere else. Forklifts: only ever behind the pet store, the casinos, the tow yard and the airport. */
type P2 = { x: number; z: number }
interface Site extends P2 { id: string; h: number; r: number; v: Vehicle | null; wait: number; k?: string }
const D = (a: P2, b: P2) => Math.hypot(a.x - b.x, a.z - b.z)
export class Lifts {
  sites: Site[] = []; private t = 0; private truck: Vehicle | null = null
  constructor(public g: Game) {}
  /** Finds the first open ground behind a building, going straight through from its front door. */
  spawn() {
    const c = this.g.city, H = c.hash, clear = (x: number, z: number, e = 1.1) => [[0, 0], [e, 0], [-e, 0], [0, e], [0, -e], [e, e], [-e, -e], [e, -e], [-e, e]].every(([a, b]) => !H.solid(x + a, 0.8, z + b)); this.sites = []; this.truck = null; this.t = 1; for (const o of this.gear) this.g.e.scene.remove(o.m); this.gear = []
    const back = (id: string, f: (P2 & { nx: number; nz: number }) | null | undefined) => { if (!f) return; let hit = false; for (let d = 3; d < 130; d += 0.5) { const x = f.x - f.nx * d, z = f.z - f.nz * d; if (H.solid(x, 0.8, z)) { hit = true; continue } if (!hit) continue; let best: Site | null = null; for (const o of [0, 6, -6, 12, -12, 18, -18, 24, -24]) for (const k of [0, 1, 2, 3, 4]) { const X = x - f.nx * k + Math.abs(f.nz) * o, Z = z - f.nz * k + Math.abs(f.nx) * o; if (!clear(X, Z) || c.ground(X, Z) < 0.1) continue; let r = 0; while (r < 9 && clear(X + Math.abs(f.nz) * (r + 1), Z + Math.abs(f.nx) * (r + 1)) && clear(X - Math.abs(f.nz) * (r + 1), Z - Math.abs(f.nx) * (r + 1))) r++; if (!best || r > best.r) best = { id, x: X, z: Z, h: f.nz ? Math.PI / 2 : 0, r, v: null, wait: 0 } } if (best) { this.sites.push(best); return } if (d > 110) return } }
    back('pet', c.petStore); c.casinos.forEach((q, i) => back('casino' + i, q)); if (c.yard) back('tow', { x: c.yard.shop.x, z: c.yard.shop.z, nx: 0, nz: 1 }); if (c.air) { const a = c.air.stands[3]; for (const [x, z] of [[a.x - 21, a.z], [a.x - 21, a.z + 10], [a.x + 22, a.z + 24]]) if (clear(x, z)) { this.sites.push({ id: 'air', x, z, h: 0, r: 7, v: null, wait: 0 }); break } } const S = c.spots; this.room('ranch', S.farm && { x: S.farm.x + 4, z: S.farm.z - 8 }, 0.5);
  }
  /** Open ground near a point, with room for a big machine. */
  private room(id: string, p: P2 | null | undefined, h: number) { if (!p) return; const c = this.g.city; for (let r = 0; r < 34; r += 2) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + r, x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r; if (c.ground(x, z) < 0.1 || this.sites.some(s => D(s, { x, z }) < 5)) continue; let ok = true; for (const X of [-2.2, 0, 2.2]) for (const Z of [-2.6, 0, 2.6]) if (c.hash.solid(x + X, 0.7, z + Z)) ok = false; if (ok) { this.sites.push({ id, x, z, h, r: 0, v: null, wait: 0, k: 'skid' }); return } } }
  site(id: string) { return this.sites.find(s => s.id === id) || null }
  private gone(v: Vehicle) { const g = this.g, i = g.vs.indexOf(v); if (i >= 0) g.vs.splice(i, 1); g.e.scene.remove(v.root); g.hs = g.hs.filter(h => h.veh !== v) }
  clear(id: string) { const s = this.site(id); if (s) { if (s.v && s.v !== this.g.car) this.gone(s.v); s.v = null; s.wait = 200 } }
  /** Taking one from a worker is a phone call. Taking a parked one is a phone call too, unless you are dressed for it. */
  busted(driven: boolean) { const g = this.g; g.heat = Math.max(g.heat, driven ? 3 : 2); g.eta = driven ? 3 : 5; g.scene = { x: g.px, z: g.pz }; g.unseen = 0; g.snd.bad(); setTimeout(() => g.toast(driven ? 'You threw a man off a forklift. Every radio on the block just lit up.' : 'You are not dressed like somebody who drives a forklift. Somebody called it in.', 4), 60) }
  /** The delivery truck finds its own way back to the pet store. */
  home(v: Vehicle) { v.mission = 1; this.t = 2 }
  // ---------- the forks ----------
  private hum = 0; private nag = 0
  /** What is sitting on the forks right now, if anything. */
  private under(v: Vehicle): { q?: Vehicle; p?: Prop } | null {
    const g = this.g, big = v.s.id === 'skid', s = Math.sin(v.h), c = Math.cos(v.h), P = (big ? [1.42, 1.75, 2.1] : [0.98, 1.3, 1.62]).flatMap(z => (big ? [-0.6, 0.6] : [-0.24, 0.24]).map(x => ({ x: v.x + s * z + c * x, z: v.z + c * z - s * x })))
    let best: Vehicle | null = null, bn = 1; for (const q of g.vs) { if (q === v || q.towed || q.tow || !['car', 'moto'].includes(q.s.kind) || Math.abs(q.y - v.y) > 1 || D(q, v) > q.s.L / 2 + 3) continue; const a = Math.sin(q.h), b = Math.cos(q.h), n = P.filter(p => { const dx = p.x - q.x, dz = p.z - q.z; return Math.abs(dx * b - dz * a) < q.s.W / 2 + 0.05 && Math.abs(dx * a + dz * b) < q.s.L / 2 + 0.05 }).length; if (n > bn) { bn = n; best = q } } if (best) return { q: best }
    const R = big ? 1.75 : 1.3, m = { x: v.x + s * R, z: v.z + c * R }; let p0: Prop | null = null, bd = big ? 0.95 : 0.72; for (const p of g.city.props) { if (Math.abs(p.x - m.x) > 1 || Math.abs(p.z - m.z) > 1 || p.y > v.y + 0.8) continue; const d = D(p, m); if (d < bd) { bd = d; p0 = p } } return p0 ? { p: p0 } : null
  }
  private grab(v: Vehicle) {
    const g = this.g, u = this.under(v); if (!u) return; const o = (u.q || u.p)!, dx = o.x - v.x, dz = o.z - v.z, s = Math.sin(v.h), c = Math.cos(v.h), q = u.q, L = { ...u, z: dx * s + dz * c - v.reach(), x: dx * c - dz * s, dh: (q ? q.h : u.p!.a) - v.h, h0: v.up, keep: q ? q.keep : false }
    if (q) {
      if (q.lock) { if (g.t > this.nag) { this.nag = g.t + 6; g.life.touchy(q) } return } if (q.speed > 2.5) return; const worker = g.save.fit === 'worker'
      if (q.driver && !q.s.seat && q.mode !== 'parked') { const cop = q.s.id === 'police', h = g.human(q.x + Math.cos(q.h) * (q.s.W / 2 + 0.9), q.z - Math.sin(q.h) * (q.s.W / 2 + 0.9), cop ? 'cop' : 'angry'); g.say(h, pick(cop ? ['That is a POLICE car! That is MY police car!', 'Put it down! Put the car DOWN!'] : ['I am IN this! I WAS in this!', 'Why are we going UP?', 'Put me down! Put my CAR down!', 'Is this a tow zone or a SHELF?']), 4); g.addHeat(cop ? 2 : 0.5) }
      q.mode = 'idle'; q.driver = false; q.turn = null; q.siren = false; q.keep = true; q.lights(false); q.vx = q.vz = q.f = 0; v.tow = q; q.towed = v; if (!q.own && !q.mission && !worker && g.seen(60)) { g.addHeat(0.8); g.toast('A cop just watched you pick up a car. Like, pick it UP.', 4) } else g.toast(pick([`One ${q.s.name}, going up.`, 'It creaks. Everything creaks. It holds.', v.s.id === 'skid' ? 'Rated for 3,800 pounds. The rating is a suggestion.' : 'The manual says two tons. The manual is a coward.']), 3)
    } else { g.city.pick(u.p!); if (u.p!.k === 1) { g.e.puff(u.p!.x, 0.3, u.p!.z, { n: 40, v: 0.9, up: 9, l: 1.8, s: 0.35, g: 9, c: 0x9fd0ff }); g.toast('That was attached to the city.', 3) } } v.load = L; g.snd.crash(0.12)
  }
  private release(v: Vehicle) { const g = this.g, L = v.load!; if (L.q) { const q = L.q; q.towed = null; v.tow = null; q.y = g.city.ground(q.x, q.z); q.pitch = q.roll = 0; q.vx = q.vz = q.f = 0; q.keep = L.keep; q.life = 0 } else if (L.p) { g.city.carry(L.p, L.p.x, g.city.ground(L.p.x, L.p.z), L.p.z, L.p.a); g.city.putDown(L.p) } v.load = null; g.snd.crash(0.1) }
  /** Every frame, for every forklift: move the forks, and whatever is on them. */
  private forks(v: Vehicle, dt: number) {
    const g = this.g, me = v === g.car && !g.panel, hi = me && (g.k('KeyQ') || !!g.touch.up), lo = me && (g.k('KeyZ') || !!g.touch.down), was = v.up, L0 = v.load; if (L0?.q && (L0.q.hp <= -20 || !g.vs.includes(L0.q) || v.tow !== L0.q)) { L0.q.towed = null; if (v.tow === L0.q) v.tow = null; v.load = null }
    if (hi !== lo) { if (hi && !v.load && !v.full && v.up < 0.6 && (v.s.id === 'lift' || v.tool === 'bucket')) this.grab(v); const sp = (v.load?.q ? 0.62 : 1) * (1 + 0.25 * (v.p.eng || 0)); v.up = clamp(v.up + (hi ? sp : -sp) * dt, 0, v.s.id === 'skid' ? 2.85 : 2.05); if (v.load && lo && v.up <= v.load.h0) this.release(v); if (v.up !== was && (this.hum -= dt) < 0) { this.hum = 0.16; g.snd.tone(hi ? 96 + v.up * 26 : 84 + v.up * 20, 0.2, 'sawtooth', 0.035) } }
    v.pose(); if (v.tool === 'mulcher') this.mulch(v, dt); const L = v.load; if (!L) return; const lz = L.z + v.reach(); const s = Math.sin(v.h), c = Math.cos(v.h), x = v.x + s * lz + c * L.x, z = v.z + c * lz - s * L.x, y = Math.max(0, v.up - L.h0), a = v.h + L.dh
    if (L.q) { const q = L.q; q.x = x; q.z = z; q.y = v.y + y + 0.01; q.h = a; q.f = 0; q.vx = v.vx; q.vz = v.vz; q.roll = damp(q.roll, clamp(-L.x * 0.05, -0.12, 0.12), 4, dt) } else if (L.p) g.city.carry(L.p, x, v.y + y + 0.02, z, a)
  }
  // ---------- attachments ----------
  gear: { k: Tool; x: number; z: number; h: number; m: THREE.Object3D }[] = []; offer: 'Connect' | 'Release' | null = null; private near: Lifts['gear'][number] | null = null
  private drop(k: Tool, x: number, z: number, h: number) { const g = this.g, m = gear(k); m.position.set(x, g.city.ground(x, z) + 0.3, z); m.rotation.y = h; g.e.scene.add(m); this.gear.push({ k, x, z, h, m }) }
  private lose(o: Lifts['gear'][number]) { this.g.e.scene.remove(o.m); this.gear = this.gear.filter(q => q !== o) }
  /** One of each always lives at the ranch. Put back only while nobody is looking. */
  private stock(p: P2) { const s = this.site('ranch'); if (!s || D(s, p) < 110) return; for (const [k, a] of [['mulcher', 3.6], ['bucket', -3.6]] as [Tool, number][]) { if (this.gear.some(o => o.k === k && D(o, s) < 60) || (k === 'bucket' && (!s.v || s.v.tool === 'bucket'))) continue; for (const o of this.gear.filter(o => o.k === k && D(o, p) > 110)) this.lose(o); const c = Math.cos(s.h), q = Math.sin(s.h), x = s.x + c * a + q * 7.5, z = s.z - q * a + c * 7.5; this.drop(k, x, z, s.h) } }
  /** What the button should say right now. */
  private look(v: Vehicle) { const h = { x: v.x + Math.sin(v.h) * 1.25, z: v.z + Math.cos(v.h) * 1.25 }, l = this.gear.map(o => ({ o, d: D(o, h) })).sort((a, b) => a.d - b.d)[0]; this.near = l?.o || null; this.offer = !l || v.speed > 2.2 || this.g.panel ? null : v.tool ? (l.d < 9 ? 'Release' : null) : l.d < 1.5 ? 'Connect' : null }
  couple() {
    const g = this.g, v = g.car, o = this.offer; if (!v || v.s.id !== 'skid' || !o || g.panel) return; if (v.load) { g.toast('Put that down first.', 2); return } if (v.up > 0.35) { g.toast('Lower the arms to the ground first.', 3); return } g.snd.crash(0.16)
    if (o === 'Release') { const k = v.tool!; v.wear(null); this.drop(k, v.x + Math.sin(v.h) * 1.25, v.z + Math.cos(v.h) * 1.25, v.h); g.toast(`${k === 'bucket' ? 'Bucket' : 'Mulcher'} released. Back up, then pull up to the other one.`, 4) } else { const k = this.near!.k; this.lose(this.near!); v.wear(k); g.toast(k === 'mulcher' ? 'Forestry mulcher connected. Drive it into a tree. Keep everybody else behind you.' : 'Bucket connected. Back to picking up other people\'s cars.', 4) }
  }
  private hm = 0; private seenT = 0
  /** The drum turns whenever somebody is in the seat, and it is not picky. */
  private mulch(v: Vehicle, dt: number) {
    const g = this.g; if (v !== g.car || v.hp <= 0) return; v.drum!.rotation.x += dt * 42; const s = Math.sin(v.h), c = Math.cos(v.h), R = 1.66 + v.reach(), m = { x: v.x + s * R, z: v.z + c * R }, side = (p: P2) => Math.abs((p.x - m.x) * c - (p.z - m.z) * s), ahead = (p: P2) => (p.x - m.x) * s + (p.z - m.z) * c, hit = (p: P2, r: number) => side(p) < 1 + r && Math.abs(ahead(p)) < 0.42 + r, chip = (col: number, n = 2) => g.e.puff(m.x + (Math.random() - 0.5) * 1.4, 0.5 + v.up, m.z + (Math.random() - 0.5) * 1.4, { n, v: 3.4, up: 4.5, l: 0.9, s: 0.16, g: 11, c: col }); let busy = 0
    if (v.up < 2) { const T = g.city.trees; for (let i = 0; i < T.length; i++) { const t = T[i]; if (t.cut >= 1 || Math.abs(t.x - m.x) > 2 || Math.abs(t.z - m.z) > 2 || !hit(t, 0.3 * t.s)) continue; busy = 1; chip(0x8a6038, 3); if (Math.random() < 0.5) chip(0x4f9a3a, 2); if (g.city.grind(i, dt / (1.5 * t.s))) { g.e.puff(t.x, 0.6, t.z, { n: 26, v: 3, up: 4, l: 1.4, s: 0.5, g: 6, c: 0x6fae4a }); this.trees++; if (this.trees === 1 || this.trees % 5 === 0) g.toast(this.trees === 1 ? 'That was a palm tree. Now it is landscaping.' : `${this.trees} palm trees. The pigeons have called a meeting.`, 3); if (g.t > this.seenT && g.save.fit !== 'worker' && g.seen(50)) { this.seenT = g.t + 12; g.addHeat(0.4) } } } }
    if (v.up < 0.9) for (const p of g.city.props) { if (Math.abs(p.x - m.x) > 1.7 || Math.abs(p.z - m.z) > 1.7 || p.y > 1.4 || p.y < 0 || !hit(p, 0.25)) continue; busy = 2; chip([0x3a5a48, 0xc03020, 0xb0b0b8, 0xf06a10][p.k], 16); if (p.k === 1) g.e.puff(p.x, 0.3, p.z, { n: 40, v: 0.9, up: 9, l: 1.8, s: 0.35, g: 9, c: 0x9fd0ff }); g.city.pick(p); g.city.carry(p, p.x, -6, p.z, 0); g.snd.crash(0.25) }
    if (v.up < 1.3) for (const q of g.vs) { if (q === v || q.towed || q.heli || D(q, m) > q.s.L / 2 + 1.2) continue; const a = Math.sin(q.h), b = Math.cos(q.h), dx = m.x - q.x, dz = m.z - q.z; if (Math.abs(dx * b - dz * a) > q.s.W / 2 + 0.55 || Math.abs(dx * a + dz * b) > q.s.L / 2 + 0.55) continue; if (q.lock) { if (g.t > this.nag) { this.nag = g.t + 6; g.life.touchy(q) } continue } if (q.hp <= 0) continue; busy = 2; q.hp -= dt * 26; chip(0xffd070, 3); if (q.mode === 'traffic' || q.mode === 'parked') { q.mode = 'idle'; q.life = 1 } if (g.t > this.seenT && !q.own && g.seen(60)) { this.seenT = g.t + 5; g.addHeat(0.9) } }
    for (const h of g.hs) { if (h.down || h.ride || h.safe || h.veh || g.partners.includes(h)) continue; const d = D(h, m); if (d < 6 && h.st === 'walk') { h.st = 'flee'; h.t = 1; if (Math.random() < 0.25) g.say(h, pick(['NOPE. Nope nope nope.', 'Why is it SPINNING?', 'That is not street legal!']), 2.5) } if (d < 1.9 && !h.preg) h.knock(s * 5, c * 5, 2.6) }
    if (busy) { g.shake = Math.max((g as any).shake || 0, 0.12) } if ((this.hm -= dt) < 0) { this.hm = 0.11; g.snd.tone(busy ? 62 + Math.random() * 30 : 118, 0.16, 'sawtooth', busy ? 0.1 : 0.022); if (busy) g.snd.hiss(0.12, busy === 1 ? 900 : 2600, 0.12) }
  }
  private trees = 0
  tick(dt: number) {
    const g = this.g, p = { x: g.px, z: g.pz }; for (const v of g.vs) if (v.loader) { const o = v as any, was = o.hp0 ?? v.hp; if (v.hp < was && v.hp > -50) { v.hp = was - (was - v.hp) * (v.s.id === 'skid' ? 0.1 : 0.03); v.dead = false } o.hp0 = v.hp; this.forks(v, dt) }
    this.offer = null; if (g.car?.s.id === 'skid') this.look(g.car)
    if (g.room || (this.t -= dt) > 0) return; this.t = 0.5
    this.stock(p)
    for (const s of this.sites) {
      const d = D(s, p), v = s.v; s.wait -= 0.5; if (v && (v === g.car || v.own || v.towed || !g.vs.includes(v) || D(v, s) > 40)) { s.v = null; s.wait = 420; v.keep = v.own ? true : v === g.car; continue } if (v) { if (d > 190) { this.gone(v); s.v = null } continue }
      if (d > 150 || d < 22 || s.wait > 0) continue; if (g.vs.some(q => D(q, s) < 4)) continue; const n = (s.v = g.add(s.k || 'lift', s.k ? 0xffd200 : 0xffb400)); n.place(s.x, s.z, s.h, g.city.ground(s.x, s.z)); n.keep = true; n.lights(false); if (s.r >= 4 && Math.random() < 0.4) this.work(s, n); else { n.mode = 'parked'; n.driver = false }
    }
    // the white truck that waits outside the pet store once you have worked there
    const P = g.city.petStore, T = this.truck; if (T && (T === g.car || T.own || !g.vs.includes(T) || D(T, P!) > 45)) { if (T !== g.car && !T.own) T.keep = false; this.truck = null } if (P && !this.truck && g.save.jobs.lift?.n && !g.mis.on && D(P, p) < 170 && D(P, p) > 30) { const c = g.mis.curb(P); if (!g.vs.some(q => D(q, c) < 7 && q.keep)) { for (const q of g.vs) if (D(q, c) < 7) { q.life = 999; q.x += 500 } const v = (this.truck = g.add('box', 0xf4f4f2)); v.place(c.x, c.z, c.h); v.keep = true; v.mode = 'parked'; v.driver = false; v.lights(false) } }
  }
  /** Back and forth, moving the same pallet, until the shift ends. */
  private work(s: Site, v: Vehicle) {
    const g = this.g, ax = Math.sin(s.h), az = Math.cos(s.h); let to = 1, rest = 0; v.mode = 'npc'; v.driver = true; v.lights(true); g.rider(v); { const h = g.hs[g.hs.length - 1]; Object.assign(h, { shirt: [1.15, 0.36, 0.02], pants: [0.1, 0.14, 0.24], hat: 1, hatc: [1.1, 0.75, 0.05], sleeve: false }) }
    v.ai = dt => { const R = s.r - 1, T = { x: s.x + ax * R * to, z: s.z + az * R * to }; if (rest > 0) { rest -= dt; v.f = damp(v.f, 0, 6, dt); v.vx = v.vz = 0; return } if (D(T, v) < 1) { to = -to; rest = 1.5 + Math.random() * 3; return } const a = wrap(Math.atan2(T.x - v.x, T.z - v.z) - v.h); v.h += Math.max(-1.6 * dt, Math.min(1.6 * dt, a)); v.f = damp(v.f, Math.abs(a) > 0.5 ? 0 : 2.6, 3, dt); v.vx = Math.sin(v.h) * v.f; v.vz = Math.cos(v.h) * v.f; v.x += v.vx * dt; v.z += v.vz * dt; v.y = g.city.ground(v.x, v.z) }
  }
}
