import { SUPERS } from './vehicles'
import type { Front } from './city'
import type { Game } from './game'
import { Human } from './humans'
import { pick, wrap } from './util'

/** Sour Morty: an original pest in a mustard bathrobe and a traffic cone. Steals, never gives back, sometimes hires. */
type Kind = 'box' | 'smash' | 'car' | 'rob'
interface Job { k: Kind; need: number; n: number; t: number; to: Front | null; text: string }
const D = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z)
const TAUNT = ['Mine now! Everything is mine!', 'Finders keepers, noodle boy!', 'Consider it a joy tax!', 'You looked too happy!'], BROKE = ['Empty? Your wallet is sadder than me.', 'Nothing? NOTHING? Get a job!'], MISS = ['Missed! You punch like a coupon.', 'Hands off the robe!']
const STIFF = ['Pay you? I said I MIGHT pay you.', 'I spent it on slippers.', 'Your payment is the lesson. You are welcome.', 'Invoice me. I burn invoices.', 'Pay? In THIS economy?']
export class Morty {
  h!: Human; home = { x: 0, z: 0 }; state: 'home' | 'stalk' | 'bolt' = 'home'; t = 0; next = 70; job: Job | null = null
  constructor(public g: Game) {}
  spawn() {
    const g = this.g, c = g.city, far = (f: Front, l: { x: number; z: number }[], r: number) => l.every(q => D(q, f) > r), B = c.morty!, inB = (f: Front) => f.x > B.x0 - 1 && f.x < B.x1 + 1 && f.z > B.z0 - 1 && f.z < B.z1 + 1, mid = { x: (B.x0 + B.x1) / 2, z: (B.z0 + B.z1) / 2 }, own = c.fronts.filter(inB)
    const f = own.filter(q => far(q, c.shops, 9) && far(q, c.casinos, 12) && far(q, c.pawns, 7) && far(q, c.petStore ? [c.petStore] : [], 12)).sort((a, b) => D(b, { x: 0, z: 0 }) - D(a, { x: 0, z: 0 }))[0] || own[0] || { x: mid.x, z: B.z0 + 2.4, nx: 0, nz: -1, y: 0.15 }; this.home = { x: f.x + f.nx * 0.4, z: f.z + f.nz * 0.4 }
    for (const s of [3, -3]) { const x = f.x + f.nz * s, z = f.z + f.nx * s; if (!c.hash.solid(x, 1, z)) { this.home = { x, z }; break } }
    const h = (this.h = new Human()); h.who = 'Morty'; h.st = 'morty'; h.fem = false; h.size = 1.12; h.hat = 3; h.robe = true; h.keep = true; h.robbed = h.asked = true; h.neck = h.ring = false; h.shirt = h.pants = [0.72, 0.42, 0.03]; h.sleeve = true; h.shorts = true; h.shoe = [0.95, 0.4, 0.6]; h.skin = [0.72, 0.5, 0.4]; h.hair = [0.35, 0.34, 0.33]; h.place(this.home.x, this.home.z); g.hs.push(h); this.state = 'home'; this.job = null; this.next = 12 + Math.random() * 14
  }
  /** He never leaves the southwest block. */
  inside(p: { x: number; z: number }, pad = 7) { const B = this.g.city.morty; return !!B && p.x > B.x0 - pad && p.x < B.x1 + pad && p.z > B.z0 - pad && p.z < B.z1 + pad }
  near() { const g = this.g; return !g.car && !g.room && !g.me.down && this.state === 'home' && this.h && D(this.h, g.me) < 2.9 }
  private go(s: 'home' | 'bolt') { this.state = s; this.t = 0; if (s === 'home') { this.next = 35 + Math.random() * 35; this.h.place(this.home.x, this.home.z); this.h.vx = this.h.vz = this.h.vy = 0 } }
  private steal() {
    const g = this.g, o = g.order, S = g.save, pizza = o?.stage === 'deliver' && !g.thief && g.me.carry && /pizza/i.test(o.food.name)
    if (pizza && (S.cash < 1 || Math.random() < 0.6)) { g.fail('Sour Morty took the pizza. It is gone forever.'); this.h.carry = true; this.h.bagc = [0.85, 0.7, 0.45] }
    else if (S.cash >= 1) { const n = Math.min(100, Math.floor(S.cash)); S.cash -= n; g.persist(); g.snd.bad(); g.toast(`Sour Morty swiped $${n}. You are never seeing that again.`, 5) } else { g.say(this.h, pick(BROKE), 4); this.go('bolt'); return }
    g.say(this.h, pick(TAUNT), 4); this.go('bolt')
  }
  dodge() { this.g.say(this.h, pick(MISS), 2) }
  /** Where he is walking this frame. */
  step(dt: number) {
    const g = this.g, h = this.h, p = { x: g.px, z: g.pz }, d = D(h, p); this.t += dt
    if (this.state === 'home') { h.carry = false; if (D(h, this.home) > 1.5) { if (d > 60) h.place(this.home.x, this.home.z); return { x: this.home.x, z: this.home.z, sp: 1.6 } } if (d < 14) h.h += wrap(Math.atan2(p.x - h.x, p.z - h.z) - h.h) * Math.min(1, dt * 5); return null }
    if (this.state === 'stalk') { if (this.t > 15 || !this.inside(p)) { this.go('bolt'); return null } const reach = g.car ? g.car.s.W / 2 + 1.7 : 1.2; if (d < reach && Math.abs(g.py - h.y) < 1.6 && !(g.car && g.car.speed > 3.5) && !g.me.down) { this.steal(); return null } return { x: p.x, z: p.z, sp: 7.1 } }
    if (this.t > 5 || d > 40) { this.go('home'); return null } let a = Math.atan2(h.x - p.x, h.z - p.z); for (const o of [0, 0.7, -0.7, 1.4, -1.4, 2.1]) if (!g.city.hash.solid(h.x + Math.sin(a + o) * 3, 1, h.z + Math.cos(a + o) * 3) && this.inside({ x: h.x + Math.sin(a + o) * 4, z: h.z + Math.cos(a + o) * 4 }, 2)) { a += o; break } return { x: h.x + Math.sin(a) * 6, z: h.z + Math.cos(a) * 6, sp: 9.8 }
  }
  talk() {
    const g = this.g, h = this.h, J = this.job; if (J) { g.say(h, pick(['Are you done? No? Then why are you HERE?', 'I am not paying you to stand there. Maybe not at all.']), 3); g.toast(J.text, 4); return }
    const k = pick<Kind>(['box', 'smash', 'car', 'rob']); let to: Front | null = null; if (k === 'box') { const l = g.city.fronts.filter(f => D(f, h) > 200); to = pick(l.length ? l : g.city.fronts) }
    const need = k === 'smash' ? 8 : k === 'rob' ? 2 : 1, text = { box: 'Morty: take this ticking box across town. It is a clock. Probably.', smash: 'Morty: smash 8 street things with a car. Trash cans, hydrants, anything cheerful.', car: 'Morty: bring me a supercar. Any color but happy.', rob: 'Morty: rob 2 people. Tell them Morty says hello.' }[k]
    this.job = { k, need, n: 0, t: k === 'box' ? 130 : 260, to, text }; g.say(h, pick(['Fine. I have work. I might even pay.', 'You again? Make yourself useful.', 'Do this and I will CONSIDER paying.']), 4); g.toast(text, 7); g.snd.phone(); g.routeT = 0
  }
  /** Game events that count toward a job. */
  did(k: Kind, n = 1) { const J = this.job; if (!J || J.k !== k) return; J.n += n; if (J.n >= J.need) this.finish(); else this.g.snd.phone() }
  private finish() {
    this.job = null; const g = this.g, r = Math.random(); if (r < 0.58) { const n = 150 + Math.floor(Math.random() * 28) * 10; g.save.cash += n; g.persist(); g.snd.cash(); g.toast(`Morty actually paid: $${n}. He looks sick about it.`, 6) } else if (r < 0.75) { g.save.cash += 3; g.persist(); g.snd.phone(); g.toast('Morty paid you $3 and a coupon that expired in 1998.', 6) } else { g.snd.bad(); g.toast(`Morty: “${pick(STIFF)}” You got nothing.`, 6) }
  }
  target() { const J = this.job; if (!J) return null; if (J.k === 'box' && J.to) return { x: J.to.x, z: J.to.z, y: J.to.y, col: '#e0a020' }; if (J.k === 'car' && this.g.car && SUPERS.includes(this.g.car.s.id)) return { x: this.home.x, z: this.home.z, y: 0.15, col: '#e0a020' }; return null }
  get status() { const J = this.job; return J ? `Morty's job: ${J.k === 'box' ? 'deliver the box' : J.k === 'smash' ? `smash ${J.n}/${J.need}` : J.k === 'car' ? 'bring a supercar' : `rob ${J.n}/${J.need}`} · ${Math.floor(J.t / 60)}:${String(Math.floor(J.t % 60)).padStart(2, '0')}` : '' }
  tick(dt: number) {
    const g = this.g, h = this.h, J = this.job, p = { x: g.px, z: g.pz }, v = g.car; if (!h) return
    if (J) { if ((J.t -= dt) <= 0) { this.job = null; g.toast('Too slow. Morty is disappointed. He enjoys that.', 5); g.snd.bad(); return } if (J.k === 'box' && J.to && D(J.to, p) < (v ? 6.5 : 3) && (!v || v.speed < 4) && g.py < 5) this.did('box'); else if (J.k === 'car' && v && SUPERS.includes(v.s.id) && this.state === 'home' && D(v, this.home) < 10 && v.speed < 3) { g.exit(); g.vs = g.vs.filter(q => q !== v); g.e.scene.remove(v.root); g.say(h, 'Ugh. It is shiny. I hate it. Mine.', 4); this.did('car') } return }
    if (this.state !== 'home' || !this.inside(p) || (this.next -= dt) > 0 || g.crime.stand || g.crime.arr || g.thief || g.py > 3 || g.me.down || (v && v.speed > 3) || D(this.home, p) < 12) return
    const a0 = Math.random() * 6.28; for (let i = 0; i < 12; i++) { const a = a0 + i * 0.52, x = p.x + Math.sin(a) * (20 - i), z = p.z + Math.cos(a) * (20 - i); if (this.inside({ x, z }, 2) && !g.city.hash.solid(x, 1, z) && g.city.hash.los(x, z, p.x, p.z)) { h.place(x, z, g.city.ground(x, z)); h.vx = h.vz = h.vy = 0; h.st = 'morty'; this.state = 'stalk'; this.t = 0; g.say(h, pick(['Oh, look. Joy. Let me fix that.', 'You! Delivery person! Stop smiling!', 'I smell happiness. And cheese.']), 3.5); return } } this.next = 5
  }
}
