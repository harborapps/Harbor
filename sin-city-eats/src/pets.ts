import { HOMES } from './extra'
import * as THREE from 'three'
import type { Game } from './game'
import { clamp, damp, mat, wrap, Geo, type RGB } from './util'
import { decal } from './vehicles'

/** Shape and colour of each animal. Lengths are in tiger units, then scaled. */
interface Kind { id: string; name: string; price: number; desc: string; size: number; leg: number; fat: number; len: number; head: number; snout: number; neck: number; tail: 'long' | 'stub' | 'curl' | 'up'; ear: 'round' | 'point' | 'flop' | 'tall'; horn?: boolean; base: RGB; belly: RGB; dark: RGB; pat: 'stripe' | 'patch' | 'none'; say: string }
export const PETS: Kind[] = [
  { id: 'tiger', name: 'Tiger', price: 50000, desc: 'Police keep their distance until 20 of them show up.', size: 1, leg: 1, fat: 1, len: 1, head: 1.16, snout: 0.5, neck: 1, tail: 'long', ear: 'round', base: [0.92, 0.36, 0.05], belly: [0.95, 0.88, 0.76], dark: [0.02, 0.015, 0.012], pat: 'stripe', say: 'RAAAWR!' },
  { id: 'dog', name: 'Dog', price: 25, desc: 'A very good boy. Zero legal protection.', size: 0.62, leg: 1.05, fat: 0.8, len: 0.86, head: 0.98, snout: 1.35, neck: 1.35, tail: 'up', ear: 'flop', base: [0.55, 0.33, 0.14], belly: [0.85, 0.72, 0.52], dark: [0.16, 0.08, 0.04], pat: 'patch', say: 'Woof!' },
  { id: 'cat', name: 'Cat', price: 15, desc: 'Will follow you. Will not admit it.', size: 0.38, leg: 0.95, fat: 0.82, len: 0.88, head: 1.1, snout: 0.7, neck: 1.1, tail: 'long', ear: 'point', base: [0.22, 0.22, 0.25], belly: [0.7, 0.7, 0.72], dark: [0.07, 0.07, 0.08], pat: 'stripe', say: 'Mrow.' },
  { id: 'goat', name: 'Goat', price: 35, desc: 'Has eaten three delivery bags already.', size: 0.72, leg: 1.12, fat: 1, len: 0.84, head: 0.84, snout: 1.35, neck: 1.7, tail: 'stub', ear: 'flop', horn: true, base: [0.82, 0.78, 0.7], belly: [0.9, 0.88, 0.82], dark: [0.25, 0.17, 0.12], pat: 'patch', say: 'MEHHH!' },
  { id: 'pig', name: 'Pig', price: 30, desc: 'Judges you every time you deliver bacon.', size: 0.66, leg: 0.9, fat: 1.25, len: 0.9, head: 1.12, snout: 1.05, neck: 0.8, tail: 'curl', ear: 'point', base: [0.93, 0.55, 0.52], belly: [0.96, 0.68, 0.64], dark: [0.7, 0.34, 0.34], pat: 'none', say: 'Oink?' },
  { id: 'llama', name: 'Llama', price: 45, desc: 'Fancy. Spits at people, but never at cops.', size: 0.98, leg: 1.3, fat: 1.06, len: 0.78, head: 0.7, snout: 1.25, neck: 3.4, tail: 'stub', ear: 'tall', base: [0.88, 0.8, 0.66], belly: [0.94, 0.9, 0.8], dark: [0.55, 0.38, 0.24], pat: 'none', say: 'Hmmmm.' },
]
/** Animals that belong to somebody else. */
export const WILD: Kind[] = [
  { id: 'collateral', name: 'Collateral', price: 0, desc: '', size: 0.33, leg: 0.95, fat: 0.8, len: 0.86, head: 1.12, snout: 0.66, neck: 1.1, tail: 'long', ear: 'point', base: [0.022, 0.02, 0.026], belly: [0.03, 0.028, 0.034], dark: [0.012, 0.012, 0.014], pat: 'none', say: 'Mrow.' },
  { id: 'cow', name: 'Cow', price: 0, desc: '', size: 1.12, leg: 1.12, fat: 1.45, len: 0.95, head: 1.08, snout: 1.5, neck: 1.2, tail: 'long', ear: 'flop', horn: true, base: [0.035, 0.032, 0.034], belly: [0.05, 0.045, 0.045], dark: [0.015, 0.014, 0.015], pat: 'none', say: 'Moo.' },
  { id: 'horse', name: 'Horse', price: 0, desc: '', size: 1.34, leg: 1.42, fat: 1.05, len: 0.9, head: 0.86, snout: 1.6, neck: 2.2, tail: 'long', ear: 'point', base: [0.24, 0.1, 0.045], belly: [0.3, 0.14, 0.07], dark: [0.03, 0.02, 0.02], pat: 'none', say: 'Pffft.' },
  { id: 'mare', name: 'Horse', price: 0, desc: '', size: 1.28, leg: 1.42, fat: 1.05, len: 0.9, head: 0.86, snout: 1.6, neck: 2.2, tail: 'long', ear: 'point', base: [0.04, 0.036, 0.038], belly: [0.06, 0.05, 0.05], dark: [0.015, 0.015, 0.015], pat: 'none', say: 'Hrrmph.' },
  { id: 'hog', name: 'Hog', price: 0, desc: '', size: 0.9, leg: 0.84, fat: 1.45, len: 0.95, head: 1.1, snout: 1.1, neck: 0.8, tail: 'curl', ear: 'flop', base: [0.8, 0.45, 0.42], belly: [0.62, 0.38, 0.3], dark: [0.4, 0.22, 0.18], pat: 'patch', say: 'Oink.' },
  { id: 'gray', name: 'Gray Cat', price: 0, desc: '', size: 0.36, leg: 0.95, fat: 0.86, len: 0.86, head: 1.12, snout: 0.66, neck: 1.1, tail: 'long', ear: 'point', base: [0.3, 0.31, 0.34], belly: [0.42, 0.43, 0.46], dark: [0.17, 0.175, 0.19], pat: 'none', say: 'Mrrp.' },
  { id: 'doe', name: 'Deer', price: 0, desc: '', size: 0.84, leg: 1.42, fat: 0.82, len: 0.8, head: 0.74, snout: 1.35, neck: 2.3, tail: 'stub', ear: 'flop', base: [0.5, 0.3, 0.15], belly: [0.84, 0.74, 0.6], dark: [0.3, 0.18, 0.1], pat: 'none', say: '...' },
  { id: 'stag', name: 'Deer', price: 0, desc: '', size: 0.94, leg: 1.42, fat: 0.86, len: 0.8, head: 0.76, snout: 1.35, neck: 2.4, tail: 'stub', ear: 'flop', horn: true, base: [0.44, 0.26, 0.13], belly: [0.8, 0.7, 0.56], dark: [0.26, 0.16, 0.09], pat: 'none', say: '...' },
  { id: 'bull', name: 'Bull', price: 0, desc: '', size: 1.3, leg: 1.06, fat: 1.65, len: 0.98, head: 1.2, snout: 1.35, neck: 1.1, tail: 'long', ear: 'flop', horn: true, base: [0.2, 0.09, 0.05], belly: [0.26, 0.13, 0.08], dark: [0.06, 0.03, 0.02], pat: 'none', say: 'MOOOO!' },
]
export const MAX_PETS = 8
/** Bigger homes hold more animals. */
export const petRoom = (g: Game) => MAX_PETS + Math.max(...g.save.homes.map(h => HOMES.find(q => q.id === h)?.pets || 0))
type Ring = [z: number, y: number, rx: number, ry: number]
/** Smooth tube through a list of rings, coloured point by point. */
export function loft(r: Ring[], col: (x: number, y: number, z: number, a: number) => RGB, seg = 26, sub = 7) {
  const P: number[] = [], C: number[] = [], I: number[] = [], cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), n = (r.length - 1) * sub
  for (let i = 0; i <= n; i++) { const k = Math.min(r.length - 2, Math.floor(i / sub)), t = i / sub - k, g = (j: number) => cr(r[Math.max(0, k - 1)][j], r[k][j], r[k + 1][j], r[Math.min(r.length - 1, k + 2)][j], t), z = g(0), y = g(1), rx = Math.max(0.004, g(2)), ry = Math.max(0.004, g(3)); for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2, x = Math.sin(a) * rx, yy = y + Math.cos(a) * ry; P.push(x, yy, z); C.push(...col(x, yy, z, a)) } }
  for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; I.push(a, b, a + 1, b, b + 1, a + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g
}
const M = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide }), cache = new Map<string, Record<string, THREE.BufferGeometry>>()
function parts(k: Kind) {
  const old = cache.get(k.id); if (old) return old
  const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  const paint = (freq: number) => (x: number, y: number, z: number, a: number): RGB => { const down = clamp((-Math.cos(a) - 0.35) * 2.4, 0, 1); let c = mix(k.base, k.belly, down); if (k.pat === 'stripe') { const w = Math.sin(z * freq + Math.sin(a * 2 + z * 5) * 1.1 + Math.abs(x) * 6); c = mix(c, k.dark, clamp((w - 0.42) * 5, 0, 1) * (1 - down * 0.75)) } if (k.pat === 'patch') { const w = Math.sin(x * 9 + 1) * Math.sin(z * 5.5 + 0.6) * Math.cos(y * 6); c = mix(c, k.dark, clamp((w - 0.18) * 6, 0, 1)) } return c }
  const f = k.fat, L = k.len, body = loft([[-0.8 * L, 0, 0.02, 0.02], [-0.76 * L, 0, 0.15 * f, 0.16 * f], [-0.52 * L, 0, 0.225 * f, 0.255 * f], [-0.1 * L, -0.03, 0.215 * f, 0.235 * f], [0.32 * L, 0.0, 0.235 * f, 0.285 * f], [0.62 * L, 0.05, 0.18 * f, 0.225 * f], [0.78 * L, 0.09, 0.02, 0.03]], paint(24), 30, 9)
  const nh = 0.16 * k.neck, neck = loft([[0, 0, 0.15 * Math.min(1.1, f), 0.17 * Math.min(1.1, f)], [0.5, 0, 0.125 * Math.min(1, f), 0.14 * Math.min(1, f)], [1, 0, 0.115, 0.125]], paint(12), 20, 6); neck.scale(1, 1, Math.max(0.24, nh + 0.1))
  const s = k.snout, h = new Geo(), pink: RGB = k.id === 'pig' || k.id === 'hog' ? [0.85, 0.4, 0.4] : [0.12, 0.06, 0.06], B = (g: THREE.BufferGeometry, m: THREE.Matrix4, c: RGB) => h.add(g, m, c)
  const head = loft([[-0.17, 0.02, 0.02, 0.02], [-0.14, 0.02, 0.1, 0.1], [0, 0.03, 0.165, 0.155], [0.12, 0.0, 0.135, 0.125], [0.12 + 0.1 * s, -0.045, 0.085, 0.075], [0.12 + 0.17 * s, -0.05, 0.068, 0.058], [0.13 + 0.18 * s, -0.05, 0.01, 0.01]], (x, y, z, a) => (z > 0.13 ? k.belly : k.pat === 'stripe' && Math.abs(Math.sin(z * 34 + Math.abs(x) * 26)) > 0.86 && y > 0.02 ? k.dark : -Math.cos(a) > 0.55 ? k.belly : k.base), 24, 6)
  B(new THREE.SphereGeometry(k.id === 'pig' ? 0.06 : 0.026, 10, 8), mat(0, -0.03, 0.13 + 0.18 * s, 0, 1.1, 0.85, 0.5), pink); B(new THREE.BoxGeometry(0.07, 0.007, 0.01), mat(0, -0.085, 0.115 + 0.165 * s), [0.08, 0.03, 0.03])
  for (const q of [-1, 1]) { B(new THREE.SphereGeometry(0.024, 10, 8), mat(q * 0.082, 0.062, 0.128), k.id === 'tiger' || k.id === 'cat' || k.id === 'collateral' || k.id === 'gray' ? [1.1, 0.75, 0.05] : [0.03, 0.02, 0.02]); B(new THREE.SphereGeometry(0.012, 8, 6), mat(q * 0.086, 0.064, 0.147), [0.005, 0.005, 0.005]); const E = k.ear
    if (E === 'round') { B(new THREE.SphereGeometry(0.062, 12, 8), mat(q * 0.118, 0.165, -0.03, 0, 1, 1, 0.45), k.dark); B(new THREE.SphereGeometry(0.036, 10, 8), mat(q * 0.118, 0.165, -0.008, 0, 1, 1, 0.45), k.belly) } if (E === 'point') B(new THREE.ConeGeometry(0.056, 0.13, 8), mat(q * 0.1, 0.19, -0.02, 0, 1, 1, 0.5, 0, -q * 0.22), k.dark); if (E === 'flop') B(new THREE.SphereGeometry(0.07, 10, 8), mat(q * 0.165, 0.045, -0.03, 0, 0.35, 1.45, 0.8, 0, q * 0.25), k.dark); if (E === 'tall') B(new THREE.ConeGeometry(0.045, 0.24, 8), mat(q * 0.08, 0.25, -0.05, 0, 1, 1, 0.55, 0, q * -0.08), k.dark)
    if (k.horn) for (let i = 0; i < 5; i++) B(new THREE.CylinderGeometry(0.03 - i * 0.005, 0.034 - i * 0.005, 0.075, 7), mat(q * (0.07 + i * 0.012), 0.19 + i * 0.05, -0.05 - i * i * 0.013, 0, 1, 1, 1, -0.25 - i * 0.2), [0.4, 0.33, 0.24]) }
  const H = 0.64 * k.leg, lt = 0.075 * (0.6 + f * 0.4), leg = loft([[0, 0, 0.12 * f, 0.145 * f], [H * 0.3, 0.0, lt * 1.15, lt * 1.3], [H * 0.62, 0.01, lt * 0.78, lt * 0.8], [H * 0.9, 0, lt * 0.78, lt * 0.8], [H * 0.95, -0.02, lt * 1.05, lt * 1.3], [H, -0.02, 0.01, 0.01]], (x, y, z) => (k.pat === 'stripe' && Math.sin(z * 34) > 0.6 && z < H * 0.8 ? k.dark : z > H * 0.84 ? (k.id === 'tiger' || k.id === 'cat' ? k.belly : k.dark) : k.base), 16, 5); leg.rotateX(Math.PI / 2)
  const T = k.tail, tail = T === 'long' ? loft([[0, 0, 0.045, 0.045], [-0.25, -0.13, 0.038, 0.038], [-0.52, -0.2, 0.034, 0.034], [-0.78, -0.08, 0.034, 0.034], [-0.86, 0.02, 0.005, 0.005]], (_x, _y, z) => (Math.sin(z * 34) > 0.1 && k.pat === 'stripe' ? k.dark : k.base), 12, 6) : T === 'up' ? loft([[0, 0, 0.05, 0.05], [-0.15, 0.14, 0.045, 0.045], [-0.24, 0.36, 0.035, 0.035], [-0.22, 0.48, 0.005, 0.005]], () => k.base, 12, 5) : T === 'curl' ? new THREE.TorusGeometry(0.055, 0.016, 6, 16, 5.2).rotateY(Math.PI / 2).translate(0, 0.02, -0.04) : loft([[0, 0, 0.055, 0.05], [-0.1, 0.02, 0.05, 0.05], [-0.18, -0.02, 0.005, 0.005]], () => k.base, 10, 4)
  if (!tail.attributes.color) { const n = tail.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(k.base, i * 3); tail.setAttribute('color', new THREE.BufferAttribute(a, 3)) }
  const o = { body, neck, head, bits: h.geometry(), leg, tail }; cache.set(k.id, o); return o
}
export class Pet {
  k: Kind; root = new THREE.Group(); private legs: THREE.Mesh[] = []; private hd = new THREE.Group(); private tl: THREE.Mesh; private bd = new THREE.Group(); x = 0; y = 0; z = 0; h = 0; sp = 0; ph = Math.random() * 6; roar = 0; placed = false
  constructor(id: string, shadow: boolean) {
    const k = (this.k = [...PETS, ...WILD].find(p => p.id === id) || PETS[0]), g = parts(k), m = (q: THREE.BufferGeometry) => { const o = new THREE.Mesh(q, M); o.castShadow = shadow; return o }, H = 0.64 * k.leg, L = k.len; this.bd.position.y = H + 0.1; this.bd.add(m(g.body))
    const nh = Math.max(0.24, 0.16 * k.neck + 0.1), tilt = k.neck > 2 ? -1.25 : k.neck > 1.3 ? -0.85 : -0.42, nk = m(g.neck); nk.position.set(0, 0.09, 0.56 * L); nk.rotation.x = tilt; this.bd.add(nk); this.hd.position.set(0, 0.09 + Math.sin(-tilt) * nh * 0.95, 0.56 * L + Math.cos(tilt) * nh * 0.95 + 0.05); this.hd.scale.setScalar(k.head * 1.12); this.hd.add(m(g.head), m(g.bits)); this.bd.add(this.hd); this.tl = m(g.tail); this.tl.position.set(0, 0.07, -0.76 * L); this.bd.add(this.tl)
    for (const [x, z] of [[1, 0.5], [-1, 0.5], [1, -0.56], [-1, -0.56]]) { const l = m(g.leg); l.position.set(x * 0.125 * k.fat, H + 0.02, z * L); this.legs.push(l); this.root.add(l) } if (id === 'cow') for (const q of [-1, 1]) { const b = decal([['666', 0.5, '900 420px Georgia, serif', '#d8c8b0']], 0.34, 0.15); b.position.set(q * 0.338, 0.03, -0.42); b.rotation.y = q * Math.PI / 2; this.bd.add(b) } this.root.add(this.bd); this.root.scale.setScalar(k.size)
  }
  sync(dt: number) { const w = Math.min(1, this.sp / 1.2), run = clamp((this.sp - 3) / 4, 0, 1), am = w * (0.42 + run * 0.4); this.ph += dt * (this.sp < 0.1 ? 0 : (3.4 + this.sp * 1.35) / Math.sqrt(this.k.size)); const p = this.ph; [0, Math.PI, Math.PI * (1 - run * 0.8), Math.PI * run].forEach((o, i) => (this.legs[i].rotation.x = Math.sin(p + o) * am)); this.bd.position.y = 0.64 * this.k.leg + 0.1 + Math.abs(Math.sin(p)) * 0.03 * w; this.bd.rotation.x = Math.sin(p) * 0.05 * run; this.roar = Math.max(0, this.roar - dt); this.hd.rotation.x = this.roar > 0 ? -0.35 + Math.sin(this.roar * 40) * 0.05 : Math.sin(p * 0.5) * 0.05; this.tl.rotation.y = Math.sin(p * 0.6 + performance.now() / 700) * 0.3; this.root.position.set(this.x, this.y, this.z); this.root.rotation.y = this.h }
}
export class Pets {
  list: Pet[] = []; group = new THREE.Group(); loan: string[] = []; private t = 0
  constructor(public g: Game) {}
  get tigers() { return [...this.g.save.pets, ...this.loan].filter(p => p === 'tiger').length }
  /** Makes the animals in the world match the ones the player owns. */
  sync() { const want = [...this.g.save.pets, ...this.loan]; if (want.length === this.list.length && want.every((w, i) => this.list[i].k.id === w)) return; this.list.forEach(p => this.group.remove(p.root)); this.list = want.map(w => { const p = new Pet(w, this.g.e.hi); this.group.add(p.root); return p }) }
  buy(id: string) { const g = this.g, k = PETS.find(p => p.id === id)!; if (g.save.cash < k.price || g.save.pets.length >= petRoom(g)) return false; g.save.cash -= k.price; g.save.pets = [...g.save.pets, id]; g.snd.cash(); this.sync(); g.persist(); return true }
  release(id: string) { const g = this.g, i = g.save.pets.lastIndexOf(id); if (i < 0) return; g.save.pets = g.save.pets.filter((_, j) => j !== i); this.sync(); g.persist() }
  growl() { const g = this.g, p = this.list.find(q => q.k.id === 'tiger'); if (!p) return; p.roar = 1; g.snd.tone(115, 0.9, 'sawtooth', 0.32, 0, 58); g.snd.hiss(0.8, 520, 0.5); if (!g.car && !g.room) g.sayAt(p, p.k.say) }
  tick(dt: number) {
    const g = this.g, m = g.me, E = g.city.estate, show = !g.car && !g.room && !(E && m.x > E.x0 && m.x < E.x1 && m.z > E.z0 && m.z < E.z1); this.group.visible = show; if (!show) { this.list.forEach(p => (p.placed = false)); return } this.t += dt
    this.list.forEach((p, i) => {
      const side = i % 2 ? 1 : -1, row = 1.5 + Math.floor(i / 2) * 1.35, a = m.h, rx = -Math.cos(a), rz = Math.sin(a), off = (i % 2 ? 1 : -1) * (0.95 + 0.12 * Math.floor(i / 2)), tx = m.x - Math.sin(a) * row + rx * off, tz = m.z - Math.cos(a) * row + rz * off
      if (!p.placed || Math.hypot(p.x - m.x, p.z - m.z) > 34 || Math.abs(p.y - m.y) > 5) { p.placed = true; p.x = tx; p.z = tz; if (g.city.hash.solid(tx, m.y + 0.6, tz)) { p.x = m.x; p.z = m.z } p.y = g.city.height(p.x, p.z, m.y + 0.3); p.h = a }
      const d = Math.hypot(tx - p.x, tz - p.z), want = d < 0.45 ? 0 : clamp(d * 2.4, 1.1, 9.5); p.sp = damp(p.sp, want, 7, dt); if (want > 0) { const h = Math.atan2(tx - p.x, tz - p.z); p.h += wrap(h - p.h) * (1 - Math.exp(-9 * dt)) } else if (p.sp < 0.4) p.h += wrap(a + side * 0.15 - p.h) * (1 - Math.exp(-2 * dt))
      if (p.sp > 0.15) { p.x += Math.sin(p.h) * p.sp * dt; p.z += Math.cos(p.h) * p.sp * dt } g.city.hash.push(p, p.y, 0.34 * p.k.size + 0.1, { nx: 0, nz: 0 }); for (const q of this.list) if (q !== p) { const dx = p.x - q.x, dz = p.z - q.z, l = Math.hypot(dx, dz), r = 0.5 * (p.k.size + q.k.size); if (l < r && l > 0.01) { p.x += dx / l * (r - l) * 0.3; p.z += dz / l * (r - l) * 0.3 } } p.y = damp(p.y, g.city.height(p.x, p.z, p.y), 15, dt)
      if (Math.random() < dt * 0.02) { g.sayAt(p, p.k.say); if (p.k.id === 'tiger') this.growl() }
    })
    if (this.tigers && !g.liked) for (const h of g.hs) if ((h.st === 'walk' || h.st === 'drunk') && Math.random() < dt * 0.3 && Math.hypot(h.x - m.x, h.z - m.z) < 5.5) { h.st = 'flee'; h.t = 2; g.say(h, ['IS THAT A TIGER?!', 'Nope. NOPE.', 'That is not a dog!', 'Who sold you that?!'][Math.floor(Math.random() * 4)]) }
  }
  draw(dt: number) { if (this.group.visible) this.list.forEach(p => p.sync(dt)) }
}
