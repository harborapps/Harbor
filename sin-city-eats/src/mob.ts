import type { Game } from './game'
import type { Human } from './humans'
import { wrap } from './util'

/** The hit on Mr. Valentine, and Frankie Invoices, who bills for it. */
export const DOWN = 300000, AGREED = 200000, BILLED = 500000, OFF = 100000
/** 0 nothing, 1 deposit paid, 2 done and Frankie is coming to collect, 3 you owe him, 4 settled. */
export interface Hit { st: 0 | 1 | 2 | 3 | 4; t: number; owed: number; jobs: string[] }
const BOSS = 'Frankie Invoices', D = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z)
export class Mob {
  who: Human | null = null; private wait = 0; private walk = 0
  constructor(public g: Game) {}
  get s() { return this.g.save.hit }
  private set(p: Partial<Hit>) { const S = this.g.save; S.hit = { ...S.hit, ...p }; this.g.persist() }
  /** The pawn shop closest to the northwest corner of the Strip map. */
  get shop() { const c = this.g.city; return this.g.map.id === 'strip' ? c.pawns.reduce((a, b) => (b.x + b.z < a.x + a.z ? b : a)) : null }
  near() { const p = this.g.crime.pawnNear(); return p && p === this.shop && this.s.st < 4 && !this.g.save.story.ends.includes('throne') ? p : null }
  get label() { return this.s.st === 0 ? 'Ask what else they sell' : 'Ask about your order' }
  open() {
    const g = this.g, p = this.near()!; if (g.heat) { g.toast('“Not with sirens outside.” Lose the police first.', 3); return }
    if (this.s.st === 0) g.openPanel({ k: 'hit', x: p.x, z: p.z, r: 3, name: 'Back room', price: 0 }); else g.toast(this.s.st === 1 ? '“These things take a minute. Go be seen somewhere.”' : '“Your business is with Frankie now. Do not say his name in here.”', 5)
  }
  order() { const g = this.g, S = g.save; if (this.s.st || S.cash < DOWN) return false; S.cash -= DOWN; g.snd.cash(); this.set({ st: 1, t: 100 }); g.crime.karma(-50, 'ordered a hit'); g.autosave(); return true }
  pay() { const g = this.g, S = g.save, n = this.s.owed; if (this.s.st !== 3 || n <= 0 || S.cash < n) return false; S.cash -= n; g.snd.cash(); this.set({ st: 4, owed: 0 }); g.phone.text(BOSS, n > AGREED ? 'Paid in full. You are my favorite kind of customer. The kind that cannot count.' : 'Two hundred, like we said. I respect it. Lose my number. I will not be losing yours.'); g.autosave(); return true }
  /** A finished job for Frankie comes off the bill, never below what was agreed. Returns true if it counted. */
  worked(id: string) {
    if (this.s.st !== 3 || this.s.jobs.includes(id) || this.s.owed <= AGREED) return false; const owed = Math.max(AGREED, this.s.owed - OFF); this.set({ owed, jobs: [...this.s.jobs, id] })
    this.g.phone.text(BOSS, owed > AGREED ? `Good work. I took $${OFF.toLocaleString()} off. You owe $${owed.toLocaleString()}. That includes a thank-you fee, which I waived. You are welcome.` : 'Fine. FINE. Two hundred thousand, like we shook on. Pay it from your phone, before I remember another fee.'); return true
  }
  private leave() { const h = this.who; this.who = null; if (!h) return; h.role = ''; h.ai = null; h.safe = false; h.keep = false; h.st = 'walk'; h.block = -1 }
  reset() { this.who = null; this.wait = 6 }
  tick(dt: number) {
    const g = this.g, s = this.s; if (s.st === 1) { s.t -= dt; if (s.t <= 0 && this.idle()) this.done(); return } if (s.st !== 2) { if (this.who && !g.panel) this.leave(); return }
    const h = this.who; if (!h) { if ((this.wait -= dt) > 0 || !this.idle() || g.room || (g.car && g.car.speed > 3) || g.py > 2) return; this.come(); return }
    this.walk += dt; if (g.room || !g.hs.includes(h) || D(h, { x: g.px, z: g.pz }) > 70 || this.walk > 45) { this.leave(); this.wait = 12; return }
    if (D(h, { x: g.px, z: g.pz }) < (g.car ? 4 : 2.4) && this.idle() && (!g.car || g.car.speed < 2)) { h.h = Math.atan2(g.px - h.x, g.pz - h.z); this.set({ st: 3, owed: BILLED }); g.snd.bad(); g.openPanel({ k: 'mob', x: h.x, z: h.z, r: 3, name: BOSS, price: 0 }); g.autosave() }
  }
  private idle() { const g = this.g; return !g.mis.on && !g.panel && !g.heat && g.fade <= 0 && !g.me.down && !g.crime.stand && !g.crime.arr && !g.bags.mug && !g.thief && g.state === 'play' }
  private come() {
    const g = this.g, p = g.mis.walk({ x: g.px, z: g.pz }, 14, 34), h = g.human(p.x, p.z, 'npc'); Object.assign(h, { role: 'npc', keep: true, safe: true, robbed: true, asked: true, neck: true, ring: false, sit: false, who: BOSS, fem: false, size: 1.16, shirt: [0.16, 0.16, 0.2], pants: [0.16, 0.16, 0.2], sleeve: true, shorts: false, hat: 2, hatc: [0.08, 0.08, 0.1] }); this.who = h; this.walk = 0
    h.ai = () => { const d = D(h, { x: g.px, z: g.pz }); if (d < 2.2) { h.h += wrap(Math.atan2(g.px - h.x, g.pz - h.z) - h.h) * 0.2; return null } return { x: g.px, z: g.pz, sp: d > 14 ? 4.6 : 2.6 } }; g.say(h, 'Hey. HEY. We need to talk about your bill.', 4); g.toast('A man in a gray suit is walking toward you. He is holding paperwork.', 5)
  }
  /** Word gets out. */
  private done() {
    const g = this.g, over = g.save.story.ch >= 9 && g.save.story.ends.length > 0; this.wait = 45; this.set({ st: 2, t: 0 }); g.phone.text(BOSS, over ? 'The Valentine thing is handled. You do not need details. The details needed a mop. I will come by for the rest.' : 'It is done. He had the soup. I will come by for the rest of my money. I know where you are. I always know where people are.'); if (!g.save.story.ends.includes('hit')) g.phone.ending('hit'); else g.toast('New text from Frankie Invoices.', 4)
  }
}
