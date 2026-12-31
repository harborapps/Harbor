import * as THREE from 'three'
import type { Game } from './game'
import { Human } from './humans'
import { pick } from './util'

/** Six paper bags on the sidewalks of every map. Five were left by terrible people. One was left by a very forgetful rich one. */
export interface Bag { x: number; z: number; lucky: boolean; got: boolean }
export const NECKLACE = 1100000
/** What the pawn shop tries before each time you stay firm. After the third, they pay in full. */
export const OFFERS = [40000, 250000, 700000]
const BAD = ['That was NOT powdered sugar.', 'Somebody\'s mystery drugs. Your legs just filed a complaint.', 'You sniffed the bag. Why did you sniff the bag?', 'Drugs. The bad kind. You can now hear the color of the Strip.', 'It said DO NOT OPEN. You opened it with your face.']
const HOLD = 7, GRABS = 4, D = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z)
function sack() {
  const g = new THREE.BoxGeometry(0.5, 0.62, 0.34, 6, 8, 4), P = g.attributes.position
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = (y + 0.31) / 0.62, n = Math.sin(x * 31 + y * 19) * Math.cos(z * 37 + y * 23) * 0.022; P.setXYZ(i, x * (1 - k * k * 0.12) + n, y + 0.31, z * (1 - k * k * 0.72) + n) } g.computeVertexNormals(); return g
}
export class Bags {
  group = new THREE.Group(); private from: Bag[] | null = null; private geo = sack(); private lip = new THREE.BoxGeometry(0.47, 0.1, 0.13); private paper = new THREE.MeshStandardMaterial({ color: 0xb98548, roughness: 0.95, emissive: 0x6b4218, emissiveIntensity: 0.35 }); private fold = new THREE.MeshStandardMaterial({ color: 0x94652f, roughness: 0.95, emissive: 0x4a2c10, emissiveIntensity: 0.35 })
  sick = 0; mug: { h: Human; phase: 'come' | 'hold' | 'fight' | 'run'; t: number; hits: number; got: number } | null = null; wait = 14; private rustle = 3; private after = ''
  constructor(public g: Game) {}
  get list() { return this.g.save.bags[this.g.map.id] || [] }
  /** Chooses spots once per map and game, then remembers them. */
  private deal(): Bag[] {
    const c = this.g.city, out: Bag[] = [], open = (x: number, z: number) => [[0, 0], [0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]].every(([a, b]) => !c.hash.solid(x + a, 0.6, z + b)), busy = [...c.shops, ...c.pawns, ...c.casinos, ...(c.club ? [c.club] : []), ...(c.petStore ? [c.petStore] : [])]
    for (let i = 0; i < 6000 && out.length < 6; i++) { const b = c.blocks[Math.floor(Math.random() * c.core)], s = Math.floor(Math.random() * 4), t = 0.1 + Math.random() * 0.8, e = 2.7, x = s < 2 ? b.x0 + t * (b.x1 - b.x0) : s === 2 ? b.x0 + e : b.x1 - e, z = s < 2 ? (s ? b.z1 - e : b.z0 + e) : b.z0 + t * (b.z1 - b.z0), gap = i < 3000 ? 190 : 70; if (open(x, z) && c.ground(x, z) >= 0 && busy.every(q => D(q, { x, z }) > 9) && out.every(q => D(q, { x, z }) > gap)) out.push({ x, z, lucky: false, got: false }) }
    if (out.length) out[Math.floor(Math.random() * out.length)].lucky = true; return out
  }
  private sync() {
    const S = this.g.save; if (!S.bags[this.g.map.id]) S.bags[this.g.map.id] = this.deal(); const L = this.list; if (this.from === L) return; this.from = L; { const c = this.g.city; for (const b of L) if (!b.got && c.hash.solid(b.x, 0.6, b.z)) for (let i = 1; i < 40; i++) { const x = b.x + Math.cos(i * 2.4) * i * 0.3, z = b.z + Math.sin(i * 2.4) * i * 0.3; if (!c.hash.solid(x, 0.6, z)) { b.x = x; b.z = z; break } } } this.mug = null; this.sick = 0; this.wait = 14; this.group.clear()
    for (const b of L) { const m = new THREE.Group(), a = new THREE.Mesh(this.geo, this.paper), f = new THREE.Mesh(this.lip, this.fold); f.position.y = 0.63; a.castShadow = true; m.add(a, f); m.position.set(b.x, this.g.city.ground(b.x, b.z), b.z); m.rotation.y = b.x * 7; m.visible = !b.got; this.group.add(m) }
  }
  near() { const g = this.g; if (g.car || g.room || g.me.down || this.mug) return null; return this.list.find(b => !b.got && D(b, g.me) < 1.9) || null }
  /** E or the action button. Returns true when it was handled. */
  use() {
    const g = this.g, M = this.mug; if (M?.phase === 'hold') { this.lose('You handed it over. He said thank you, which made it worse.'); return true }
    const b = this.near(); if (!b) return false; b.got = true; this.group.children[this.list.indexOf(b)].visible = false; g.snd.hiss(0.25, 2600, 0.3); const S = g.save
    if (b.lucky) { S.cash += 500; S.gem++; S.mug = true; this.wait = 10 + Math.random() * 10; g.snd.cash(); setTimeout(() => g.snd.cash(), 350); g.toast('$500 in cash, and a necklace that belongs in a museum. Try a pawn shop, and do not take the first offer.', 8) }
    else { this.sick = 14; g.snd.bad(); g.harm(Math.max(0, Math.min(55, (g.hp - 12) / 0.65))); g.shake = 0.8; g.toast(pick(BAD), 5); g.say(g.me, pick(['Blergh!', 'Why is the sidewalk singing?', 'I regret the bag.']), 3) }
    g.persist(); g.autosave(); return true
  }
  prompt(t: boolean) { const M = this.mug, w = this.want; if (M?.phase === 'hold') return `${t ? 'GIVE him' : 'E  Hand over'} ${w} (${Math.max(0, Math.ceil(HOLD - M.t))}) or ${t ? 'PUNCH' : 'F  fight back'}`; if (M?.phase === 'fight') return t ? 'PUNCH the mugger!' : 'F  Punch the mugger!'; if (M?.phase === 'run') return `He has ${w}! ${t ? 'PUNCH' : 'F  Punch'} him to get it back`; return this.near() ? `${t ? '' : 'E  '}Look in the paper bag` : '' }
  get act() { return this.mug?.phase === 'hold' ? 'GIVE' : this.near() ? 'GRAB' : '' }
  private get want() { return this.g.save.watch || this.mug?.phase === 'run' ? 'your watch' : '$100' }
  private take() { const S = this.g.save; if (S.watch) S.watch = false; else S.cash -= Math.min(100, S.cash) }
  private lose(why: string) { const g = this.g, M = this.mug!; this.had = g.save.watch; this.take(); M.phase = 'run'; M.t = 0; M.h.aim = 0; g.snd.bad(); g.say(M.h, pick(['Pleasure robbing you!', 'It is a KNOCKOFF?!', 'Tick tock, sucker!']), 3); g.toast(why, 4); g.persist() }
  private had = true
  private end(msg: string) { const g = this.g; this.mug = null; g.save.mug = false; g.persist(); if (msg) g.toast(msg, 6) }
  /** A punch landed on the mugger. He takes three before he goes down. */
  hit(h: Human) { const M = this.mug; if (!M || M.h !== h) return false; const g = this.g; if (M.phase === 'come' || M.phase === 'hold') { M.phase = 'fight'; M.t = 0; h.aim = 0; h.cool = 0.25 } if (M.phase === 'run' || ++M.hits >= 3) return false; const a = Math.atan2(h.x - g.me.x, h.z - g.me.z); h.x += Math.sin(a) * 0.3; h.z += Math.cos(a) * 0.3; h.cool = Math.max(h.cool, 0.2); g.say(h, pick(['Ow! That is assault!', 'My good jaw!', 'You are supposed to be SCARED!']), 1.6); return true }
  /** Where the mugger walks next. */
  step(h: Human, dt: number) {
    const M = this.mug, g = this.g, m = g.me; if (!M || M.h !== h) { h.st = 'flee'; h.t = 0; return null } const d = D(h, m), face = () => { h.h = Math.atan2(m.x - h.x, m.z - h.z) }
    if (M.phase === 'come') return { x: m.x, z: m.z, sp: d > 9 ? 5.6 : 4.4 }
    if (M.phase === 'hold') { face(); h.aim = 0.3; return d > 3 ? { x: m.x, z: m.z, sp: 4.2 } : null }
    if (M.phase === 'fight') { if (d > 1.15) return { x: m.x, z: m.z, sp: 5.4 }; face(); if ((h.cool -= dt) < 0 && !m.down && g.fade <= 0) { h.cool = 1.15; h.punch = 1; g.snd.punch(); g.harm(15); g.spill(6); m.vx += Math.sin(h.h) * 4; m.vz += Math.cos(h.h) * 4; if (++M.got >= GRABS) this.lose(`He got ${this.want}! Chase him!`) } return null }
    return { x: h.x * 2 - m.x, z: h.z * 2 - m.z, sp: 5.9 }
  }
  tick(dt: number) {
    const g = this.g, S = g.save, m = g.me; if (!g.room) this.sync()
    if (this.sick > 0) { this.sick -= dt; g.hurt = Math.max(g.hurt, 0.5); if (g.hp > 10) g.hp -= dt * 2; if (this.sick <= 0) g.toast('The sidewalk has stopped singing. You feel okay.', 3) } if (this.after && g.fade <= 0) { g.toast(this.after, 5); this.after = '' }
    if (g.room) return
    if ((this.rustle -= dt) < 0) { this.rustle = 5 + Math.random() * 4; const i = this.list.findIndex(b => !b.got && D(b, g.pos) < 22); if (i >= 0) g.sayAt(this.group.children[i].userData.at ||= { x: this.list[i].x, y: -0.9, z: this.list[i].z }, '*rustle*') }
    const M = this.mug
    if (!M) {
      if (!S.mug || g.car || m.down || g.panel || g.heat || g.fade > 0 || g.thief || g.crime.stand || g.crime.arr || g.crime.target || this.sick > 0 || (this.wait -= dt) > 0) return
      const c = g.hs.filter(h => (h.st === 'walk' || h.st === 'drunk') && !h.veh && !h.ex && !h.ko && D(h, m) > 7 && D(h, m) < 42 && Math.abs(h.y - m.y) < 1.5 && g.city.hash.los(h.x, h.z, m.x, m.z)); if (!c.length) { this.wait = 1; return }
      const h = pick(c); h.st = 'mugger'; h.t = 0; h.cool = 0.8; h.robbed = true; h.asked = true; this.mug = { h, phase: 'come', t: 0, hits: 0, got: 0 }; return
    }
    M.t += dt; const h = M.h, d = D(h, m)
    if (g.fade > 0) { if (M.phase === 'fight' || M.phase === 'hold') { const w = this.want; this.take(); this.end(''); this.after = `The mugger got ${w} while you were out cold.` } else if (M.phase === 'run') this.end(''); else { this.mug = null; this.wait = 12 } h.st = 'flee'; h.t = 0; h.aim = 0; return }
    if (h.down) { h.aim = 0; h.beat = true; const back = M.phase === 'run'; if (back) { if (this.had) S.watch = true; else S.cash += 100 } const w = S.watch ? 'watch' : '$100'; g.crime.karma(4, 'beat a mugger'); g.snd.cash(); this.end(back ? `You got your ${w} back. He got a nap.` : `You beat the mugger and kept your ${w}.`); return }
    if (!g.hs.includes(h)) { if (M.phase === 'run') this.end('He got away. That watch was worth $100.'); else { this.mug = null; this.wait = 12 } return }
    if (M.phase === 'come') { if (d < 2.3 && !g.car && !g.panel && !m.down) { M.phase = 'hold'; M.t = 0; g.say(h, S.watch ? pick(['Nice watch. Mine now.', 'Watch. Off. Now.', 'What time is it? Robbery o\'clock.']) : 'No watch? Fine. $100.', 5); g.snd.bad(); g.toast(`You are being mugged for ${S.watch ? 'your $100 watch' : '$100'}. Hand it over, or fight.`, 5) } else if (M.t > 26 || (g.car && M.t > 6)) { h.st = 'walk'; h.block = -1; this.mug = null; this.wait = 12 } return }
    if (M.phase === 'run') { if (d > 55 || M.t > 24) { h.st = 'flee'; h.t = 0; this.end(this.had ? 'He got away. That watch was worth $100.' : 'He got away with $100.') } return }
    if (g.car && g.car.speed > 4 && d > 12 || d > 34) { h.st = 'flee'; h.t = 0; h.aim = 0; this.end(`You got away and kept ${this.want}.`); return }
    if (M.phase === 'hold' && (M.t > HOLD || d > 6.5)) { M.phase = 'fight'; M.t = 0; h.aim = 0; h.cool = 0.4; g.say(h, 'Hard way it is!', 2) }
  }
  /** Woozy view after a bad bag. */
  draw() { const s = this.g.el.view.style, k = Math.min(1, this.sick / 3); if (this.sick <= 0) { if (s.filter) { s.filter = ''; s.transform = '' } return } const t = this.g.t; s.filter = `hue-rotate(${(Math.sin(t * 0.9) * 55 * k).toFixed(0)}deg) saturate(${(1 + k * 0.7).toFixed(2)})`; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) s.transform = `rotate(${(Math.sin(t * 1.1) * 2.2 * k).toFixed(2)}deg) scale(${(1 + k * 0.09).toFixed(3)})` }
  sellNecklace(price: number) { const g = this.g, S = g.save; if (!S.gem) return; S.gem--; S.cash += price; g.snd.cash(); if (price === NECKLACE) for (const t of [300, 600, 900]) setTimeout(() => g.snd.cash(), t); g.persist(); g.autosave() }
}
