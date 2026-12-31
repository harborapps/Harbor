import type { Game } from './game'
import { clamp } from './util'

/** The full-screen map: drag to scroll, pinch or wheel to zoom, tap a place to mark it. */
interface Mark { x: number; z: number; n: string; c: string; r: number }
export class BigMap {
  x = 0; z = 0; k = 0.5; fit = 0.2; private P = new Map<number, { x: number; y: number }>(); private moved = 0; private pinch = 0; private n = 0; private marks: Mark[] = []
  constructor(public g: Game) {
    const cv = g.el.bigC as HTMLCanvasElement, on = (n: string, f: any, o?: any) => { cv.addEventListener(n, f, o); g.off.push(() => cv.removeEventListener(n, f)) }
    on('pointerdown', (e: PointerEvent) => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId) } catch { /* ok */ } this.P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (this.P.size === 1) this.moved = 0; this.pinch = this.span() })
    on('pointermove', (e: PointerEvent) => { const p = this.P.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y, n = this.P.size; p.x = e.clientX; p.y = e.clientY; this.moved += Math.abs(dx) + Math.abs(dy); this.x -= dx / this.k / n; this.z -= dy / this.k / n; if (n > 1) { const s = this.span(), m = this.mid(); if (this.pinch > 0) this.zoom(s / this.pinch, m.x, m.y); this.pinch = s } this.draw() })
    const up = (e: PointerEvent) => { const had = this.P.delete(e.pointerId); if (e.type === 'pointerup' && had && !this.P.size && this.moved < 9) this.tap(e.clientX, e.clientY); this.pinch = this.span() }; on('pointerup', up); on('pointercancel', up)
    on('wheel', (e: WheelEvent) => { e.preventDefault(); this.zoom(Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY) }, { passive: false })
    const b = (n: string, f: () => void) => { const q = g.el[n]; const h = (e: Event) => { e.stopPropagation(); f() }; q.addEventListener('click', h); g.off.push(() => q.removeEventListener('click', h)) }
    b('zIn', () => this.zoom(1.6)); b('zOut', () => this.zoom(1 / 1.6)); b('zMe', () => { this.x = g.px; this.z = g.pz; this.k = Math.max(this.k, 0.6); this.draw() }); b('zX', () => g.toggleMap())
  }
  private span() { const a = [...this.P.values()]; return a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0 }
  private mid() { const a = [...this.P.values()]; return { x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 } }
  private get box() { return (this.g.el.bigC as HTMLCanvasElement).getBoundingClientRect() }
  zoom(f: number, cx?: number, cy?: number) { const r = this.box, ox = (cx ?? r.left + r.width / 2) - r.left - r.width / 2, oy = (cy ?? r.top + r.height / 2) - r.top - r.height / 2, wx = this.x + ox / this.k, wz = this.z + oy / this.k; this.k = clamp(this.k * f, this.fit, 3.2); this.x = wx - ox / this.k; this.z = wz - oy / this.k; this.draw() }
  open() { const g = this.g, c = g.city, r = this.box; this.fit = Math.min(r.width / (c.X1 - c.X0 + 200), r.height / (c.Z1 - c.Z0 + 200 + (c.desert ? 480 : 0))) * 0.98; this.k = clamp(0.62, this.fit, 3.2); this.x = g.px; this.z = g.pz; this.collect(); this.draw() }
  private collect() {
    const g = this.g, c = g.city, S = g.save, L: Mark[] = [], add = (p: { x: number; z: number } | null | undefined, n: string, col: string, r: number) => { if (p) L.push({ x: p.x, z: p.z, n, c: col, r }) }
    add(c.track && { x: c.track.cx, z: c.track.cz }, 'SPEEDWAY', '#ff6a5a', 0); add({ x: c.air.gate.x + 60, z: c.air.gate.z }, 'AIRPORT', '#5ad1ff', 0); add(c.lot?.turn, 'CAR DEALER', '#4ab8ff', 0); add(c.club, 'NIGHT CLUB', '#ff4aa0', 0); add(c.petStore, 'PET STORE', '#5dff8f', 0); add(c.charity, 'CAT CHARITY', '#ffffff', 1); add(g.morty.home, 'SOUR MORTY', '#e0a020', 1)
    for (const h of S.homes) add(g.world.door(h), h === S.home ? 'HOME' : 'YOUR OTHER PLACE', '#7fd6ff', 0); add(c.spots.grave, 'CEMETERY', '#9fd0c0', 0); add(c.spots.mine, 'MINE', '#c0a060', 1); add(c.yard?.man, 'TOW YARD', '#ffb52d', 0); add(c.yard?.shop, 'MECHANIC', '#4ad9ff', 0); add(c.spots.tammy, 'TRAILER PARK', '#ff9ac0', 0); add(c.gates.length > 1 ? { x: (c.gates[0].cx + c.gates[1].cx) / 2, z: c.gates[0].cz + c.gates[0].d * 0.7 } : null, 'THE ESTATES', '#ffe2b0', 0)
    for (const d of c.casinos) add(d, d.name, '#ffc93d', 0); for (const s of c.shops) add(s, s.r.name, s.r.color, 1); for (const p of c.places) if (p.halo && !(p.kind === 'trailer' && p.v === 0)) add(p, p.name.toUpperCase(), p.col, ['steak', 'funeral', 'buffet', 'zong', 'farm', 'police'].includes(p.kind) ? 0 : p.kind === 'fast' ? 1 : 2); for (const p of c.pads) add(p, 'HELICOPTER', '#4dffa0', 2); if (g.crime.loot.length || S.gem) for (const p of c.pawns) add(p, '', '#c77dff', 3); this.marks = L.sort((a, b) => a.r - b.r)
  }
  private tap(cx: number, cy: number) {
    const g = this.g, r = this.box, wx = this.x + (cx - r.left - r.width / 2) / this.k, wz = this.z + (cy - r.top - r.height / 2) / this.k; let b: Mark | null = null, bd = 26 / this.k; for (const m of this.marks) { const d = Math.hypot(m.x - wx, m.z - wz); if (d < bd) { bd = d; b = m } }
    const name = b?.n ? b.n.toLowerCase().replace(/(^|[\s\-(])([a-z])/g, (_, p, q) => p + q.toUpperCase()) : 'your marker'; g.world.go(b?.x ?? wx, b?.z ?? wz, name); if (g.mis.on || (g.order && g.order.stage !== 'offer')) g.toast(`Marked ${name}. You will get directions after this job.`, 3); else g.toast(`Follow the light blue marker to ${name}.`, 3); this.draw()
  }
  tick() { if (++this.n % 4 === 0) this.draw() }
  draw() {
    const g = this.g, c = g.city, cv = g.el.bigC as HTMLCanvasElement, r = this.box, q = Math.min(devicePixelRatio || 1, 2), W = Math.round(r.width * q), H = Math.round(r.height * q); if (W < 10) return; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H } const x = cv.getContext('2d')!, k = this.k * q
    const top = c.Z0 - (c.desert ? 560 : 160); this.x = clamp(this.x, c.X0 - 100, c.X1 + 100); this.z = clamp(this.z, top, c.Z1 + 100); const X = (v: number) => W / 2 + (v - this.x) * k, Z = (v: number) => H / 2 + (v - this.z) * k; x.fillStyle = '#241c22'; x.fillRect(0, 0, W, H); x.imageSmoothingEnabled = true; const s = c.miniS; x.drawImage(c.mini, X(c.X0 - c.mx(c.X0) / s), Z(c.Z0 - c.mz(c.Z0) / s), c.mini.width / s * k, c.mini.height / s * k)
    const goal = g.goal(); if (goal && g.route.length > 1) { x.strokeStyle = goal.col; x.lineWidth = 4 * q; x.lineJoin = 'round'; x.beginPath(); g.route.forEach((p, i) => (i ? x.lineTo(X(p.x), Z(p.z)) : x.moveTo(X(p.x), Z(p.z)))); x.stroke() }
    const used: number[][] = [], fs = Math.round(13.5 * q); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; for (const m of this.marks) { const a = X(m.x), b = Z(m.z); if (a < -60 || b < -30 || a > W + 60 || b > H + 30) continue; const R = (m.r < 1 ? 5 : m.r < 2 ? 4 : 3) * q; x.fillStyle = m.c; x.strokeStyle = '#000'; x.lineWidth = 1.5 * q; x.beginPath(); x.arc(a, b, R, 0, 7); x.fill(); x.stroke(); if (!m.n || (m.r === 1 && this.k < 0.42) || (m.r === 2 && this.k < 0.95)) continue; x.font = `600 ${fs}px "Barlow Condensed", sans-serif`; const w = x.measureText(m.n).width / 2 + 3 * q; let y = b - R - 4 * q; const clash = (t: number) => used.some(u => a - w < u[2] && a + w > u[0] && t - fs < u[3] && t > u[1]); if (clash(y)) { y = b + R + fs; if (clash(y)) continue } used.push([a - w, y - fs, a + w, y + 2]); x.lineWidth = 3.5 * q; x.strokeText(m.n, a, y); x.fillText(m.n, a, y) }
    const w = g.world.way; for (const [p, col] of [[w, '#7fd6ff'], [goal, goal?.col]] as const) if (p) { x.fillStyle = col!; x.strokeStyle = '#000'; x.lineWidth = 2 * q; x.beginPath(); x.arc(X(p.x), Z(p.z), 8 * q, 0, 7); x.fill(); x.stroke() }
    x.save(); x.translate(X(g.px), Z(g.pz)); x.rotate(Math.PI - (g.car ? g.car.h : g.me.h)); x.scale(q * 1.25, q * 1.25); x.fillStyle = '#fff'; x.strokeStyle = '#000'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -10); x.lineTo(7, 8); x.lineTo(0, 4); x.lineTo(-7, 8); x.closePath(); x.fill(); x.stroke(); x.restore()
  }
}
