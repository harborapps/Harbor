import * as THREE from 'three'
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const damp = (a: number, b: number, k: number, dt: number) => lerp(a, b, 1 - Math.exp(-k * dt))
/** Brings an angle into -PI..PI in one step, however large it is. */
export const wrap = (a: number) => { if (a <= Math.PI && a >= -Math.PI) return a; const t = Math.PI * 2, r = a - t * Math.round(a / t); return Number.isFinite(r) ? r : 0 }
export const pick = <T,>(a: readonly T[], r = Math.random): T => a[Math.floor(r() * a.length)]
export function mulberry(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
export function shuffle<T>(a: T[], r: () => number) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
export type RGB = [number, number, number]
const tc = new THREE.Color()
export const rgb = (hex: string | number, k = 1): RGB => { tc.set(hex as any); return [tc.r * k, tc.g * k, tc.b * k] }

/** Collects quads and small geometries into one mesh per material. */
export class Geo {
  p: number[] = []; n: number[] = []; u: number[] = []; c: number[] = []
  quad(a: number[], b: number[], c: number[], d: number[], nx: number, ny: number, nz: number, uv: number[], col: RGB) {
    this.p.push(...a, ...b, ...c, ...a, ...c, ...d)
    for (let i = 0; i < 6; i++) { this.n.push(nx, ny, nz); this.c.push(col[0], col[1], col[2]) }
    this.u.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[1], uv[2], uv[3], uv[0], uv[3])
  }
  /** walls only (or all sides when caps is set); s = metres per texture tile */
  box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, col: RGB, caps = true, s = 28, ou = 0, ov = 0) {
    const v0 = y0 / s + ov, v1 = y1 / s + ov, w = (x1 - x0) / s, d = (z1 - z0) / s
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], 0, 0, 1, [ou, v0, ou + w, v1], col)
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], 0, 0, -1, [ou, v0, ou + w, v1], col)
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], 1, 0, 0, [ou, v0, ou + d, v1], col)
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], -1, 0, 0, [ou, v0, ou + d, v1], col)
    if (caps) this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], 0, 1, 0, [0, 0, w, d], col)
  }
  flat(x0: number, x1: number, z0: number, z1: number, y: number, col: RGB, uv = [0, 0, 1, 1]) {
    this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], 0, 1, 0, uv, col)
  }
  sign(x: number, y: number, z: number, w: number, h: number, nx: number, nz: number, uv: number[], col: RGB) {
    const rx = nz * w / 2, rz = -nx * w / 2
    this.quad([x - rx, y - h / 2, z - rz], [x + rx, y - h / 2, z + rz], [x + rx, y + h / 2, z + rz], [x - rx, y + h / 2, z - rz], nx, 0, nz, uv, col)
  }
  add(g: THREE.BufferGeometry, m: THREE.Matrix4 | null, col: RGB | null) {
    const q = g.index ? g.toNonIndexed() : g.clone()
    if (m) q.applyMatrix4(m)
    const P = q.attributes.position.array, N = q.attributes.normal.array, U = q.attributes.uv?.array, K = q.attributes.color?.array
    for (let i = 0; i < P.length; i++) { this.p.push(P[i]); this.n.push(N[i]) }
    for (let i = 0; i < P.length / 3; i++) { this.u.push(U ? U[i * 2] : 0, U ? U[i * 2 + 1] : 0); if (col) this.c.push(col[0], col[1], col[2]); else this.c.push(K![i * 3], K![i * 3 + 1], K![i * 3 + 2]) }
    q.dispose()
  }
  /** Same shape in about two thirds of the memory. The arrays are dropped here, and the copy in main memory goes once the graphics chip has it. */
  packed() {
    const g = new THREE.BufferGeometry(), n = this.p.length / 3, N = new Int8Array(n * 4), free = function (this: any) { this.array = null }, set = (k: string, a: THREE.BufferAttribute) => { g.setAttribute(k, a.onUpload(free)) }
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) N[i * 4 + k] = Math.round(Math.max(-1, Math.min(1, this.n[i * 3 + k])) * 127)
    let top = 0; for (const v of this.c) if (v > top) top = v
    set('position', new THREE.BufferAttribute(new Float32Array(this.p), 3)); set('uv', new THREE.BufferAttribute(new Float32Array(this.u), 2)); set('normal', new THREE.BufferAttribute(N, 4, true)); g.computeBoundingSphere()
    if (top <= 1) { const C = new Uint16Array(n * 3); for (let i = 0; i < C.length; i++) C[i] = Math.round(this.c[i] * 65535); set('color', new THREE.BufferAttribute(C, 3, true)) } else set('color', new THREE.BufferAttribute(new Float32Array(this.c), 3))
    this.p = []; this.n = []; this.u = []; this.c = []; return g
  }
  geometry() {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3))
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2))
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3))
    return g
  }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler()
export const mat = (x: number, y: number, z: number, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) =>
  _m.clone().compose(new THREE.Vector3(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz))

export interface Box { x0: number; x1: number; z0: number; z1: number; y0: number; y1: number }
export interface Post { x: number; z: number; r: number }
/** Spatial hash for static colliders. */
export class Hash {
  m = new Map<number, { b: Box[]; p: Post[] }>(); S = 32
  static empty = { b: [] as Box[], p: [] as Post[] }
  key(i: number, j: number) { return (i + 500) * 1000 + j + 500 }
  cell(i: number, j: number) { const k = this.key(i, j); let c = this.m.get(k); if (!c) this.m.set(k, (c = { b: [], p: [] })); return c }
  box(b: Box) {
    const S = this.S, e = 3.5
    for (let i = Math.floor((b.x0 - e) / S); i <= Math.floor((b.x1 + e) / S); i++) for (let j = Math.floor((b.z0 - e) / S); j <= Math.floor((b.z1 + e) / S); j++) this.cell(i, j).b.push(b)
  }
  post(p: Post) {
    const S = this.S, e = 2
    for (let i = Math.floor((p.x - e) / S); i <= Math.floor((p.x + e) / S); i++) for (let j = Math.floor((p.z - e) / S); j <= Math.floor((p.z + e) / S); j++) this.cell(i, j).p.push(p)
  }
  at(x: number, z: number) { return this.m.get(this.key(Math.floor(x / this.S), Math.floor(z / this.S))) || Hash.empty }
  solid(x: number, y: number, z: number) { for (const b of this.at(x, z).b) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && y > b.y0 && y < b.y1) return true; return false }
  los(ax: number, az: number, bx: number, bz: number, y = 1.5) {
    const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 3)
    for (let i = 1; i < n; i++) { const t = i / n; if (this.solid(ax + (bx - ax) * t, y, az + (bz - az) * t)) return false }
    return true
  }
  /** Pushes a circle out of static colliders. Returns contact normal in out, or false. */
  push(o: { x: number; z: number }, y: number, r: number, out: { nx: number; nz: number }, step = 0.5) {
    let hit = false
    const c = this.at(o.x, o.z)
    for (const b of c.b) {
      if (y + step >= b.y1 || y + 1.6 < b.y0) continue
      const cx = clamp(o.x, b.x0, b.x1), cz = clamp(o.z, b.z0, b.z1), dx = o.x - cx, dz = o.z - cz, d = dx * dx + dz * dz
      if (d >= r * r) continue
      if (d > 1e-6) { const l = Math.sqrt(d); out.nx = dx / l; out.nz = dz / l; o.x = cx + out.nx * r; o.z = cz + out.nz * r }
      else {
        const a = o.x - b.x0, e = b.x1 - o.x, f = o.z - b.z0, g = b.z1 - o.z, m = Math.min(a, e, f, g)
        out.nx = m === a ? -1 : m === e ? 1 : 0; out.nz = out.nx ? 0 : m === f ? -1 : 1
        if (out.nx) o.x = out.nx < 0 ? b.x0 - r : b.x1 + r; else o.z = out.nz < 0 ? b.z0 - r : b.z1 + r
      }
      hit = true
    }
    if (y < 5) for (const p of c.p) {
      const dx = o.x - p.x, dz = o.z - p.z, R = r + p.r, d = dx * dx + dz * dz
      if (d < R * R && d > 1e-6) { const l = Math.sqrt(d); out.nx = dx / l; out.nz = dz / l; o.x = p.x + out.nx * R; o.z = p.z + out.nz * R; hit = true }
    }
    return hit
  }
}
