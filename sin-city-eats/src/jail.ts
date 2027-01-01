import type * as THREE from 'three'
import { RX, type Spot } from './casino'
import type { Game } from './game'
import type { Human } from './humans'
import type { Inside } from './places'
import { clamp, damp, pick, wrap, type RGB } from './util'

/** Getting booked: a mugshot, a short walk, a loud door, and some time to think. The bail is already paid by the time this starts. */
const OR: RGB = [0.95, 0.34, 0.03], PATH: [number, number][] = [[4, -6.6], [3.6, -2.1], [-2.3, -2.1], [-2.3, -5.7]], AT = [3, 8.4, 13.4]
const WALK = ['Keep moving. No, the OTHER feet.', 'Your phone call is ten seconds. Eleven costs extra.', 'We ate the food. For evidence.', 'Mind your head. Mind everybody else\'s head.'], SHUT = ['Dinner is at six. It is a rumor of a sandwich.', 'Lights out in five. We share one light.', 'If you need anything, forget it.'], MATE = ['First time? I like the bench on the left. It remembers me.', 'What are you in for? Noodles? ...NOODLES?', 'Do not use the toilet. It is listening.', 'You snore, I sing. Those are the rules.'], OUT = ['Try not to come back. Tuesday is taco night, though.', 'Your belt, your keys, and one sock. Sign here.', 'You are free to go. Somebody will be back for you, I am sure.']
export class Jail {
  t = 0; leg = 1; guard: Human; skip: Spot; private said = 0; private look: Partial<Human>; private done = false; private cx = 0; private cy = 0; private cz = 0
  constructor(public g: Game, public r: Inside) {
    const m = g.me; this.look = { shirt: m.shirt, pants: m.pants, hat: m.hat, robe: m.robe, sleeve: m.sleeve, shorts: m.shorts, neck: m.neck }; Object.assign(m, { shirt: OR, pants: OR, hat: 0, robe: false, sleeve: true, shorts: false, neck: false })
    m.place(RX + PATH[0][0], PATH[0][1], 0); m.h = 0; m.vx = m.vz = m.vy = 0; this.guard = r.man(5.6, -5.6, -1.2, { who: 'Officer Biggs', fem: false, shirt: [0.05, 0.08, 0.2], pants: [0.03, 0.04, 0.08], sleeve: true, hat: 1, hatc: [0.03, 0.04, 0.09], size: 1.12 }); this.skip = { k: 'do', x: m.x, z: m.z, r: 99, name: 'Skip', price: 0, short: 'SKIP', use: () => this.free() }; r.only = this.skip; r.bars(1); g.partners.forEach(p => (p.vis = false)); g.nextOrder = Math.max(g.nextOrder, 25)
  }
  tick(dt: number) {
    const g = this.g, m = g.me, q = this.guard, once = (n: number, f: () => void) => { if (this.said < n) { this.said = n; f() } }; this.t += dt; const t = this.t; m.sp = q.sp = 0; m.y = 0
    if (t < AT[0]) { m.h = t < 2 ? 0 : -1.4; if (t > 0.3) once(1, () => g.say(q, 'Look at the camera. Look sorry.', 2.2)); if (t > 1.5) once(2, () => { const c = g.el.cut; g.snd.tone(1900, 0.06, 'square', 0.12); g.snd.hiss(0.3, 5000, 0.3); c.dataset.flash = '1'; setTimeout(() => delete c.dataset.flash, 160); g.toast('Say cheese. That one is going on a mug.', 3) }) }
    else if (this.leg < PATH.length) {
      const [x, z] = PATH[this.leg], a = Math.atan2(x + RX - m.x, z - m.z), d = Math.hypot(x + RX - m.x, z - m.z), s = 3; m.h += wrap(a - m.h) * Math.min(1, dt * 9); m.sp = s; if (d < s * dt + 0.05) { m.x = x + RX; m.z = z; this.leg++ } else { m.x += Math.sin(a) * s * dt; m.z += Math.cos(a) * s * dt } once(3, () => g.say(q, pick(WALK), 3.4))
      const last = this.leg > 2, tx = last ? RX - 4.3 : m.x - Math.sin(m.h) * 1.3, tz = last ? -1.9 : m.z - Math.cos(m.h) * 1.3, e = Math.hypot(tx - q.x, tz - q.z), b = Math.atan2(tx - q.x, tz - q.z); if (e > 0.15) { const v = Math.min(3.3, e * 4); q.h += wrap(b - q.h) * Math.min(1, dt * 9); q.x += Math.sin(b) * v * dt; q.z += Math.cos(b) * v * dt; q.sp = v } this.t = Math.min(this.t, AT[1])
      if (this.leg >= PATH.length) this.t = AT[1]
    } else {
      m.h += wrap(0 - m.h) * Math.min(1, dt * 5); q.h += wrap(2.4 - q.h) * Math.min(1, dt * 5); this.r.bars(1 - clamp((t - AT[1]) / 0.7, 0, 1)); if (t > AT[1] + 0.7) once(4, () => { g.shake = 0.5; g.snd.crash(0.5); g.snd.tone(140, 0.9, 'square', 0.2, 0, 90); g.say(q, pick(SHUT), 2.6) }); if (t > AT[1] + 2.6) once(5, () => { const p = this.r.people.find(h => h.who === 'Benchwarmer Bill'); if (p) g.say(p, pick(MATE), 3.4) })
      if (t > AT[2]) this.free()
    }
  }
  /** Looks at the scene from wherever it plays best. */
  cam(c: THREE.PerspectiveCamera, dt: number) {
    const m = this.g.me, t = this.t, v = c.aspect < 0.8, n = (x: number, y: number, z: number, k = 4) => { if (!this.cy) { this.cx = x; this.cy = y; this.cz = z } this.cx = damp(this.cx, x, k, dt); this.cy = damp(this.cy, y, k, dt); this.cz = damp(this.cz, z, k, dt) }
    if (t < AT[0]) { n(RX + 4, 1.55, v ? -3.4 : -4.2, 30); c.position.set(this.cx, this.cy, this.cz); c.lookAt(RX + 4, 1.25, -7.6) }
    else { const cell = this.leg >= PATH.length; n(cell ? RX - 1.9 : m.x + 2.6, cell ? 1.75 : 2.3, cell ? (v ? 0.6 : -0.5) : 0.3, 2.6); const s = this.g.shake * 0.12; c.position.set(this.cx + (Math.random() - 0.5) * s, this.cy + (Math.random() - 0.5) * s, this.cz); c.lookAt(m.x, 1.15, m.z) }
    const f = v ? 74 : 58; if (Math.abs(c.fov - f) > 0.5) { c.fov = f; c.updateProjectionMatrix() }
  }
  /** Out the front door, a few hours older. */
  free() { const g = this.g; if (this.done || g.fade > 0) return; this.done = true; g.wipe('A FEW HOURS LATER', () => { this.stop(); g.save.time += 150; if (g.save.time >= 1440) { g.save.time -= 1440; g.save.lf.day = (g.save.lf.day || 1) + 1 } const d = this.r.door; g.leave(); const x = d.x - d.nx * 1.3, z = d.z - d.nz * 1.3; if (!g.city.hash.solid(x, 1, z)) g.me.place(x, z, 0.17); g.me.h = g.yaw = Math.atan2(d.nx, d.nz); g.out = 1.5; g.sayAt({ x: d.x - d.nx * 1.6, y: 0.2, z: d.z - d.nz * 1.6 }, pick(OUT)); g.persist() }, true) }
  stop() { Object.assign(this.g.me, this.look); this.g.applyLook(); this.r.only = null; this.g.jail = null }
}
