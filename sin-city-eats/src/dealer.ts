import type { Game } from './game'
import type { Spot } from './casino'
import { aplus, Vehicle } from './vehicles'
import type { Parts } from './parts'
import { pick } from './util'
/** Honest-ish Al's: rusty junkers out front, one gold supercar on the turntable. */
export const JUNK: [string, string, string][] = [['civvy', "Rusty Chonda Civica, '97", 'Runs great downhill.'], ['civvy', "Rusty Chonda Civica, no radio", 'The smell is included.'], ['ffiddy', "Ferd F-OneShitty, '89", 'Hauled gravel. Is now partly gravel.'], ['ffiddy', "Ferd F-OneShitty, '94", 'Tailgate optional. Also missing.'], ['soobie', "Suparoo Forchester, '03", 'Head gasket: ask me later.'], ['soobie', "Suparoo Forchester, '99", 'Previous owner was a dog.']]
const RUST = [0x7a8a94, 0x8a2a22, 0x2f4d73, 0xb9b3a4, 0x3f5a41, 0x9a7a3a, 0x5a5a60]
export const GOLD = 250000, HURRICANE = 150000
export interface Lot { v: Vehicle; name: string; desc: string; price: number; x: number; z: number; gold: boolean; slow?: boolean }
export interface Owned { t: string; c: number; n: string; sp?: number; ar?: number; box?: boolean; raw?: boolean; rim?: number; p?: Parts; /** The one and only A+ Glass truck. */ glass?: boolean; /** What the skid steer is wearing. */ tool?: string; /** A Jackal that has been repaired. */ ok?: boolean }
export class Dealer {
  lots: Lot[] = []
  constructor(public g: Game) {}
  private show(i: number) { const g = this.g, s = g.city.lot!.slots[i], [t, name, desc] = JUNK[(i + Math.floor(Math.random() * 6)) % 6], v = new Vehicle(t, pick(RUST)); v.place(s.x, s.z, s.h, 0.17); v.lights(false); g.e.scene.add(v.root); return { v, name, desc, price: 1000 + Math.floor(Math.random() * 41) * 100, x: s.x, z: s.z, gold: false } }
  spawn() { this.lots.forEach(l => this.g.e.scene.remove(l.v.root)); this.lots = []; const L = this.g.city.lot; if (!L) return; L.slots.forEach((_, i) => this.lots.push(i ? this.show(i) : this.storm(i))); const v = new Vehicle('oro', 0xffc21a); v.place(L.turn.x, L.turn.z, 0, 0.72); this.g.e.scene.add(v.root); this.lots.push({ v, name: 'Koeniksex Jackal', desc: 'The gold one. 250 mph out of the box, 350 if you feed it. Police wave at it. Nothing hurts you while you are in it. Maya: “It is a lot of car.” Colin: “IT IS SO MUCH CAR!”', price: GOLD, x: L.turn.x, z: L.turn.z, gold: true }) }
  private storm(i: number): Lot { const g = this.g, s = g.city.lot!.slots[i], v = new Vehicle('kessler', pick([0x7ac400, 0xff5a00, 0xe8c500])); v.place(s.x, s.z, s.h, 0.17); v.lights(false); g.e.scene.add(v.root); return { v, name: 'Lamorgenie Hurricane', desc: '200 mph stock, 250 with everything on it. There are a couple loose in town too. This one comes with a receipt.', price: HURRICANE, x: s.x, z: s.z, gold: false, slow: true } }
  get cars() { return this.lots.map(l => l.v) }
  tick(dt: number, t: number) { for (const l of this.lots) { if (l.gold) l.v.h += dt * 0.45; l.v.sync(0, t) } }
  near() { const g = this.g, m = g.me; if (g.car || g.room || m.down) return null; return this.lots.find(l => Math.hypot(l.x - m.x, l.z - m.z) < (l.gold ? 4.9 : 3.5)) || null }
  spot(l: Lot): Spot { return { k: 'car', x: l.x, z: l.z, r: 3, name: l.name, price: l.price } }
  buy(l: Lot) {
    const g = this.g; if (g.save.cash < l.price || g.save.cars.length >= g.world.spaces) return false; g.save.cash -= l.price; const o: Owned = { t: l.v.s.id, c: l.v.color, n: l.name }; g.save.cars = [...g.save.cars, o]; const s = g.city.lot!.out; this.bring(o, s.x, s.z, s.h); if (!l.gold) { const i = this.lots.indexOf(l); g.e.scene.remove(l.v.root); this.lots[i] = l.slow ? this.storm(i) : this.show(i) } g.snd.cash(); g.persist(); return true
  }
  /** Puts an owned car on the street, replacing its old copy. */
  bring(o: Owned, x: number, z: number, h: number) { const g = this.g; for (const q of g.vs.filter(q => q.own === o && q !== g.car)) { g.vs.splice(g.vs.indexOf(q), 1); g.e.scene.remove(q.root) } for (const q of g.vs) if (q !== g.car && Math.hypot(q.x - x, q.z - z) < 5.5) { if (q.mode === 'traffic' || !q.keep) q.life = 999; q.x += 9 * Math.sin(h); q.z += 9 * Math.cos(h) } const v = g.add(o.t, o.c); v.own = o; if (o.tool) v.wear(o.tool === 'none' ? null : o.tool as 'bucket'); if (o.glass) { aplus(v); g.life.crew.truck = v } if (o.t === 'oro' && o.ok === undefined) o.ok = true; if (o.rim) v.rim = o.rim; v.fit(); v.place(x, z, h); v.keep = true; v.mode = 'parked'; v.driver = false; v.mission = 1; v.lights(false); return v }
  /** Valet: drops one of your cars at the nearest curb. */
  call(o: Owned) {
    const g = this.g, c = g.city, p = { x: g.px, z: g.pz }; if (g.room || g.car) { g.toast('Get out on the street first.'); return } if (g.heat) { g.toast('The valet will not deliver to a crime scene.', 3); return }
    const a = c.rx.reduce((m, r) => (Math.abs(r.c - p.x) < Math.abs(m.c - p.x) ? r : m)), b = c.rz.reduce((m, r) => (Math.abs(r.c - p.z) < Math.abs(m.c - p.z) ? r : m)); if (Math.abs(a.c - p.x) < Math.abs(b.c - p.z)) { const s = Math.sign(p.x - a.c) || 1; this.bring(o, a.c + s * (a.w / 2 - 1.4), p.z + 3, s > 0 ? Math.PI : 0) } else { const s = Math.sign(p.z - b.c) || 1; this.bring(o, p.x + 3, b.c + s * (b.w / 2 - 1.4), s > 0 ? Math.PI / 2 : -Math.PI / 2) } g.toast(o.raw ? `Your ${o.n} is at the curb. Get it to Wrench Connection before a cop recognizes it.` : `Your ${o.n} is at the curb.`, o.raw ? 5 : 3); if (o.raw && c.yard) g.world.go(c.yard.shop.x, c.yard.shop.z, 'Wrench Connection'); g.snd.horn(0.08)
  }
}
