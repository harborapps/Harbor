import * as THREE from 'three'
import type { Spec } from './vehicles'
import { clamp } from './util'

/** Everything Wanda can bolt to a car, and what it does once it is bolted on. */
export interface Parts { eng?: number; gear?: number; boost?: number; bt?: 't' | 's'; nos?: number; tire?: number; brake?: number; lite?: number; wing?: number; ex?: number; glow?: number }
export type PartId = 'eng' | 'gear' | 'boost' | 'nos' | 'tire' | 'brake' | 'lite' | 'wing' | 'ex'
const MPH = 1 / 2.237
/** The road limit, the rust limit, and the ones that never read the memo. */
export const LIMIT = 150 * MPH, RUST = 75 * MPH, CLUNKERS = ['beater', 'civvy', 'ffiddy', 'soobie']
/** Anything with its own ceiling. */
export const CAP: Record<string, number> = { wrex: 180, stain: 200, muscle: 230, kessler: 250, oro: 350, jackal: 350, hog: 125, gix: 200, box: 74, lift: 20, skid: 10 }
/** How a car breathes from the factory: turbo, supercharger, or a plug. */
export const STOCK: Record<string, 't' | 's' | 'e'> = { wrex: 't', strega: 't', corsaro: 't', rear: 't', oro: 't', jackal: 't', porch: 't', sho: 't', monarch: 's', cvsv: 's', skid: 't', volt: 'e', stain: 'e', lift: 'e' }
export const ceiling = (s: Spec) => (CAP[s.id] ? CAP[s.id] * MPH : CLUNKERS.includes(s.id) ? RUST : LIMIT)
export const breath = (s: Spec, p: Parts) => (STOCK[s.id] === 'e' ? 'e' : STOCK[s.id] || (p.boost ? p.bt || 't' : undefined))
export const topSpeed = (s: Spec, p: Parts = {}) => Math.min(ceiling(s), s.vmax * (1 + 0.09 * (p.eng || 0) + 0.09 * (p.gear || 0) + (breath(s, p) === 's' ? 0.09 : 0.13) * (p.boost || 0) + 0.03 * (p.ex || 0)))
/** Pull off the line. A turbo needs a moment; a supercharger does not. */
export const pull = (s: Spec, p: Parts, sp = 99) => Math.min(Math.max(s.acc, 34), s.acc * (1 + 0.13 * (p.eng || 0) + 0.06 * (p.gear || 0) + (p.boost || 0) * (breath(s, p) === 't' ? 0.17 * clamp(sp / 16, 0.15, 1) : 0.15) + 0.07 * (p.lite || 0) + 0.03 * (p.ex || 0)))
export const hold = (s: Spec, p: Parts, sp = 30) => s.grip * (1 + 0.09 * (p.tire || 0) + 0.05 * (p.wing || 0) * Math.min(1, sp / 30))
/** Seconds of nitrous in a full bottle. */
export const bottle = (p: Parts) => [0, 2.5, 4, 6][p.nos || 0]

export interface Part { id: PartId; name: string; lv: string[]; say: string; cost: number[] }
export function catalog(s: Spec, p: Parts): Part[] {
  const st = STOCK[s.id], e = st === 'e', b = breath(s, p), moto = s.kind === 'moto', L: Part[] = [
    e ? { id: 'eng', name: 'Battery and motors', lv: ['Stock', 'Bigger battery', 'Second motor', 'Third motor, for spite'], say: s.id === 'stain' ? 'More pull, and 25% more range each time.' : 'More pull and more speed.', cost: [6000, 20000, 55000] } : { id: 'eng', name: 'Engine', lv: ['Stock', 'Cams and heads', 'Forged internals', 'Built block'], say: s.id === 'wrex' ? 'More pull, and she lasts 25% longer before she blows.' : 'More pull and more speed.', cost: [6000, 20000, 55000] },
    { id: 'gear', name: 'Gear ratio', lv: ['Stock', 'Short shifter', 'Close-ratio box', 'Race gearbox'], say: 'Longer legs, better launches.', cost: [4000, 12000, 32000] },
    e ? { id: 'boost', name: 'Overclocking', lv: ['Factory settings', 'Sport mode', 'Ludicrous-adjacent', 'Warranty void'], say: 'Software. Wanda did it from her phone.', cost: [7000, 22000, 60000] } : { id: 'boost', name: b === 's' ? 'Supercharger' : b === 't' ? 'Turbo' : 'Turbo or supercharger', lv: [st ? 'Factory boost' : 'None', st ? 'Bigger, stage 1' : 'Stage 1', st ? 'Bigger, stage 2' : 'Stage 2', 'Stage 3, frankly rude'], say: st ? `It came with a ${st === 't' ? 'turbo' : 'supercharger'}. This is a much bigger one.` : b === 's' ? 'Whines. Pulls hard from a stop.' : b === 't' ? 'Goes “psssh.” Pulls hardest once you are moving.' : 'A turbo gives more top speed. A supercharger pulls harder from a stop.', cost: [8000, 25000, 65000] },
    { id: 'nos', name: e ? 'Capacitor dump' : 'Nitrous', lv: ['None', 'Small bottle', 'Big bottle', 'Two bottles and a dream'], say: 'Hold Shift, or the NOS button, for a hard shove. It refills by itself.', cost: [5000, 14000, 36000] },
    { id: 'tire', name: 'Tires', lv: ['Stock', 'Sport', 'Semi-slicks', 'Slicks'], say: 'More grip, and less sliding in the rain.', cost: [2500, 8000, 20000] },
    { id: 'brake', name: 'Brakes', lv: ['Stock', 'Slotted', 'Six-piston', 'Carbon'], say: 'Stopping. It is underrated.', cost: [2000, 7000, 18000] },
    { id: 'lite', name: 'Weight', lv: ['Stock', 'No back seat', 'No carpet, no radio, no regrets'], say: 'Quicker everywhere. The passengers can hold on.', cost: [3000, 9000] },
    { id: 'wing', name: 'Wing', lv: ['None', 'Lip spoiler', 'Track wing', 'Park bench'], say: 'Grip at high speed. The last one has been used as a table.', cost: [1500, 6000, 15000] },
    { id: 'ex', name: 'Exhaust', lv: ['Stock', 'Cat-back', 'Straight pipe'], say: 'A little faster. Much louder. Collateral says no cats were involved.', cost: [1500, 5000] },
  ]
  return L.filter(q => !(moto && (q.id === 'wing' || q.id === 'lite')) && !(e && q.id === 'ex') && !(['lift', 'skid'].includes(s.id) && (q.id === 'nos' || q.id === 'wing')))
}
/** Which jobs leave Wanda owing you a part. */
export const REWARD: Record<string, PartId> = { hookrun: 'gear', fresh: 'tire', impound: 'nos', test: 'ex', stroller: 'brake', repo: 'wing' }

const DK = new THREE.MeshStandardMaterial({ color: 0x101013, roughness: 0.5, metalness: 0.3 }), CR = new THREE.MeshStandardMaterial({ color: 0xc8c8d0, roughness: 0.2, metalness: 0.9 })
let halo: THREE.Texture | null = null
/** The parts you can see: wing, blower, pipes and a glow underneath. */
export function dressParts(s: Spec, p: Parts, paint: THREE.Material) {
  const G = new THREE.Group(), box = (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material, rx = 0) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.rotation.x = rx; q.castShadow = true; G.add(q) }, hl = s.L / 2, car = s.kind === 'car'
  if (car && p.wing) { const tall = s.roofR < -1.9 && !s.bed, y = tall ? s.H + 0.04 : s.tail + 0.03, z = tall ? s.roofR - 0.05 : -hl + 0.24, n = p.wing, h = [0, 0.05, 0.34, 0.78][n], w = s.W * [0, 0.74, 0.9, 1.12][n]; box(w, 0.045, [0, 0.2, 0.36, 0.52][n], 0, y + h, z, n === 1 ? paint : DK, -0.14); if (n > 1) for (const q of [-1, 1]) { box(0.05, h, 0.16, q * s.W * 0.3, y + h / 2, z + 0.04, DK); box(0.03, n === 3 ? 0.3 : 0.2, n === 3 ? 0.6 : 0.42, q * w / 2, y + h, z, paint) } }
  if (car && p.boost && breath(s, p) === 's') { const z = (hl + s.hood) / 2 - 0.05, y = (s.belt + s.nose) / 2 + 0.12, k = 0.8 + p.boost * 0.14; box(0.5 * k, 0.26 * k, 0.66 * k, 0, y, z, CR); box(0.56 * k, 0.13 * k, 0.4 * k, 0, y + 0.2 * k, z + 0.06, DK); for (const q of [-1, 0, 1]) box(0.12 * k, 0.09 * k, 0.03, q * 0.17 * k, y + 0.2 * k, z + 0.27 * k, new THREE.MeshStandardMaterial({ color: 0xb01818 })) }
  if (car && p.ex) for (const q of p.ex > 1 ? [-0.62, -0.4, 0.4, 0.62] : [-0.5, 0.5]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.055 + p.ex * 0.012, 0.055 + p.ex * 0.012, 0.3, 12).rotateX(Math.PI / 2), CR); c.position.set(q * s.W / 1.9, 0.3, -hl - 0.05); G.add(c) }
  if (p.glow) { if (!halo) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')!, r = x.createRadialGradient(32, 32, 6, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(0.55, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); halo = new THREE.CanvasTexture(c) } const m = new THREE.Mesh(new THREE.PlaneGeometry(s.W * 1.9, s.L * 1.35).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(p.glow).multiplyScalar(1.6), map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.position.y = 0.07; G.add(m) }
  return G
}
