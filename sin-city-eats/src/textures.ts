import * as THREE from 'three'
import { mulberry } from './util'
function canvas(w: number, h: number) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const }
function tex(c: HTMLCanvasElement, srgb = true, rep = true) {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.anisotropy = 8; return t
}
/** 8x8 window facade tile with matching colour, light and roughness maps. */
export function facade(seed: number, o: { wall: string; glass: string; ww: number; wh: number; lit: number; hues: string[]; bands?: boolean }) {
  const r = mulberry(seed), S = 1024, P = 128
  const [c, g] = canvas(S, S), [e, h] = canvas(S, S), [q, k] = canvas(256, 256)
  g.fillStyle = o.wall; g.fillRect(0, 0, S, S)
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${r() * 0.05})`; g.fillRect(r() * S, r() * S, r() * 6, r() * 30) }
  h.fillStyle = '#000'; h.fillRect(0, 0, S, S); k.fillStyle = 'rgb(0,215,0)'; k.fillRect(0, 0, 256, 256)
  for (let y = 0; y < 8; y++) {
    if (o.bands) { g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(0, y * P, S, 9); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, y * P + 9, S, 5) }
    for (let x = 0; x < 8; x++) {
      const w = P * o.ww, hh = P * o.wh, X = x * P + (P - w) / 2, Y = y * P + (P - hh) / 2 + 5
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(X - 4, Y - 4, w + 8, hh + 8)
      const gr = g.createLinearGradient(0, Y, 0, Y + hh); gr.addColorStop(0, o.glass); gr.addColorStop(1, '#05070c'); g.fillStyle = gr; g.fillRect(X, Y, w, hh)
      k.fillStyle = 'rgb(0,38,130)'; k.fillRect(X / 4, Y / 4, w / 4, hh / 4)
      if (r() < o.lit) {
        const col = o.hues[Math.floor(r() * o.hues.length)], a = 0.25 + r() * 0.75
        h.globalAlpha = a; h.fillStyle = col; h.fillRect(X, Y, w, hh)
        const gg = h.createLinearGradient(0, Y, 0, Y + hh); gg.addColorStop(0, 'rgba(255,255,255,.35)'); gg.addColorStop(0.35, 'rgba(0,0,0,0)'); gg.addColorStop(1, 'rgba(0,0,0,.65)'); h.fillStyle = gg; h.fillRect(X, Y, w, hh)
        h.globalAlpha = 1
        if (r() < 0.55) { h.fillStyle = 'rgba(0,0,0,.6)'; const cw = w * (0.15 + r() * 0.3); h.fillRect(X, Y, cw, hh); if (r() < 0.5) h.fillRect(X + w - cw, Y, cw, hh) }
      }
      g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(X + w / 2 - 2, Y, 4, hh); h.fillStyle = '#000'; h.fillRect(X + w / 2 - 2, Y, 4, hh)
    }
  }
  return { map: tex(c), emissiveMap: tex(e), orm: tex(q, false) }
}
export function noise(base: [number, number, number], amp: number, seed: number, cracks = 0, size = 512) {
  const [c, g] = canvas(size, size), r = mulberry(seed), im = g.createImageData(size, size)
  for (let i = 0; i < size * size; i++) { const v = (r() - 0.5) * amp + (r() < 0.02 ? (r() - 0.5) * amp * 2.5 : 0); im.data[i * 4] = base[0] + v; im.data[i * 4 + 1] = base[1] + v; im.data[i * 4 + 2] = base[2] + v; im.data[i * 4 + 3] = 255 }
  g.putImageData(im, 0, 0)
  for (let i = 0; i < 14; i++) { const x = r() * size, y = r() * size, R = 40 + r() * 100, q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},.05)`); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, size, size) }
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.3
  for (let i = 0; i < cracks; i++) { let x = r() * size, y = r() * size, a = r() * 6.28; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 12; j++) { a += (r() - 0.5) * 1.1; x += Math.cos(a) * 14; y += Math.sin(a) * 14; g.lineTo(x, y) } g.stroke() }
  return tex(c)
}
export function paving(seed: number) {
  const t = noise([128, 122, 116], 18, seed), c = t.image as HTMLCanvasElement, g = c.getContext('2d')!
  g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.strokeRect(i * 128, -5, 128, 600); g.strokeRect(-5, i * 128, 600, 128) }
  return t
}
export function radial(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,255,255,.32)') {
  const [c, g] = canvas(128, 128), q = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  q.addColorStop(0, inner); q.addColorStop(0.4, mid); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return tex(c, true, false)
}
/** Lit shop interiors: shelves, counters, posters and people-shaped shadows. */
export function stores() {
  const [c, g] = canvas(1024, 1024), r = mulberry(18)
  for (let n = 0; n < 8; n++) {
    const y = n * 128, warm = n % 3, q = g.createLinearGradient(0, y, 0, y + 128); q.addColorStop(0, ['#ffe2ac', '#d9efff', '#ffb8d0'][warm]); q.addColorStop(0.55, ['#c98a4a', '#7f9fb8', '#a8507a'][warm]); q.addColorStop(1, '#24170f'); g.fillStyle = q; g.fillRect(0, y, 1024, 128)
    for (let i = 0; i < 9; i++) { g.fillStyle = '#fff'; g.fillRect(i * 120 + 20, y + 5, 60, 4) }
    for (let s = 0; s < 3; s++) { g.fillStyle = 'rgba(40,20,14,.75)'; g.fillRect(0, y + 44 + s * 23, 1024, 4); for (let x = 0; x < 1024;) { const w = 5 + r() * 13, h = 7 + r() * 12; if (r() < 0.84) { g.fillStyle = `hsl(${r() * 360},${40 + r() * 40}%,${25 + r() * 35}%)`; g.fillRect(x, y + 44 + s * 23 - h, w, h) } x += w + 2 } }
    g.fillStyle = 'rgba(28,14,12,.94)'; g.fillRect(90 + r() * 300, y + 96, 260 + r() * 260, 32)
    for (let i = 0; i < 5; i++) { const x = r() * 1000; g.fillStyle = 'rgba(16,9,14,.9)'; g.beginPath(); g.arc(x, y + 52, 8, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y + 96, 14, 38, 0, 0, 7); g.fill() }
    for (let i = 0; i < 5; i++) { const x = r() * 960; g.fillStyle = `hsl(${r() * 360},85%,60%)`; g.fillRect(x, y + 24, 34, 46); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(x + 5, y + 31, 24, 8); g.fillRect(x + 5, y + 44, 16, 4) }
    for (let x = 0; x <= 1024; x += 128) { g.fillStyle = '#120c0c'; g.fillRect(x - 4, y, 8, 128) } g.fillRect(0, y, 1024, 4); g.fillRect(0, y + 122, 1024, 6)
  }
  return tex(c)
}
export function chaser() {
  const [c, g] = canvas(128, 16); g.fillStyle = '#100804'; g.fillRect(0, 0, 128, 16)
  for (let i = 0; i < 4; i++) { const q = g.createRadialGradient(16 + i * 32, 8, 0, 16 + i * 32, 8, 9); q.addColorStop(0, i % 2 ? '#fff' : '#c97'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(i * 32, 0, 32, 16) }
  return tex(c)
}
export function canopy() {
  const [c, g] = canvas(1024, 512), r = mulberry(4)
  const q = g.createLinearGradient(0, 0, 1024, 0);['#ff2d87', '#7a2dff', '#1fc8ff', '#27ff9a', '#ffd12d', '#ff2d87'].forEach((k, i) => q.addColorStop(i / 5, k)); g.fillStyle = q; g.fillRect(0, 0, 1024, 512)
  for (let i = 0; i < 70; i++) { g.fillStyle = `hsla(${r() * 360},100%,65%,.35)`; g.beginPath(); g.arc(r() * 1024, r() * 512, 10 + r() * 60, 0, 7); g.fill() }
  g.fillStyle = 'rgba(0,0,0,.55)'; for (let i = 0; i < 1024; i += 8) g.fillRect(i, 0, 3, 512); for (let i = 0; i < 512; i += 8) g.fillRect(0, i, 1024, 3)
  return tex(c)
}
/** Packs neon signs into a single texture. */
export class Atlas {
  c; g; i = 0; t: THREE.CanvasTexture
  constructor(public cols: number, public rows: number, public w: number, public h: number) { const [c, g] = canvas(cols * w, rows * h); this.c = c; this.g = g; g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); this.t = tex(c, true, false) }
  slot() { const n = this.i++ % (this.cols * this.rows), x = (n % this.cols) * this.w, y = Math.floor(n / this.cols) * this.h; const W = this.c.width, H = this.c.height; return { x, y, uv: [(x + 2) / W, 1 - (y + this.h - 2) / H, (x + this.w - 2) / W, 1 - (y + 2) / H] } }
  fit(s: string, max: number, size: number, font: string) { const g = this.g; do { g.font = `${size}px ${font}`; size -= 2 } while (g.measureText(s).width > max && size > 8) }
  private memo = new Map<string, number[]>()
  neon(text: string, col: string, sub = '') {
    const key = text + col + sub, old = this.memo.get(key); if (old) return old
    const s = this.slot(), g = this.g, { w, h } = this
    g.save(); g.beginPath(); g.rect(s.x, s.y, w, h); g.clip()
    g.fillStyle = '#0b0710'; g.fillRect(s.x, s.y, w, h)
    g.strokeStyle = col; g.lineWidth = h * 0.045; g.shadowColor = col; g.shadowBlur = h * 0.14; g.strokeRect(s.x + h * 0.08, s.y + h * 0.08, w - h * 0.16, h - h * 0.16)
    g.textAlign = 'center'; g.textBaseline = 'middle'; const cy = s.y + h * (sub ? 0.41 : 0.53)
    this.fit(text, w * 0.86, h * (sub ? 0.38 : 0.5), 'Bungee, Impact, sans-serif'); g.fillStyle = col; g.fillText(text, s.x + w / 2, cy); g.shadowBlur = 0; g.globalAlpha = 0.75; g.fillStyle = '#fff'; g.fillText(text, s.x + w / 2, cy); g.globalAlpha = 0.45; g.fillStyle = col; g.fillText(text, s.x + w / 2, cy); g.globalAlpha = 1
    if (sub) { this.fit(sub, w * 0.82, h * 0.16, '"Barlow Condensed", Arial Narrow, sans-serif'); g.fillStyle = '#fff'; g.fillText(sub, s.x + w / 2, s.y + h * 0.74) }
    g.restore(); this.t.needsUpdate = true; this.memo.set(key, s.uv); return s.uv
  }
  ad(a: string, b: string, col: string) {
    const s = this.slot(), g = this.g, { w, h } = this, q = g.createLinearGradient(s.x, s.y, s.x + w, s.y + h)
    q.addColorStop(0, '#120a22'); q.addColorStop(1, '#3a1030'); g.fillStyle = q; g.fillRect(s.x, s.y, w, h)
    g.fillStyle = col; g.fillRect(s.x, s.y + h * 0.7, w, h * 0.3); g.textAlign = 'center'; g.textBaseline = 'middle'
    this.fit(a, w * 0.9, h * 0.42, 'Bungee, Impact, sans-serif'); g.fillStyle = '#fff'; g.fillText(a, s.x + w / 2, s.y + h * 0.37)
    this.fit(b, w * 0.9, h * 0.17, 'Bungee, Impact, sans-serif'); g.fillStyle = '#120a14'; g.fillText(b, s.x + w / 2, s.y + h * 0.86)
    this.t.needsUpdate = true; return s.uv
  }
}
