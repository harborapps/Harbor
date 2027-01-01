import type { Game } from './game'
import type { Vehicle } from './vehicles'
import { damp, wrap } from './util'

/** Forklifts: only ever behind the pet store, the casinos, the tow yard and the airport. */
type P2 = { x: number; z: number }
interface Site extends P2 { id: string; h: number; r: number; v: Vehicle | null; wait: number }
const D = (a: P2, b: P2) => Math.hypot(a.x - b.x, a.z - b.z)
export class Lifts {
  sites: Site[] = []; private t = 0; private truck: Vehicle | null = null
  constructor(public g: Game) {}
  /** Finds the first open ground behind a building, going straight through from its front door. */
  spawn() {
    const c = this.g.city, H = c.hash, clear = (x: number, z: number, e = 1.1) => [[0, 0], [e, 0], [-e, 0], [0, e], [0, -e], [e, e], [-e, -e], [e, -e], [-e, e]].every(([a, b]) => !H.solid(x + a, 0.8, z + b)); this.sites = []; this.truck = null; this.t = 1
    const back = (id: string, f: (P2 & { nx: number; nz: number }) | null | undefined) => { if (!f) return; let hit = false; for (let d = 3; d < 130; d += 0.5) { const x = f.x - f.nx * d, z = f.z - f.nz * d; if (H.solid(x, 0.8, z)) { hit = true; continue } if (!hit) continue; let best: Site | null = null; for (const o of [0, 6, -6, 12, -12, 18, -18, 24, -24]) for (const k of [0, 1, 2, 3, 4]) { const X = x - f.nx * k + Math.abs(f.nz) * o, Z = z - f.nz * k + Math.abs(f.nx) * o; if (!clear(X, Z) || c.ground(X, Z) < 0.1) continue; let r = 0; while (r < 9 && clear(X + Math.abs(f.nz) * (r + 1), Z + Math.abs(f.nx) * (r + 1)) && clear(X - Math.abs(f.nz) * (r + 1), Z - Math.abs(f.nx) * (r + 1))) r++; if (!best || r > best.r) best = { id, x: X, z: Z, h: f.nz ? Math.PI / 2 : 0, r, v: null, wait: 0 } } if (best) { this.sites.push(best); return } if (d > 110) return } }
    back('pet', c.petStore); c.casinos.forEach((q, i) => back('casino' + i, q)); if (c.yard) back('tow', { x: c.yard.shop.x, z: c.yard.shop.z, nx: 0, nz: 1 }); if (c.air) { const a = c.air.stands[3]; for (const [x, z] of [[a.x - 21, a.z], [a.x - 21, a.z + 10], [a.x + 22, a.z + 24]]) if (clear(x, z)) { this.sites.push({ id: 'air', x, z, h: 0, r: 7, v: null, wait: 0 }); break } }
  }
  site(id: string) { return this.sites.find(s => s.id === id) || null }
  private gone(v: Vehicle) { const g = this.g, i = g.vs.indexOf(v); if (i >= 0) g.vs.splice(i, 1); g.e.scene.remove(v.root); g.hs = g.hs.filter(h => h.veh !== v) }
  clear(id: string) { const s = this.site(id); if (s) { if (s.v && s.v !== this.g.car) this.gone(s.v); s.v = null; s.wait = 200 } }
  /** Taking one from a worker is a phone call. Taking a parked one is a phone call too, unless you are dressed for it. */
  busted(driven: boolean) { const g = this.g; g.heat = Math.max(g.heat, driven ? 3 : 2); g.eta = driven ? 3 : 5; g.scene = { x: g.px, z: g.pz }; g.unseen = 0; g.snd.bad(); setTimeout(() => g.toast(driven ? 'You threw a man off a forklift. Every radio on the block just lit up.' : 'You are not dressed like somebody who drives a forklift. Somebody called it in.', 4), 60) }
  /** The delivery truck finds its own way back to the pet store. */
  home(v: Vehicle) { v.mission = 1; this.t = 2 }
  tick(dt: number) {
    const g = this.g, p = { x: g.px, z: g.pz }; for (const v of g.vs) if (v.s.id === 'lift') { const o = v as any, was = o.hp0 ?? v.hp; if (v.hp < was && v.hp > -50) { v.hp = was - (was - v.hp) * 0.03; v.dead = false } o.hp0 = v.hp }
    if (g.room || (this.t -= dt) > 0) return; this.t = 0.5
    for (const s of this.sites) {
      const d = D(s, p), v = s.v; s.wait -= 0.5; if (v && (v === g.car || v.own || v.towed || !g.vs.includes(v) || D(v, s) > 40)) { s.v = null; s.wait = 420; v.keep = v.own ? true : v === g.car; continue } if (v) { if (d > 190) { this.gone(v); s.v = null } continue }
      if (d > 150 || d < 22 || s.wait > 0) continue; if (g.vs.some(q => D(q, s) < 4)) continue; const n = (s.v = g.add('lift', 0xffb400)); n.place(s.x, s.z, s.h, g.city.ground(s.x, s.z)); n.keep = true; n.lights(false); if (s.r >= 4 && Math.random() < 0.4) this.work(s, n); else { n.mode = 'parked'; n.driver = false }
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
