import * as THREE from 'three'
import { dressParts, hold, pull, topSpeed, type Parts } from './parts'
import { bike, bucket, carriage, drum, mulchHead, flycar, forklift, skid, skidArm, skidArms, SKID, trackLine } from './bikes'
import { LOOKS, dress } from './cars'
import { FLEET } from './fleet'
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { City, Prop } from './city'
import { Geo, clamp, damp, mat, rgb, type RGB } from './util'

export interface Spec { id: string; name: string; L: number; W: number; H: number; belt: number; nose: number; hood: number; roofF: number; roofR: number; deck: number; tail: number; wr: number; base: number; vmax: number; acc: number; grip: number; mass: number; seat?: number; bed?: boolean; wing?: boolean; kind: 'car' | 'moto' | 'heli' | 'plane' }
const S = (o: Partial<Spec> & { id: string; name: string }): Spec => ({ L: 4.5, W: 1.84, H: 1.42, belt: 0.88, nose: 0.66, hood: 0.95, roofF: 0.15, roofR: -1.05, deck: -1.75, tail: 0.84, wr: 0.33, base: 2.7, vmax: 33, acc: 8, grip: 1, mass: 1, kind: 'car', ...o })
export const SPECS: Record<string, Spec> = {
  taxi: S({ id: 'taxi', name: 'Vegas Cab', L: 4.9, W: 1.88, H: 1.48, vmax: 35 }),
  civvy: S({ id: 'civvy', name: 'Rusty Chonda Civica', L: 4.08, W: 1.7, H: 1.35, belt: 0.82, nose: 0.6, hood: 0.82, roofF: 0.18, roofR: -1.42, deck: -1.86, tail: 0.9, wr: 0.31, base: 2.57, vmax: 29, acc: 6.5, grip: 0.9, mass: 0.9 }),
  ffiddy: S({ id: 'ffiddy', name: 'Ferd F-OneShitty', L: 5.5, W: 2, H: 1.86, belt: 1.14, nose: 1.04, hood: 1.35, roofF: 0.8, roofR: -0.4, deck: -0.6, tail: 1.12, wr: 0.42, base: 3.4, vmax: 28, acc: 6.5, grip: 0.75, mass: 1.7, bed: true }),
  muscle: S({ id: 'muscle', name: 'Chetty 427', L: 4.8, W: 1.92, H: 1.32, belt: 0.86, nose: 0.72, hood: 0.7, roofF: -0.05, roofR: -1.1, deck: -1.7, tail: 0.88, wr: 0.35, vmax: 102.8, acc: 24, grip: 1.05, mass: 1.15 }),
  limo: S({ id: 'limo', name: 'Prom Limo', L: 8.6, W: 1.95, H: 1.46, hood: 2.8, roofF: 2.1, roofR: -2.9, deck: -3.6, base: 6.2, vmax: 32, acc: 6, grip: 0.8, mass: 1.9 }),
  police: S({ id: 'police', name: 'Police Cruiser', L: 4.95, W: 1.92, H: 1.48, vmax: 46, acc: 12, grip: 1.15, mass: 1.3 }),
  scooter: S({ id: 'scooter', name: 'Tip Jar Scooter', L: 1.9, W: 0.7, H: 1.1, wr: 0.27, base: 1.3, vmax: 27, acc: 9, grip: 1.3, mass: 0.25, kind: 'moto', seat: 0.78 }),
  wrex: S({ id: 'wrex', name: 'Suparoo Impractical WREX', L: 4.42, W: 1.8, H: 1.42, belt: 0.88, nose: 0.68, hood: 0.92, roofF: 0.2, roofR: -0.95, deck: -1.55, tail: 0.9, wr: 0.34, base: 2.55, vmax: 80.5, acc: 20, grip: 1.42, mass: 1.02 }),
  stain: S({ id: 'stain', name: 'Testa CypherWedge', L: 5.7, W: 2.05, H: 1.82, belt: 1.06, nose: 0.92, hood: 1.9, roofF: 0.35, roofR: 0.15, deck: -2.5, tail: 1.16, wr: 0.44, base: 3.6, vmax: 89.4, acc: 25, grip: 0.95, mass: 2 }),
  volt: S({ id: 'volt', name: 'Volt-Face', L: 4.8, W: 1.88, H: 1.4, belt: 0.84, nose: 0.6, hood: 1.15, roofF: 0.1, roofR: -1.2, deck: -2, tail: 0.86, wr: 0.36, base: 2.9, vmax: 54, acc: 20, grip: 1.15, mass: 1.35 }),
  jeape: S({ id: 'jeape', name: 'The Jeape', L: 4.1, W: 1.86, H: 1.8, belt: 1.08, nose: 1.02, hood: 0.75, roofF: 0.55, roofR: 0.5, deck: 0.42, tail: 1.05, wr: 0.43, base: 2.5, vmax: 34, acc: 9.5, grip: 1.12, mass: 1.25 }),
  low: S({ id: 'low', name: 'Lowrider', L: 5.4, W: 2, H: 1.3, belt: 0.82, nose: 0.7, hood: 1, roofF: 0.35, roofR: -0.95, deck: -1.5, tail: 0.84, wr: 0.31, base: 3.1, vmax: 34, acc: 8, grip: 0.85, mass: 1.4 }),
  van: S({ id: 'van', name: 'Minivan of Shame', L: 4.95, W: 1.94, H: 1.78, belt: 1.02, nose: 0.76, hood: 1.55, roofF: 0.75, roofR: -2.05, deck: -2.35, tail: 1.05, wr: 0.34, base: 2.95, vmax: 58, acc: 15, grip: 1, mass: 1.3 }),
  tow: S({ id: 'tow', name: 'Tow Truck', L: 6.2, W: 2.12, H: 2.1, belt: 1.24, nose: 1.1, hood: 1.75, roofF: 1.3, roofR: 0.1, deck: -0.05, tail: 0.9, wr: 0.44, base: 3.8, vmax: 34, acc: 9, grip: 0.9, mass: 2.1, bed: true }),
  hearse: S({ id: 'hearse', name: 'Hearse', L: 5.9, W: 1.92, H: 1.62, belt: 0.94, nose: 0.76, hood: 1.2, roofF: 0.5, roofR: -2.5, deck: -2.75, tail: 0.96, wr: 0.34, base: 3.5, vmax: 37, acc: 8, grip: 0.85, mass: 1.6 }),
  hondead: S({ id: 'hondead', name: 'Chonda Civica', L: 4.08, W: 1.7, H: 1.35, belt: 0.82, nose: 0.6, hood: 0.82, roofF: 0.18, roofR: -1.42, deck: -1.86, tail: 0.9, wr: 0.31, base: 2.57, vmax: 41, acc: 11, grip: 1.22, mass: 0.9 }),
  cement: S({ id: 'cement', name: 'Cement Truck', L: 7.4, W: 2.4, H: 2.5, belt: 1.45, nose: 1.3, hood: 2.7, roofF: 2.35, roofR: 1.1, deck: 0.95, tail: 0.9, wr: 0.5, base: 4.4, vmax: 25, acc: 6, grip: 0.8, mass: 3.4, bed: true }),
  cattle: S({ id: 'cattle', name: 'Cattle Truck', L: 7.2, W: 2.2, H: 2.2, belt: 1.3, nose: 1.15, hood: 2.4, roofF: 2, roofR: 0.75, deck: 0.6, tail: 0.95, wr: 0.46, base: 4.4, vmax: 28, acc: 7, grip: 0.82, mass: 2.6, bed: true }),
  heli: S({ id: 'heli', name: 'Heli-Tours Chopper', L: 6, W: 2.4, H: 2.8, vmax: 48, acc: 14, mass: 2, kind: 'heli' }),
  plane: S({ id: 'plane', name: 'Crop Duster-ish', L: 7.4, W: 1.5, H: 2.2, belt: 1.2, vmax: 58, acc: 9, mass: 2, kind: 'plane' }),
  jet: S({ id: 'jet', name: 'Not-So-Private Jet', L: 11, W: 2, H: 2.7, belt: 1.5, vmax: 88, acc: 13, mass: 4, kind: 'plane' }),
}
for (const k in FLEET) { SPECS[k] = S(FLEET[k].s); if (FLEET[k].l) LOOKS[k] = FLEET[k].l! }
export const SUPERS = ['super', 'strega', 'corsaro', 'rear', 'monarch'], ODD = ['jeape', 'low', 'van', 'volt', 'stain', 'cvsv', 'wrex', 'soobie', 'ffiddy', 'civvy', 'hondead', 'sho', 'hog', 'box'], RUSTY = ['beater', 'civvy', 'ffiddy', 'soobie'], HOTPAINT = [0xff5a00, 0xe8c500, 0xc00f1c, 0x17a35a, 0x5a1bb0, 0xf0f0f0, 0x0f7fd8, 0x18191c]
export const PAINTS = [0xb8bcc4, 0x15161a, 0xe9e9e6, 0x7a0f16, 0x12305e, 0x2f4a3a, 0x6a6f78, 0xa4602a, 0x3d2350]
interface Model { paint: THREE.BufferGeometry; trim: THREE.BufferGeometry; glass: THREE.BufferGeometry; glow: THREE.BufferGeometry; wheels: [number, number][] }
const cache = new Map<string, Model>()
const DK: RGB = [0.025, 0.025, 0.03], CH: RGB = [0.6, 0.6, 0.63]

/** Rounded body volume: extrudes a side profile, then shapes it in plan and tumblehome. */
function hull(profile: THREE.Shape, W: number, bevel: number, L: number, belt: number, H: number, tumble: number) {
  const g = new THREE.ExtrudeGeometry(profile, { depth: W - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.55, bevelSegments: 3, curveSegments: 9 })
  g.translate(0, 0, -(W - bevel * 2) / 2); g.rotateY(-Math.PI / 2)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i), q = Math.abs(z) / (L / 2); let k = 1 - 0.13 * Math.pow(clamp(q, 0, 1), 5); if (y > belt) k *= 1 - tumble * clamp((y - belt) / (H - belt), 0, 1); else k *= 0.965 + 0.035 * Math.sin(clamp(y / belt, 0, 1) * Math.PI); p.setX(i, p.getX(i) * k) }
  return toCreasedNormals(g, 0.75)
}
function model(s: Spec): Model {
  const c = cache.get(s.id); if (c) return c
  const paint = new Geo(), trim = new Geo(), glass = new Geo(), glow = new Geo(), w: RGB = [1, 1, 1], hl = s.L / 2, hw = s.W / 2, zf = s.base / 2 + 0.05, zr = -s.base / 2 + 0.05, bot = 0.24
  if (s.kind === 'car' && s.id !== 'fly' && s.id !== 'lift' && s.id !== 'skid') {
    const a = s.wr + 0.07, y0 = bot, dx = Math.sqrt(Math.max(0, a * a - (s.wr - y0) ** 2)), an = Math.asin((s.wr - y0) / a), sh = new THREE.Shape()
    sh.moveTo(-hl + 0.1, y0); sh.lineTo(zr - dx, y0); sh.absarc(zr, s.wr, a, Math.PI + an, -an, true); sh.lineTo(zf - dx, y0); sh.absarc(zf, s.wr, a, Math.PI + an, -an, true); sh.lineTo(hl - 0.12, y0)
    const sq = LOOKS[s.id]?.sq || 0, bx = (a: number, c: number) => a + (c - a) * sq; sh.quadraticCurveTo(hl + 0.03, y0 + 0.12, hl - 0.02, s.nose * bx(0.78, 0.94)); sh.quadraticCurveTo(hl - bx(0.08, 0.03), s.nose * bx(1, 1.02), hl - bx(0.38, 0.12), s.nose + bx(0.05, 0.02)); if (s.id === 'stain') sh.lineTo(s.hood, s.belt); else sh.quadraticCurveTo((hl + s.hood) / 2, s.belt * bx(0.98, 0.985) + (s.nose - s.belt) * sq * 0.35, s.hood, s.belt)
    if (s.bed) { sh.lineTo(s.deck, s.belt); sh.lineTo(s.deck - 0.02, s.belt - 0.42); sh.lineTo(-hl + 0.12, s.belt - 0.42); sh.lineTo(-hl + 0.1, s.tail); sh.lineTo(-hl, s.tail) } else { sh.lineTo(s.deck, s.belt + 0.02); sh.quadraticCurveTo((s.deck - hl) / 2, s.belt + 0.05, -hl + 0.08, s.tail) }
    sh.quadraticCurveTo(-hl - 0.05, s.tail * 0.7, -hl + 0.1, y0)
    paint.add(hull(sh, s.W, 0.13, s.L, s.belt, s.H, 0), null, w)
    if (s.bed) for (const q of [-1, 1]) paint.add(new THREE.BoxGeometry(0.1, 0.42, hl + s.deck - 0.1), mat(q * (hw - 0.09), s.belt - 0.2, (s.deck - hl) / 2), w)
    const cab = (i: number, y1: number) => { const k = new THREE.Shape(); k.moveTo(s.hood - 0.03 - i, s.belt - 0.06); k.quadraticCurveTo((s.hood + s.roofF) / 2 + 0.03 * (1 - sq), (s.belt + s.H) / 2 + 0.05 * (1 - sq), s.roofF, y1); k.quadraticCurveTo((s.roofF + s.roofR) / 2, y1 + 0.05 * (1 - sq), s.roofR, y1 - 0.02 * (1 - sq)); k.quadraticCurveTo((s.roofR + s.deck) / 2 - 0.05 * (1 - sq), (s.belt + s.H) / 2 + 0.02 * (1 - sq), s.deck + 0.04 + i, s.belt - 0.06); k.closePath(); return k }
    if (s.id !== 'testo') glass.add(hull(cab(0, s.H - 0.045), s.W - 0.14, 0.07, s.L, s.belt, s.H, 0.24), null, [0.02, 0.025, 0.03])
    // roof panel and pillars
    const rw = (s.W - 0.1) * 0.77; if (s.id !== 'testo') paint.add(new THREE.BoxGeometry(rw, 0.05, s.roofF - s.roofR + 0.06), mat(0, s.H - 0.01, (s.roofF + s.roofR) / 2), w)
    const pil = (z0: number, z1: number, t: number) => { if (s.id === 'testo') return; for (const q of [-1, 1]) { const g = new THREE.BufferGeometry(), x0 = q * (hw - 0.075), x1 = q * rw / 2, y1 = s.H, y0 = s.belt - 0.02, v = [x0, y0, z0 + t, x0, y0, z0 - t, x1, y1, z1 - t, x0, y0, z0 + t, x1, y1, z1 - t, x1, y1, z1 + t]; if (q < 0) for (let i = 0; i < 18; i += 9) for (let k = 0; k < 3; k++) { const m = v[i + 3 + k]; v[i + 3 + k] = v[i + 6 + k]; v[i + 6 + k] = m } g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); paint.add(g, null, w) } }
    pil(s.hood - 0.05, s.roofF, 0.05); pil(s.deck + 0.06, s.roofR, 0.1); if (s.roofF - s.roofR > 0.9) { const m = (s.roofF + s.roofR) / 2 - 0.05; pil(m, m, 0.05) } if (s.id === 'limo') for (const z of [1, -1.4]) pil(z, z, 0.06); if (['van', 'hearse', 'suv', 'porch', 'soobie'].includes(s.id)) pil(-1.35, -1.35, 0.06)
    const box = (g: Geo, W: number, H: number, D: number, x: number, y: number, z: number, col: RGB, ry = 0) => g.add(new THREE.BoxGeometry(W, H, D), mat(x, y, z, ry), col)
    box(trim, s.W * 0.86, 0.16, s.L - 0.5, 0, bot, 0, DK); const plain = !dress(s, { paint, trim, glass, glow }, zf, zr); if (plain) box(trim, s.W * 0.5, 0.16, 0.08, 0, s.nose * 0.66, hl - 0.015, DK); box(trim, s.W * 0.8, 0.1, 0.1, 0, bot + 0.06, hl - 0.06, DK); box(trim, s.W * 0.78, 0.14, 0.08, 0, bot + 0.1, -hl + 0.05, DK); box(trim, 0.5, 0.13, 0.03, 0, s.tail * 0.62, -hl - 0.015, [0.7, 0.7, 0.66])
    for (const q of [-1, 1]) {
      if (plain) box(glow, 0.4, 0.1, 0.2, q * (hw - 0.36), s.nose * 0.88, hl - 0.12, [3.2, 3.1, 2.7], q * 0.2); if (plain) { box(glow, 0.44, 0.09, 0.16, q * (hw - 0.38), s.tail * 0.84, -hl + 0.02, [2.8, 0.05, 0.04], -q * 0.1); box(trim, s.W * 0.4, 0.12, 0.1, 0, s.tail * 0.84, -hl - 0.01, DK) }
      box(paint, 0.17, 0.11, 0.12, q * (hw + 0.05), s.belt + 0.09, s.hood - 0.28, w); box(trim, 0.012, 0.022, 0.2, q * (hw - 0.005), s.belt - 0.17, -0.25, CH); box(trim, 0.012, 0.5, 0.012, q * (hw - 0.012), s.belt - 0.33, 0.55 * (s.L / 4.5), DK); box(trim, 0.012, 0.5, 0.012, q * (hw - 0.012), s.belt - 0.33, -0.5, DK); trim.add(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 8).rotateX(Math.PI / 2), mat(q * hw * 0.55, bot + 0.02, -hl + 0.02), CH)
    }
    if (s.wing) { box(paint, s.W * 0.92, 0.04, 0.32, 0, s.tail + 0.28, -hl + 0.22, w); for (const q of [-1, 1]) box(trim, 0.04, 0.3, 0.14, q * 0.55, s.tail + 0.13, -hl + 0.26, DK) }
    if (s.id === 'taxi') { box(trim, 0.72, 0.26, 0.28, 0, s.H + 0.16, -0.4, DK); box(glow, 0.66, 0.18, 0.3, 0, s.H + 0.17, -0.4, [1.9, 1.4, 0.4]); for (const q of [-1, 1]) for (let i = 0; i < 12; i++) box(trim, 0.012, 0.07, 0.13, q * (hw - 0.002), s.belt - 0.26 + (i % 2) * 0.07, 1.1 - i * 0.2, DK) }
    if (s.id === 'police') { for (const q of [-1, 1]) box(trim, 0.012, 0.42, 1.7, q * (hw - 0.004), 0.58, -0.1, [0.85, 0.85, 0.86]); box(trim, 1.2, 0.06, 0.3, 0, s.H + 0.05, -0.35, DK); box(trim, 1, 0.3, 0.06, 0, 0.55, hl + 0.06, DK) }
  } else if (s.id === 'skid') { skid(s, paint, trim, glass, glow)
  } else if (s.id === 'lift') { forklift(s, paint, trim, glass, glow)
  } else if (s.id === 'fly') { flycar(s, paint, trim, glass, glow)
  } else if (s.id === 'hog' || s.id === 'gix') { bike(s, paint, trim, glass, glow)
  } else if (s.kind === 'moto') {
    const A = (g: Geo, q: THREE.BufferGeometry, m: THREE.Matrix4, c: RGB) => g.add(q, m, c)
    A(paint, new THREE.CapsuleGeometry(0.17, 0.5, 5, 10), mat(0, 0.6, -0.35, 0, 1, 1, 1, 1.57), w); A(paint, new THREE.BoxGeometry(0.42, 0.62, 0.07), mat(0, 0.62, 0.48, 0, 1, 1, 1, -0.22), w); A(paint, new THREE.BoxGeometry(0.32, 0.07, 0.6), mat(0, 0.32, 0.12), w); A(trim, new THREE.CapsuleGeometry(0.14, 0.42, 4, 8), mat(0, 0.77, -0.3, 0, 1, 1, 1, 1.57), DK); A(trim, new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), mat(0, 0.68, 0.56, 0, 1, 1, 1, -0.3), CH); A(trim, new THREE.CylinderGeometry(0.022, 0.022, 0.66, 6), mat(0, 1.06, 0.42, 0, 1, 1, 1, 0, 1.57), DK); A(paint, new THREE.BoxGeometry(0.42, 0.4, 0.42), mat(0, 1.02, -0.78), [1, 0.35, 0.2]); A(glow, new THREE.SphereGeometry(0.08, 10, 8), mat(0, 0.93, 0.56), [3.2, 3.1, 2.7]); A(glow, new THREE.BoxGeometry(0.2, 0.06, 0.05), mat(0, 0.68, -0.9), [2.6, 0.06, 0.05])
  } else if (s.kind === 'plane') {
    const A = (g: Geo, q: THREE.BufferGeometry, m: THREE.Matrix4, c: RGB) => g.add(q, m, c), J = s.id === 'jet', R = s.W / 2, cy = J ? 1.55 : 1.25, L = s.L
    A(paint, new THREE.SphereGeometry(1, 24, 16), mat(0, cy, 0.3, 0, R, R, L * 0.5), w); A(paint, new THREE.CylinderGeometry(R * 0.62, R * 0.14, L * 0.42, 14), mat(0, cy + 0.12, -L * 0.33, 0, 1, 1, 1, -Math.PI / 2 - 0.05), w); A(glass, new THREE.SphereGeometry(1, 20, 12), mat(0, cy + R * 0.5, L * (J ? 0.29 : 0.1), 0, R * 0.72, R * 0.72, L * (J ? 0.1 : 0.15)), [0.02, 0.03, 0.04])
    if (J) { for (const q of [-1, 1]) { A(paint, new THREE.BoxGeometry(4.6, 0.1, 1.5), mat(q * 2.9, cy - 0.45, -0.5, q * 0.42), w); A(paint, new THREE.CylinderGeometry(0.42, 0.36, 2, 16), mat(q * 1.25, cy + 0.35, -2.9, 0, 1, 1, 1, Math.PI / 2), w); A(trim, new THREE.CylinderGeometry(0.34, 0.34, 0.06, 16), mat(q * 1.25, cy + 0.35, -1.9, 0, 1, 1, 1, Math.PI / 2), DK); for (let i = 0; i < 6; i++) A(glow, new THREE.BoxGeometry(0.03, 0.2, 0.26), mat(q * (R - 0.02), cy + 0.22, 1.6 - i * 0.62), [1.5, 1.2, 0.7]) } A(paint, new THREE.BoxGeometry(0.12, 1.9, 1.3), mat(0, cy + 1.35, -L * 0.47, 0, 1, 1, 1, -0.4), w); A(paint, new THREE.BoxGeometry(3.4, 0.08, 0.8), mat(0, cy + 2.15, -L * 0.52), w) }
    else { for (const y of [cy - 0.42, cy + 1.05]) A(paint, new THREE.BoxGeometry(9.2, 0.09, 1.25), mat(0, y, 0.75), w); for (const q of [-1, 1]) for (const z of [0.35, 1.15]) A(trim, new THREE.CylinderGeometry(0.03, 0.03, 1.5, 6), mat(q * 3.2, cy + 0.3, z), CH); for (const q of [-1, 1]) A(trim, new THREE.CylinderGeometry(0.025, 0.025, 0.8, 6), mat(q * 0.5, cy + 0.75, 0.75), CH); A(paint, new THREE.BoxGeometry(0.08, 1.15, 0.8), mat(0, cy + 0.75, -L * 0.48, 0, 1, 1, 1, -0.3), w); A(paint, new THREE.BoxGeometry(2.8, 0.06, 0.7), mat(0, cy + 0.25, -L * 0.47), w); A(trim, new THREE.CylinderGeometry(0.1, 0.24, 0.3, 14), mat(0, cy, L * 0.54, 0, 1, 1, 1, Math.PI / 2), DK) }
    for (const [x, z] of J ? [[1.1, -0.7], [-1.1, -0.7], [0, 3.2]] : [[0.8, 1.2], [-0.8, 1.2], [0, -L * 0.44]]) { A(trim, new THREE.CylinderGeometry(0.05, 0.05, cy - 0.5, 6), mat(x, cy / 2 + 0.05, z), CH); A(trim, new THREE.CylinderGeometry(0.24, 0.24, 0.16, 14), mat(x, 0.24, z, 0, 1, 1, 1, 0, Math.PI / 2), DK) }
    const wx = J ? 5.1 : 4.55; for (const q of [-1, 1]) A(glow, new THREE.SphereGeometry(0.09, 8, 6), mat(q * wx, cy - (J ? 0.45 : 0.4), J ? -1.4 : 0.75), q < 0 ? [0.2, 4, 0.6] : [4, 0.2, 0.2]); A(glow, new THREE.SphereGeometry(0.1, 8, 6), mat(0, cy - R * 0.75, L * 0.4), [4, 4, 3.6])
  } else {
    const A = (g: Geo, q: THREE.BufferGeometry, m: THREE.Matrix4, c: RGB) => g.add(q, m, c)
    A(paint, new THREE.SphereGeometry(1, 24, 16), mat(0, 1.5, 0.2, 0, 1.02, 0.98, 1.75), w); A(glass, new THREE.SphereGeometry(1, 24, 14, 0, 6.3, 0, 1.75), mat(0, 1.62, 0.78, 0, 1.05, 1.0, 1.28), [0.02, 0.03, 0.04]); A(paint, new THREE.CylinderGeometry(0.34, 0.13, 3.6, 12), mat(0, 1.8, -3, 0, 1, 1, 1, -Math.PI / 2 - 0.05), w); A(paint, new THREE.BoxGeometry(0.08, 1.2, 0.6), mat(0, 2.2, -4.75, 0, 1, 1, 1, -0.35), w); A(paint, new THREE.BoxGeometry(1.5, 0.05, 0.36), mat(0, 1.95, -4.4), w); A(trim, new THREE.CylinderGeometry(0.1, 0.18, 0.6, 8), mat(0, 2.65, 0), DK); A(paint, new THREE.BoxGeometry(0.7, 0.42, 1.4), mat(0, 2.42, -0.3), w)
    for (const q of [-1, 1]) { A(trim, new THREE.CapsuleGeometry(0.055, 3, 4, 8), mat(q * 1.05, 0.08, 0.2, 0, 1, 1, 1, 1.57), DK); for (const z of [-0.6, 0.9]) A(trim, new THREE.CylinderGeometry(0.035, 0.035, 0.85, 6), mat(q * 0.88, 0.42, z, 0, 1, 1, 1, 0, q * 0.4), DK) }
    A(glow, new THREE.SphereGeometry(0.1, 8, 6), mat(0, 0.75, 1.55), [4, 4, 3.6]); A(glow, new THREE.SphereGeometry(0.07, 8, 6), mat(0, 2.85, -4.9), [4, 0.2, 0.2])
  }
  const m: Model = { paint: paint.geometry(), trim: trim.geometry(), glass: glass.geometry(), glow: glow.geometry(), wheels: s.kind === 'heli' || s.kind === 'plane' || s.id === 'skid' ? [] : s.kind === 'moto' ? [[0, s.id === 'scooter' ? 0.62 : s.base / 2], [0, s.id === 'scooter' ? -0.62 : -s.base / 2]] : [[hw - 0.13, zf], [-hw + 0.13, zf], [hw - 0.13, zr], [-hw + 0.13, zr]] }
  cache.set(s.id, m); return m
}
const trimMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.5 }), glassMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.05, metalness: 0.75, envMapIntensity: 1.5 }), glowMat = new THREE.MeshBasicMaterial({ vertexColors: true }), offMat = new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.3 })
const paints = new Map<number, THREE.MeshStandardMaterial>()
const paintMat = (c: number) => { let m = paints.get(c); if (!m) paints.set(c, (m = new THREE.MeshStandardMaterial({ color: c, vertexColors: true, metalness: 0.5, roughness: 0.24, envMapIntensity: 1.35 }))); return m }
const goldMat = new THREE.MeshStandardMaterial({ color: 0xffb81c, vertexColors: true, metalness: 1, roughness: 0.16, envMapIntensity: 2.2, emissive: 0x5a3200, emissiveIntensity: 0.55 })
/** Faded paint eaten by procedural rust, thickest near the sills. */
const rusty = new Map<number, THREE.MeshStandardMaterial>()
const rustMat = (c: number) => { let m = rusty.get(c); if (m) return m; m = new THREE.MeshStandardMaterial({ color: c, vertexColors: true, metalness: 0.15, roughness: 0.75 }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vO;float rh(vec3 p){return fract(sin(dot(p,vec3(17.1,71.7,43.3)))*4375.5);}
float rn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace('#include <color_fragment>', `#include <color_fragment>
float r0=rn(vO*3.1)*.6+rn(vO*8.)*.28+rn(vO*21.)*.16;float ru=smoothstep(.52,.64,r0+.2*(1.-smoothstep(.2,.75,vO.y)));vec3 rc=mix(vec3(.2,.06,.02),vec3(.5,.19,.05),rn(vO*30.));diffuseColor.rgb=mix(diffuseColor.rgb*(.72+.35*rn(vO*12.)),rc,ru);`) }; rusty.set(c, m); return m }
let forkGeo: THREE.BufferGeometry | null = null
/** What the skid steer can wear on the front. */
export type Tool = 'bucket' | 'mulcher'
let gearGeo: [THREE.BufferGeometry, THREE.BufferGeometry, THREE.BufferGeometry] | null = null
export function gear(k: Tool) { if (!gearGeo) gearGeo = [bucket, mulchHead, drum].map((f, i) => { const g = new Geo(); (f as (g: Geo, c: [number, number, number]) => void)(g, i ? [0.5, 0.03, 0.025] : [0.06, 0.06, 0.065]); return g.geometry() }) as [THREE.BufferGeometry, THREE.BufferGeometry, THREE.BufferGeometry]; const m = new THREE.Mesh(gearGeo![k === 'bucket' ? 0 : 1], trimMat); m.castShadow = true; if (k === 'mulcher') { const d = new THREE.Mesh(gearGeo![2], trimMat); d.position.set(0, -0.04, 0.42); d.castShadow = true; m.add(d) } return m }
/** Lettering: words on a small plane, drawn once and shared. */
const decals = new Map<string, THREE.Material>()
export function decal(lines: [string, number, string, string][], w: number, h: number) {
  const key = JSON.stringify(lines) + w; let m = decals.get(key)
  if (!m) { const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w); const g = c.getContext('2d')!; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [t, y, f, k] of lines) { g.font = f; g.fillStyle = k; g.fillText(t, 512, c.height * y, 1000) } const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; decals.set(key, (m = new THREE.MeshStandardMaterial({ map: x, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }))) }
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), m)
}
/** What is written on the back: text, width, height, how high, font, colour. */
const TAGS: Record<string, [string, number, number, number, string, string][]> = { sho: [['4SHO', 0.42, 0.14, 0.57, 'italic 900 330px Arial', '#eeeeee']], van: [['TWO IN THE FRONT, FIVE IN THE BACK', 1.3, 0.12, 0.52, '900 50px Arial', '#1a1a1a']], stain: [['STAINLESS MISTAKE', 1.5, 0.2, 0.78, '900 90px Arial', '#111111']] }
/** The one truck every casino waves through. */
export function aplus(v: Vehicle) { v.glass = true; for (const q of [-1, 1]) { const m = decal([['A+ GLASS', 0.36, '900 210px Arial', '#1746c9'], ['All others look like ass', 0.72, 'italic 700 76px Arial', '#222222']], 3.8, 1.9); m.position.set(q * 1.185, 2.05, -1.42); m.rotation.y = q * Math.PI / 2; v.body.add(m) } const b = decal([['A+ GLASS', 0.34, '900 200px Arial', '#1746c9'], ['All others look like ass', 0.72, 'italic 700 78px Arial', '#222222']], 1.8, 0.8); b.position.set(0, 2.1, -3.51); b.rotation.y = Math.PI; v.body.add(b) }
let rotorGeo: THREE.BufferGeometry | null = null
export interface Tune { sp?: number; ar?: number; box?: boolean; p?: Parts }
export type Mode = 'npc' | 'player' | 'traffic' | 'parked' | 'chase' | 'cop' | 'idle'
let uid = 0
const NOTUNE: Tune = {}, NOPARTS: Parts = {}
export class Vehicle {
  id = uid++; s: Spec; root = new THREE.Group(); body = new THREE.Group(); x = 0; z = 0; y = 0; h = 0; vx = 0; vz = 0; vy = 0; mode: Mode = 'idle'
  hp = 100; steer = 0; roll = 0; pitch = 0; spin = 0; lat = 0; slip = 0; f = 0; wheelRot = 0; siren = false; kick = 0; dead = false; keep = false
  // traffic path state
  i = 0; j = 0; dx = 0; dz = 1; turn: null | { p: number[]; t: number; len: number; dx: number; dz: number } = null; lane = 0; want = 11; reckless = false; wait = 0; driver = true; honked = 0
  stuck = 0; rev = 0; life = 0; officer = false; scared = false; own: unknown = null; ai: ((dt: number) => void) | null = null; bars: THREE.Mesh[] = []; rotor?: THREE.Mesh; tailRotor?: THREE.Mesh; glow: THREE.Mesh; prop?: THREE.Mesh; rpm = 0; mission = 0; rim = 0xffffff; towed: Vehicle | null = null; tow: Vehicle | null = null; yard = false; trunk: { who: string; cold: boolean }[] = []; private pt!: THREE.Mesh
  recolor(c: number) { this.color = c; if (this.s.id !== 'oro' && this.s.id !== 'fly') { this.pt.material = paintMat(c); if (this.s.id === 'skid') (this.fork as THREE.Mesh).material = this.pt.material } }
  constructor(type: string, public color: number) {
    if (type === 'wrex' || type === 'porch') this.rim = 0xffb01c; if (type === 'kessler' || type === 'jackal' || type === 'oro') this.rim = 0x444448;
    this.s = SPECS[type]; const m = model(this.s), add = (g: THREE.BufferGeometry, t: THREE.Material, sh = true) => { const q = new THREE.Mesh(g, t); q.castShadow = sh; q.receiveShadow = false; this.body.add(q); return q }
    this.pt = add(m.paint, type === 'oro' ? goldMat : RUSTY.includes(type) ? rustMat(color) : paintMat(type === 'fly' ? 0xffffff : color)); add(m.trim, trimMat, false); add(m.glass, glassMat); this.glow = add(m.glow, glowMat, false); this.root.add(this.body)
    if (type === 'skid') this.arms()
    if (type === 'lift') { if (!forkGeo) { const g = new Geo(); carriage(g); forkGeo = g.geometry() } this.fork = new THREE.Mesh(forkGeo, trimMat); this.fork.castShadow = true; this.body.add(this.fork) }
    for (const [t, w, h, y, f, k] of TAGS[type] || []) { const m = decal([[t, 0.5, f, k]], w, h); m.position.set(type === 'sho' ? 0.55 : 0, y, -this.s.L / 2 - (type === 'sho' ? 0.07 : 0.085)); m.rotation.y = Math.PI; this.body.add(m) }
    if (type === 'police') for (const q of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.12, 0.24), new THREE.MeshBasicMaterial({ color: q < 0 ? new THREE.Color(5, 0.2, 0.2) : new THREE.Color(0.25, 0.6, 6) })); b.position.set(q * 0.3, this.s.H + 0.13, -0.35); this.body.add(b); this.bars.push(b) }
    if (type === 'plane') { const p = new Geo(); for (const q of [0, 1]) p.add(new THREE.BoxGeometry(0.16, 2.1, 0.05), mat(0, 0, 0, 0, 1, 1, 1, 0, q * Math.PI / 2), [0.08, 0.07, 0.06]); this.prop = new THREE.Mesh(p.geometry(), trimMat); this.prop.position.set(0, 1.25, this.s.L * 0.565); this.body.add(this.prop) }
    if (type === 'heli') { if (!rotorGeo) { const g = new Geo(); for (let i = 0; i < 4; i++) g.add(new THREE.BoxGeometry(0.22, 0.03, 4.4), mat(0, 0, 0, i * Math.PI / 2).multiply(mat(0, 0, 2.2)), [0.06, 0.06, 0.07]); rotorGeo = g.geometry() } this.rotor = new THREE.Mesh(rotorGeo, trimMat); this.rotor.position.y = 2.95; this.tailRotor = new THREE.Mesh(rotorGeo, trimMat); this.tailRotor.scale.setScalar(0.19); this.tailRotor.rotation.z = Math.PI / 2; this.tailRotor.position.set(0.18, 2.2, -4.75); this.body.add(this.rotor, this.tailRotor) }
  }
  get speed() { return Math.hypot(this.vx, this.vz) }
  /** Anything that flies. */
  get heli() { return this.s.kind === 'heli' || this.s.kind === 'plane' }
  get plane() { return this.s.kind === 'plane' }
  /** A car that is not yours yet can still have parts on it. */
  loose: Tune | null = null; nos = false; gas = 1; private bits: THREE.Group | null = null
  get tune(): Tune { return (this.own as Tune) || this.loose || NOTUNE }
  get p(): Parts { const t = this.tune; if (t.sp) { t.p = { ...t.p, eng: Math.max(t.sp, t.p?.eng || 0) }; t.sp = 0 } return t.p || NOPARTS }
  /** Bolts on whatever can be seen from outside. */
  fit() { if (this.bits) { this.body.remove(this.bits); this.bits.traverse(o => (o as THREE.Mesh).geometry?.dispose()) } this.bits = dressParts(this.s, this.p, this.pt.material as THREE.Material); this.body.add(this.bits); this.gas = 1 }
  /** A Jackal nobody has looked after. Yours gets better once it has been through your garage. */
  get sick() { return this.s.id === 'jackal' && !(this.own as { ok?: boolean } | null)?.ok }
  get vmax() { return this.s.kind === 'car' || this.s.kind === 'moto' ? topSpeed(this.s, this.p) * (this.sick ? 0.5 : 1) : this.s.vmax }
  /** Cars that belong to somebody you would rather not upset. */
  lock: '' | 'adam' | 'joel' = ''; glass = false
  /** Forklifts: the moving part, how high it is, and what is on it. */
  fork: THREE.Object3D | null = null; private scoop: THREE.Object3D | null = null; private head: THREE.Object3D | null = null; drum: THREE.Mesh | null = null; tool: Tool | null = 'bucket'; private belts: THREE.Texture[] = []; private roll2 = [0, 0]; private hh = 0
  /** Forklifts and the skid steer: anything with a RAISE button. */
  get loader() { return this.s.id === 'lift' || this.s.id === 'skid' } up = 0; full = false; load: { q?: Vehicle; p?: Prop; x: number; z: number; dh: number; h0: number; keep: boolean } | null = null
  /** Seconds of abuse an engine has soaked up, and what is left in the battery (0 to 1). */
  strain = 0; charge = 1
  lights(on: boolean) { this.glow.material = on ? glowMat : offMat }
  place(x: number, z: number, h: number, y = 0) { this.x = x; this.z = z; this.h = h; this.y = y; this.sync(0) }
  /** Arcade tyre model. thr -1..1, st -1..1 (positive = left). */
  drive(dt: number, thr: number, st: number, hand: boolean, wet: number, city: City) {
    const s = this.s, dmg = this.hp < 35 ? 0.65 : 1, sy = Math.sin(this.h), cy = Math.cos(this.h); let f = this.vx * sy + this.vz * cy
    this.steer = damp(this.steer, st, 9, dt); const sp = Math.abs(f), p = this.p, vm = this.vmax * dmg, acc = pull(s, p, sp) * (this.nos ? 1.9 : 1)
    if (thr > 0) f += (f < -0.5 ? 20 : acc * dmg * Math.max(0, 1 - Math.pow(sp / (vm * 1.04), 2)) * (sp < 8 ? 1.25 : 1)) * thr * dt, f = Math.min(f, Math.max(vm, sp - 6 * dt))
    else if (thr < 0) f += (f > 0.5 ? 22 * (1 + 0.2 * (p.brake || 0)) * (1 - wet * 0.3) : s.acc * 0.7 * Math.max(0, 1 - sp / 9)) * thr * dt
    else f -= Math.sign(f) * Math.min(sp, (1.4 + sp * 0.06) * dt)
    if (hand) f -= Math.sign(f) * Math.min(sp, 7 * dt)
    const tr = 2.5 / (1 + sp * 0.052) * (s.kind === 'moto' ? 1.15 : s.id === 'limo' ? 0.6 : 1), yaw = (s.id === 'skid' ? this.steer * 1.5 * (f < -0.3 ? -1 : 1) : this.steer * Math.min(sp / 5, 1) * tr * Math.sign(f || 1) * (hand ? 1.35 : 1)) + this.spin
    this.spin *= Math.exp(-3.5 * dt); let r = -this.vx * cy + this.vz * sy
    this.h += yaw * dt; const ns = Math.sin(this.h), nc = Math.cos(this.h), wx = sy * f - cy * r, wz = cy * f + sy * r; f = wx * ns + wz * nc; r = -wx * nc + wz * ns
    const g = (hand ? 1.7 : 8.5) * hold(s, p, sp) * (1 - wet * (0.45 - 0.09 * (p.tire || 0))); const keep = Math.exp(-g * dt); if (!hand) f += Math.sign(f) * Math.abs(r) * (1 - keep) * 0.35; r *= keep
    this.vx = ns * f - nc * r; this.vz = nc * f + ns * r; this.f = f; this.slip = Math.abs(r); this.lat = yaw * f; this.rpm = clamp((sp % (vm / 4.2)) / (vm / 4.2) * 0.6 + sp / vm * 0.4 + (thr ? 0.08 : 0), 0, 1)
    this.roll = damp(this.roll, clamp(this.lat * (s.kind === 'moto' ? -0.045 : 0.0065), -0.6, 0.6), 7, dt); this.pitch = damp(this.pitch, clamp(-thr * 0.022 * (sp < vm * 0.8 ? 1 : 0.3), -0.04, 0.04), 6, dt); this.move(dt, city)
  }
  fly(dt: number, fw: number, yaw: number, up: number, city: City) {
    const g = city.height(this.x, this.z, this.y), air = this.y > g + 0.15; this.steer = damp(this.steer, yaw, 4, dt); if (air) this.h += this.steer * 1.5 * dt
    const v = air ? fw * this.s.vmax * (fw < 0 ? 0.4 : 1) : 0, k = 1 - Math.exp(-(air ? (Math.abs(fw) < 0.05 ? 1.5 : 0.95) : 5) * dt); this.vx += (Math.sin(this.h) * v - this.vx) * k; this.vz += (Math.cos(this.h) * v - this.vz) * k; this.vy = damp(this.vy, this.hp > 0 ? up * 13 : -16, 2.2, dt); if (this.y > 215 && this.vy > 0) this.vy = 0
    const im = this.vy; this.y += this.vy * dt; if (this.y <= g) { this.y = g; this.vy = Math.max(0, this.vy); if (im < -9) this.kick = Math.max(this.kick, -im) }
    this.f = this.vx * Math.sin(this.h) + this.vz * Math.cos(this.h); this.pitch = damp(this.pitch, this.f * 0.0085, 3, dt); this.roll = damp(this.roll, -this.steer * 0.28 * Math.min(1, this.speed / 15), 3, dt); this.lat = this.steer * this.f * 0.4; this.rpm = 0.5; this.slip = 0; this.x += this.vx * dt; this.z += this.vz * dt; city.clampPos(this)
  }
  /** Fixed-wing flying, kept forgiving: it holds its height unless you ask it not to. */
  pilot(dt: number, thr: number, turn: number, climb: number, city: City) {
    const s = this.s, g = city.height(this.x, this.z, this.y), air = this.y > g + 0.25; this.steer = damp(this.steer, turn, 3.2, dt); let v = this.f
    if (!air) { v += thr > 0 ? s.acc * dt : thr < 0 ? (v > 0 ? -15 : -3) * dt : -Math.sign(v) * Math.min(Math.abs(v), 2.2 * dt); v = clamp(v, -4, s.vmax); this.h += this.steer * clamp(v / 7, -1, 1) * (v > 22 ? 0.35 : 0.95) * dt; this.vy = v > 23 && (climb > 0.15 || v > 36) ? 5 : 0; if (this.hp <= 0) v *= Math.exp(-3 * dt) }
    else { const want = this.hp <= 0 ? 12 : thr > 0 ? s.vmax : thr < 0 ? 24 : s.vmax * 0.6; v = damp(v, want, 0.55, dt); this.h += this.steer * (s.id === 'jet' ? 0.62 : 0.85) * dt; this.vy = damp(this.vy, this.hp <= 0 ? -22 : v < 19 ? -9 : climb * (10 + v * 0.13), 1.9, dt); if (this.y > 380 && this.vy > 0) this.vy = 0 }
    const im = this.vy; this.y += this.vy * dt; if (this.y <= g) { this.y = g; if (air && im < -8.5) { this.kick = Math.max(this.kick, -im); this.hp -= (-im - 7.5) * 6 } this.vy = Math.max(0, this.vy) }
    this.f = v; this.vx = Math.sin(this.h) * v; this.vz = Math.cos(this.h) * v; this.x += this.vx * dt; this.z += this.vz * dt; this.pitch = damp(this.pitch, air ? -Math.atan2(this.vy, Math.max(12, v)) : 0, 4, dt); this.roll = damp(this.roll, air ? -this.steer * 0.62 : 0, 3, dt); this.lat = this.steer * v * 0.25; this.slip = 0; this.rpm = clamp(v / s.vmax, 0, 1) * 0.8 + 0.2; city.clampPos(this)
  }
  coast(dt: number, city: City) { if (this.plane) { this.pilot(dt, this.y > city.height(this.x, this.z, this.y) + 1 ? 0 : -1, 0, -0.5, city); if (this.y < 1 && Math.abs(this.f) < 0.5) this.f = 0; return } if (this.heli) { this.fly(dt, 0, 0, -0.55, city); return } if (this.speed < 0.1 && Math.abs(this.spin) < 0.05) { this.vx = this.vz = this.spin = this.f = 0; this.roll *= 0.9; this.pitch *= 0.9; return } this.drive(dt, 0, 0, true, 0, city) }
  private move(dt: number, city: City) { this.x += this.vx * dt; this.z += this.vz * dt; const px = this.x, pz = this.z; city.clampPos(this); if (px !== this.x) this.vx = 0; if (pz !== this.z) this.vz = 0; this.y = damp(this.y, Math.max(city.ground(this.x, this.z), -0.35), 14, dt) }
  /** Static collisions; returns impact speed. */
  hitStatic(city: City) {
    const s = this.s, r = this.heli ? 1.5 : s.W / 2 * 0.96, o = this.heli ? 0 : s.L / 2 - r, n = { nx: 0, nz: 0 }, sy = Math.sin(this.h), cy = Math.cos(this.h); let im = 0
    for (const k of o > 2 ? [1, 0, -1] : o ? [1, -1] : [0]) { const p = { x: this.x + sy * o * k, z: this.z + cy * o * k }, ox = p.x, oz = p.z; if (city.hash.push(p, this.y, r, n)) { this.x += p.x - ox; this.z += p.z - oz; const vn = this.vx * n.nx + this.vz * n.nz; if (vn < 0) { im = Math.max(im, -vn); this.vx -= n.nx * vn * 1.22; this.vz -= n.nz * vn * 1.22; this.spin += clamp((sy * n.nz - cy * n.nx) * -k * vn * -0.09, -1.6, 1.6) } } }
    if (im > 1) this.kick = Math.max(this.kick, im); return im
  }
  /** Arms, bucket and two belts that really turn. */
  private arms() {
    const A = new Geo(); skidArms(A, [1, 1, 1]); const a = new THREE.Mesh(A.geometry(), this.pt.material), k = gear('bucket'); a.position.set(0, SKID.py, SKID.pz); a.castShadow = k.castShadow = true; k.position.set(0, SKID.h0 - SKID.py, Math.sqrt(SKID.r ** 2 - (SKID.h0 - SKID.py) ** 2)); a.add(k); this.body.add(a); this.fork = a; this.scoop = k
    const h = gear('mulcher'); h.visible = false; h.position.copy(k.position); a.add(h); this.head = h; this.drum = h.children[0] as THREE.Mesh
    for (const q of [-1, 1]) { const m = decal([['ARC', 0.5, '900 230px Arial Black, Arial', '#111111']], 0.62, 0.17); m.position.set(q * 0.826, -0.1, 0.8); m.rotation.set(0, q * Math.PI / 2, 0); a.add(m); const n = decal([['ML100', 0.5, 'italic 900 300px Arial', '#111111']], 0.38, 0.13); n.position.set(q * 0.846, 1.3, -1.03); n.rotation.y = q * Math.PI / 2; this.body.add(n) } const r = decal([['ARC ML100', 0.5, '900 170px Arial Black, Arial', '#111111']], 0.78, 0.12); r.position.set(0, 1.51, -1.507); r.rotation.y = Math.PI; this.body.add(r)
    const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d')!; g.fillStyle = '#1b1b1d'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#3a3a3e'; g.fillRect(0, 8, 28, 22); g.fillRect(36, 40, 28, 22); g.fillStyle = '#0c0c0d'; g.fillRect(0, 30, 28, 4); g.fillRect(36, 62, 28, 2)
    const L = trackLine(), n = L.length; for (const q of [-1, 1]) { const P: number[] = [], U: number[] = [], I: number[] = []; let d = 0; for (let i = 0; i <= n; i++) { const [z, y] = L[i % n]; if (i) d += Math.hypot(z - L[i - 1][0], y - L[i - 1][1]); for (const e of [0, 1]) { P.push(q * 0.77 + (e - 0.5) * 0.46, y, z); U.push(e, d / 0.2) } if (i < n) { const o = i * 2; I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2) } } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); G.setIndex(I); G.computeVertexNormals(); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; this.belts.push(t); const m = new THREE.Mesh(G, new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, side: THREE.DoubleSide })); m.castShadow = true; this.body.add(m) }
  }
  /** Couples an attachment, or none. */
  wear(t: Tool | null) { this.tool = t; this.scoop!.visible = t === 'bucket'; this.head!.visible = t === 'mulcher'; if (this.own) (this.own as { tool?: string }).tool = t || 'none' }
  /** How far forward the bucket has moved as the arms swing. */
  reach(up = this.up) { return this.s.id === 'skid' ? (Math.cos(skidArm(up)) - Math.cos(skidArm(0))) * SKID.r : 0 }
  /** Puts the forks or the arms where the height says. */
  pose() { if (!this.fork) return; if (this.s.id === 'skid') { const a = skidArm(0) - skidArm(this.up); this.fork.rotation.x = a; this.scoop!.rotation.x = this.head!.rotation.x = -a } else this.fork.position.y = this.up }
  circles() { if (this.s.id === 'skid') return [-0.66, 0.2].map((z, k) => ({ x: this.x + Math.sin(this.h) * z, z: this.z + Math.cos(this.h) * z, r: 1, k: k * 2 - 1 })); if (this.s.id === 'lift') return [-0.5, 0.28].map((z, k) => ({ x: this.x + Math.sin(this.h) * z, z: this.z + Math.cos(this.h) * z, r: 0.57, k: k * 2 - 1 })); const r = this.s.W / 2 + (this.heli ? 0.2 : 0.02), o = this.heli ? 0.8 : this.s.L / 2 - r, a = Math.sin(this.h), b = Math.cos(this.h), n = this.s.L > 6.8 ? [-1, -0.33, 0.33, 1] : this.s.L > 3 ? [-1, 0, 1] : [-0.6, 0.6]; return n.map(k => ({ x: this.x + a * o * k, z: this.z + b * o * k, r, k })) }
  sync(dt: number, t = 0) {
    this.root.position.set(this.x, this.y, this.z); this.root.rotation.y = this.h; this.body.rotation.set(this.pitch, 0, this.roll); this.wheelRot += this.f * dt / this.s.wr
    if (this.belts.length && dt > 0) { let t = this.h - this.hh; this.hh = this.h; if (Math.abs(t) > 0.5) t = 0; this.belts.forEach((b, i) => { this.roll2[i] = (this.roll2[i] + (this.f * dt + (i ? -1 : 1) * t * 0.77) / 0.2) % 1; b.offset.y = this.roll2[i] }) }
    if (this.rotor) { this.rotor.rotation.y += dt * (this.mode === 'player' || this.y > 1 ? 26 : 0); this.tailRotor!.rotation.x += dt * (this.mode === 'player' ? 40 : 0) }
    if (this.prop) this.prop.rotation.z += dt * (this.mode === 'player' ? 34 : this.y > 2 ? 20 : 0)
    if (this.bars.length) { const b = Math.floor(t * 7) % 2; this.bars[0].visible = this.siren && !b; this.bars[1].visible = this.siren && !!b }
  }
}
const RIM = new THREE.Color()
/** All wheels in the scene, drawn as one instanced mesh. */
export class Wheels {
  mesh: THREE.InstancedMesh; private o = new THREE.Object3D()
  constructor(public max: number) {
    const g = new Geo(), prof = [[0.2, -0.1], [0.3, -0.12], [0.335, -0.08], [0.335, 0.08], [0.3, 0.12], [0.2, 0.1]].map(p => new THREE.Vector2(p[0], p[1])); g.add(new THREE.LatheGeometry(prof, 22).rotateZ(Math.PI / 2), null, [0.018, 0.018, 0.02]); g.add(new THREE.CylinderGeometry(0.215, 0.215, 0.15, 18).rotateZ(Math.PI / 2), null, [0.03, 0.03, 0.035])
    for (let i = 0; i < 5; i++) for (const q of [-1, 1]) g.add(new THREE.BoxGeometry(0.03, 0.22, 0.055), new THREE.Matrix4().makeRotationX(i * Math.PI * 0.4).multiply(mat(q * 0.085, 0.11, 0)), [0.55, 0.55, 0.58]); g.add(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 10).rotateZ(Math.PI / 2), null, [0.4, 0.4, 0.42])
    this.mesh = new THREE.InstancedMesh(g.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.45 }), max); this.mesh.frustumCulled = false
  }
  update(vs: Vehicle[]) { let n = 0; const o = this.o; o.rotation.order = 'YXZ'; for (const v of vs) { const m = cache.get(v.s.id)!, a = Math.sin(v.h), b = Math.cos(v.h); for (const [x, z] of m.wheels) { if (n >= this.max) break; o.position.set(v.x + b * x + a * z, v.y + v.s.wr, v.z - a * x + b * z); o.rotation.set(v.wheelRot, v.h + (z > 0 ? v.steer * 0.42 : 0), v.s.kind === 'moto' ? v.roll : 0); const k = v.s.wr / 0.335; o.scale.set(v.s.kind === 'moto' ? 0.55 : 1, k, k); o.updateMatrix(); this.mesh.setColorAt(n, RIM.set(v.rim)); this.mesh.setMatrixAt(n++, o.matrix) } } this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true }
}
