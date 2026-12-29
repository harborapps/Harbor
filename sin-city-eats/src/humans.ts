import * as THREE from 'three'
import { Geo, damp, lerp, mat, pick, type RGB } from './util'
export type HState = 'walk' | 'drunk' | 'flee' | 'down' | 'thief' | 'brawl' | 'cop' | 'angry' | 'player' | 'stand' | 'robbed' | 'bigcop' | 'partner' | 'morty'
const C = (h: number): RGB => { const c = new THREE.Color(h); return [c.r, c.g, c.b] }
const SKIN = [0xf0c8a0, 0xd9a577, 0xa86f45, 0x7a4a2c, 0x54331f].map(C), HAIR = [0x17120f, 0x3a2416, 0x7a5228, 0xb98a4a, 0x555555, 0xa8321e].map(C)
const SHIRT = [0xd23b3b, 0x2f6fc2, 0xe8e4d8, 0x1d1d22, 0xe0a52e, 0x3c9a5f, 0xc05a9a, 0x55d0d0, 0x6a4a9a, 0xe8794a].map(C), PANT = [0x26324a, 0x1a1a1e, 0x6a5a45, 0x8a8a8a, 0x3a2e2a, 0xb0a080].map(C)
let hid = 0
export class Human {
  id = hid++; x = 0; y = 0; z = 0; h = 0; vx = 0; vy = 0; vz = 0; sp = 0; phase = Math.random() * 9; st: HState = 'walk'; t = 0; lie = 0; lieDir = 1; punch = 0; sit = false; vis = true; dead = false
  tx = 0; tz = 0; block = -1; corner = 0; dir = 1; carry = false; size = 0.94 + Math.random() * 0.12; who = ''; lines: readonly string[] = []; cool = 0; veh: any = null; wob = Math.random() * 9; keep = false; hat = 0; roll = 0; pitch = 0; robbed = false; neck = false; ring = false; ko = false; aim = 0; fem = Math.random() < 0.5; asked = false; taser = false; robe = false; ex = 0; cd = 0; foe: Human | null = null; beat = false
  skin = pick(SKIN); hair = pick(HAIR); shirt = pick(SHIRT); pants = pick(PANT); shoe: RGB = [0.05, 0.05, 0.05]; sleeve = Math.random() < 0.5; shorts = Math.random() < 0.35; hatc: RGB = pick(SHIRT); bagc: RGB = [0.95, 0.12, 0.05]
  constructor() { if (Math.random() < 0.22) this.hat = Math.random() < 0.4 ? 2 : 1 }
  place(x: number, z: number, y = 0.15) { this.x = x; this.y = y; this.z = z }
  knock(vx: number, vz: number, up: number) { if (this.st === 'down') return; this.st = 'down'; this.t = 0; this.vx = vx; this.vz = vz; this.vy = up; this.y += 0.05; this.lieDir = Math.sin(this.h) * vx + Math.cos(this.h) * vz > 0 ? 1 : -1 }
  get down() { return this.st === 'down' }
}
const GOLD: RGB = [1.25, 0.8, 0.16], WHITE: RGB = [1, 1, 1], TASE: RGB = [28, 22, 2]
const PARTS = ['torso', 'hips', 'head', 'hair', 'cap', 'brim', 'uarm', 'farm', 'hand', 'thigh', 'shin', 'shoe', 'bag', 'neck', 'gun', 'long', 'cone', 'robe'] as const
/** Draws every person with a handful of instanced meshes and jointed poses. */
export class Crowd {
  group = new THREE.Group(); private m: Record<string, THREE.InstancedMesh> = {}; private n: Record<string, number> = {}; private A = new THREE.Matrix4(); private B = new THREE.Matrix4(); private D = new THREE.Matrix4(); private R = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private s = new THREE.Vector3(); private p = new THREE.Vector3(); private col = new THREE.Color()
  constructor(public max: number, shadows: boolean) {
    const lim = (r0: number, r1: number, L: number) => { const g = new THREE.CapsuleGeometry(1, 1, 4, 9); const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), t = y > 0 ? 0 : 1, r = lerp(r0, r1, t), yy = y > 0 ? (y - 0.5) * r - r * 0.4 : -L + r * 0.4 + (y + 0.5) * r; P.setXYZ(i, P.getX(i) * r, yy, P.getZ(i) * r) } g.computeVertexNormals(); return g }
    const tor = new Geo(), t1 = new THREE.CapsuleGeometry(0.15, 0.27, 6, 14); { const P = t1.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), k = 1.02 + 0.36 * THREE.MathUtils.smoothstep(y, -0.2, 0.18); P.setXYZ(i, P.getX(i) * k, y, P.getZ(i) * 0.8) } t1.computeVertexNormals() } tor.add(t1, mat(0, 0.27, 0), [1, 1, 1]); tor.add(new THREE.CylinderGeometry(0.052, 0.06, 0.12, 9), mat(0, 0.56, 0), [0.8, 0.6, 0.5])
    const hd = new Geo(); hd.add(new THREE.SphereGeometry(0.105, 16, 12), mat(0, 0.1, 0.005, 0, 0.92, 1.16, 1.02), [1, 1, 1]); hd.add(new THREE.ConeGeometry(0.018, 0.045, 6), mat(0, 0.09, 0.115, 0, 1, 1, 1, 0.4), [0.95, 0.9, 0.9]); for (const q of [-1, 1]) { hd.add(new THREE.SphereGeometry(0.013, 6, 5), mat(q * 0.037, 0.118, 0.1), [0.02, 0.02, 0.02]); hd.add(new THREE.SphereGeometry(0.02, 6, 5), mat(q * 0.098, 0.1, 0), [0.95, 0.9, 0.9]) } hd.add(new THREE.BoxGeometry(0.045, 0.008, 0.01), mat(0, 0.042, 0.1), [0.5, 0.25, 0.25])
    const hr = new THREE.SphereGeometry(0.115, 14, 8, 0, Math.PI * 2, 0, 1.75); hr.applyMatrix4(mat(0, 0.125, -0.012, 0, 0.95, 1.03, 1.02, -0.35))
    const cg = new Geo(); cg.add(new THREE.SphereGeometry(0.122, 14, 6, 0, Math.PI * 2, 0, 1.45), mat(0, 0.14, 0), [1, 1, 1]); cg.add(new THREE.CylinderGeometry(0.095, 0.095, 0.012, 14), mat(0, 0.155, 0.1, 0, 1, 1, 1, 0.12), [0.7, 0.7, 0.7]); const cap = cg.geometry(); const brim = new THREE.CylinderGeometry(0.2, 0.2, 0.014, 18); brim.translate(0, 0.155, 0)
    const bag = new Geo(); bag.add(new THREE.BoxGeometry(0.44, 0.46, 0.34), mat(0, 0.3, -0.34), [1, 1, 1]); bag.add(new THREE.BoxGeometry(0.45, 0.035, 0.35), mat(0, 0.46, -0.34), [2.2, 2.2, 2]); bag.add(new THREE.BoxGeometry(0.2, 0.14, 0.01), mat(0, 0.27, -0.515), [3, 5, 5])
    const hip = new THREE.CapsuleGeometry(0.135, 0.07, 4, 12); hip.applyMatrix4(mat(0, 0.02, 0, 0, 1.1, 0.95, 0.82)); const shoe = new Geo(); shoe.add(new THREE.CapsuleGeometry(0.045, 0.15, 4, 8), mat(0, -0.02, 0.055, 0, 1, 0.9, 1, 1.57), [1, 1, 1])
    const cn = new Geo(); cn.add(new THREE.BoxGeometry(0.3, 0.025, 0.3), mat(0, 0.185, -0.01), [0.95, 0.24, 0.03]); cn.add(new THREE.CylinderGeometry(0.03, 0.125, 0.36, 16), mat(0, 0.37, -0.01), [0.95, 0.24, 0.03]); cn.add(new THREE.CylinderGeometry(0.072, 0.095, 0.09, 16), mat(0, 0.36, -0.01), [1, 1, 0.95]); for (const q of [-1, 1]) { cn.add(new THREE.CapsuleGeometry(0.02, 0.07, 4, 8), mat(q * 0.045, 0.06, 0.108, 0, 1, 1, 1, 0, q * 1.1), [0.4, 0.39, 0.38]); cn.add(new THREE.CapsuleGeometry(0.012, 0.04, 4, 6), mat(q * 0.042, 0.15, 0.1, 0, 1, 1, 1, 0, q * 1.95), [0.3, 0.29, 0.28]) }
    const rb = new Geo(); rb.add(new THREE.CylinderGeometry(0.165, 0.27, 0.66, 20, 1, true), mat(0, -0.28, 0, 0, 1, 1, 0.86), [1, 1, 1]); rb.add(new THREE.TorusGeometry(0.168, 0.02, 6, 22).rotateX(Math.PI / 2), mat(0, 0.05, 0, 0, 1, 1, 0.86), [0.35, 0.3, 0.6]); rb.add(new THREE.CylinderGeometry(0.262, 0.274, 0.05, 20, 1, true), mat(0, -0.59, 0, 0, 1, 1, 0.86), [1.3, 1.9, 9])
    const lh = new Geo(); lh.add(new THREE.CapsuleGeometry(0.098, 0.2, 5, 12), mat(0, 0.0, -0.062, 0, 1.02, 1, 0.52), [1, 1, 1]); for (const q of [-1, 1]) lh.add(new THREE.CapsuleGeometry(0.03, 0.16, 4, 8), mat(q * 0.088, 0.03, 0.012), [0.94, 0.94, 0.94]); const nk = new Geo(); nk.add(new THREE.TorusGeometry(0.098, 0.011, 6, 22), mat(0, 0.44, 0.045, 0, 1, 1, 1, 1.02), [1, 1, 1]); nk.add(new THREE.SphereGeometry(0.024, 8, 6), mat(0, 0.36, 0.137), [1.4, 1.4, 1.5]); const gn = new Geo(); gn.add(new THREE.BoxGeometry(0.035, 0.17, 0.05), mat(0, -0.1, 0.05), [0.08, 0.08, 0.09]); gn.add(new THREE.BoxGeometry(0.035, 0.05, 0.11), mat(0, -0.03, 0.09), [0.05, 0.05, 0.05])
    const g: Record<string, THREE.BufferGeometry> = { torso: tor.geometry(), hips: hip, head: hd.geometry(), hair: hr, cap, brim, uarm: lim(0.056, 0.044, 0.3), farm: lim(0.042, 0.032, 0.26), hand: new THREE.SphereGeometry(0.045, 8, 6), thigh: lim(0.085, 0.06, 0.45), shin: lim(0.06, 0.04, 0.44), shoe: shoe.geometry(), bag: bag.geometry(), neck: nk.geometry(), gun: gn.geometry(), long: lh.geometry(), cone: cn.geometry(), robe: rb.geometry() }
    for (const k of PARTS) { const vc = ['torso', 'head', 'shoe', 'bag', 'neck', 'gun', 'long', 'cone', 'robe'].includes(k), two = ['uarm', 'farm', 'hand', 'thigh', 'shin', 'shoe'].includes(k), I = new THREE.InstancedMesh(g[k], new THREE.MeshStandardMaterial({ roughness: 0.82, vertexColors: vc, side: k === 'robe' ? THREE.DoubleSide : THREE.FrontSide }), max * (two ? 2 : 1)); I.setColorAt(0, new THREE.Color()); I.frustumCulled = false; I.castShadow = shadows; this.m[k] = I; this.group.add(I) }
  }
  private put(k: string, M: THREE.Matrix4, c: RGB) { const i = this.n[k]++; this.m[k].setMatrixAt(i, M); this.m[k].setColorAt(i, this.col.setRGB(c[0], c[1], c[2])) }
  private jt(P: THREE.Matrix4, out: THREE.Matrix4, x: number, y: number, z: number, rx: number, rz = 0) { out.compose(this.p.set(x, y, z), this.q.setFromEuler(this.e.set(rx, 0, rz)), this.s.set(1, 1, 1)); return out.premultiply(P) }
  update(hs: Human[], dt: number) {
    for (const k of PARTS) this.n[k] = 0
    let c = 0
    for (const h of hs) {
      if (!h.vis || c++ >= this.max) continue
      const v = h.sp, run = THREE.MathUtils.smoothstep(v, 2.2, 5.5); h.phase += dt * (v < 0.1 ? 0 : 3.3 + v * 1.45); h.lie = damp(h.lie, h.down ? 1 : 0, h.down ? 9 : 5, dt); if (h.punch > 0) h.punch -= dt * 3.2
      const amp = Math.min(1, v / 1.4) * lerp(0.42, 0.95, run), s = Math.sin(h.phase), bob = Math.abs(Math.cos(h.phase)) * 0.035 * Math.min(1, v), sway = h.st === 'drunk' ? Math.sin(h.phase * 0.5 + h.wob) * 0.16 : 0
      this.e.order = 'YXZ'; this.q.setFromEuler(this.e.set(h.lie * 1.5 * h.lieDir + h.pitch, h.h, sway + h.roll)); this.R.compose(this.p.set(h.x, h.y + h.lie * 0.16, h.z), this.q, this.s.setScalar(h.size)); this.e.order = 'XYZ'
      const hy = (h.sit ? 0.12 : 0.92) + bob - h.lie * 0.0, lean = h.sit ? 0.16 : run * 0.2 + (h.punch > 0 ? 0.12 : 0)
      const T = this.jt(this.R, this.A, 0, hy, 0, lean).clone(); this.put('torso', h.fem ? this.D.copy(T).scale(this.s.set(0.84, 1, 0.92)) : T, h.shirt); this.jt(this.R, this.D, 0, hy, 0, 0); if (h.fem) this.D.scale(this.s.set(1.1, 1.05, 1.06)); this.put('hips', this.D, h.pants); if (h.carry) this.put('bag', T, h.bagc); if (h.neck) this.put('neck', T, GOLD)
      const H = this.jt(T, this.D, 0, 0.6, 0.012, -lean * 0.8); this.put('head', H, h.skin); if (h.fem) this.put('long', H, h.hair); if (h.robe) { this.jt(this.R, this.B, 0, hy, 0, h.sit ? -1 : 0); this.put('robe', this.B, h.shirt) } if (h.hat === 3) { this.put('hair', H, h.hair); this.put('cone', H, WHITE) } else if (!h.hat) this.put('hair', H, h.hair); else { this.put('cap', H, h.hatc); if (h.hat === 2) this.put('brim', H, h.hatc) }
      for (const q of [-1, 1]) {
        const w = s * q; let a = w * amp * 0.85, el = -lerp(0.18, 1.45, run); if (h.sit) { a = -1.05; el = -0.35 } if (h.down) { a = -2.2 + q * 0.4; el = -0.4 } if (h.punch > 0 && q > 0) { const k = Math.sin(Math.min(1, h.punch) * Math.PI); a = -1.5 * k; el = -1.2 * (1 - k) } if (h.st === 'thief' && h.carry) { a = -0.9; el = -1.3 } if (h.st === 'angry' || h.st === 'brawl') { a = -1.2 + Math.sin(h.phase * 1 + q + h.t * 9) * 0.35; el = -1.3 }
        if (h.st === 'robbed') { a = -2.75; el = -0.35 } if (h.aim > 0 && q < 0) { a = -1.52 - lean; el = -0.04 }
        this.jt(T, this.B, q * (h.fem ? 0.165 : 0.19), 0.44, 0, a, q * 0.07); this.put('uarm', this.B, h.shirt); const F = this.jt(this.B, this.D, 0, -0.29, 0, el); this.put('farm', F, h.sleeve ? h.shirt : h.skin); this.jt(F, this.B, 0, -0.29, 0, 0); this.put('hand', this.B, h.skin); if (h.aim > 0 && q < 0) this.put('gun', this.B, h.taser ? TASE : WHITE)
        let th = -w * amp, kn = Math.max(0, Math.cos(h.phase + (q > 0 ? 0 : Math.PI))) * amp * 1.5 + 0.06; if (h.sit) { th = -1.35; kn = 1.45 } if (h.down) { th = q * 0.25; kn = 0.4 }
        this.jt(this.R, this.B, q * 0.09, hy, 0, th, h.sit ? q * 0.12 : 0); this.put('thigh', this.B, h.pants); const S = this.jt(this.B, this.D, 0, -0.44, 0, kn); this.put('shin', S, h.shorts ? h.skin : h.pants); this.jt(S, this.B, 0, -0.42, 0, 0.05); this.put('shoe', this.B, h.shoe)
      }
    }
    for (const k of PARTS) { const m = this.m[k]; m.count = this.n[k]; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true }
  }
}
