import * as THREE from 'three'
import { ADS, CASINOS, RESTAURANTS, SHOPS, type MapCfg, type Restaurant } from './data'
import { Atlas, canopy, chaser, facade, noise, paving, radial, stores } from './textures'
import type { Door } from './casino'
import { loft } from './pets'
import { type Gate, type Place, extend, fillOuter, frontage, halos, outside } from './outer'
import { Geo, Hash, clamp, mat, mulberry, rgb, shuffle, type RGB } from './util'

export interface Road { c: number; w: number; main: boolean }
export interface Block { x0: number; x1: number; z0: number; z1: number; i: number; j: number; type: string }
export interface Front { x: number; z: number; nx: number; nz: number; y: number; w?: number; h?: number }
export interface Shop extends Front { r: Restaurant }
export interface Prop { k: number; i: number; x: number; y: number; z: number; a: number; vx: number; vy: number; vz: number; rx: number; w: number; hit: number }
const W: RGB = [1, 1, 1], MP = 170
const PAWN = { r: { name: 'PAWN & ORDER', color: '#c77dff' } } as Shop
const NEON = ['#ff2d7a', '#29d3ff', '#ffb52d', '#9a4dff', '#3dffa0', '#ff5a2d']

export interface Airport { x0: number; x1: number; z0: number; z1: number; rx: number; gate: { x: number; z: number }; stands: { x: number; z: number; h: number; t: 'plane' | 'jet' }[] }
export class City {
  air!: Airport; private lit: THREE.MeshStandardMaterial[] = []; private pools: THREE.MeshBasicMaterial[] = []; private hills!: THREE.MeshBasicMaterial
  /** 1 = full neon night, 0 = high noon. */
  setNight(n: number) { for (const m of this.lit) m.emissiveIntensity = 0.1 + 1.15 * n; for (const m of this.pools) { m.color.setScalar(1).multiply(m.userData.c || (m.userData.c = m.color.clone().set(m.userData.hex ?? 0xffffff))).multiplyScalar(n); m.visible = n > 0.03 } this.hills.color.setScalar(1 + (1 - n) * 5.5) }
  group = new THREE.Group(); hash = new Hash()
  rx: Road[] = []; rz: Road[] = []; blocks: Block[] = []
  fronts: Front[] = []; shops: Shop[] = []; roofs: Front[] = []; pawns: Front[] = []; casinos: Door[] = []; clears: { x: number; z: number; r: number }[] = []; petStore: Front | null = null; charity: Front | null = null; club: Door | null = null; lot: { slots: { x: number; z: number; h: number }[]; turn: { x: number; z: number }; out: { x: number; z: number; h: number } } | null = null; morty: Block | null = null; pads: { x: number; z: number }[] = []; valet: { x: number; z: number; h: number }[] = []
  lamps: THREE.Vector3[] = []; X0 = 0; X1 = 0; Z0 = 0; Z1 = 0
  anim: ((t: number, dt: number) => void)[] = []
  groundMats: THREE.MeshStandardMaterial[] = []
  mini!: HTMLCanvasElement; miniS = 0.6; dusk: boolean
  signalHeads!: THREE.InstancedMesh; signalInfo: { ns: boolean; off: number; k: number }[] = []
  disposables: { dispose(): void }[] = []
  private g: Record<string, Geo> = {}
  atlas = new Atlas(4, 20, 512, 128); private ads = new Atlas(2, 4, 512, 256)
  private r: () => number; private bld: { x0: number; x1: number; z0: number; z1: number }[] = []
  palms: [number, number, number, number][] = []; shopFronts: Front[] = []; private casinoN = 0

  constructor(public cfg: MapCfg, public hi: boolean) {
    this.r = mulberry(cfg.seed); this.dusk = false
    this.layout(); this.core = this.blocks.length; if (cfg.kind === 'strip') extend(this); this.blocks.slice(0, this.core).forEach(b => this.fill(b)); this.signs(); this.kiosks(); this.airport(); if (cfg.kind === 'strip') { fillOuter(this); outside(this) } this.chunk = ''; this.roads(); this.street(); this.clutter(); this.finish(); halos(this); this.drawMini()
  }
  /** Blocks 0 to core-1 are the original city. Everything after that is the outskirts. */
  /** Rows added north of the original city, and the open ground around the airport. */
  /** Fenced ground at the ranch. */
  fields: Record<'cows' | 'horses' | 'pigs', { x0: number; x1: number; z0: number; z1: number }> | null = null
  core = 0; off = 0; waste: { x: number; z: number } | null = null; dead = new Map<string, [number, number]>(); meetS: { x: number; z: number; h: number }[] = []; meetC: { x: number; z: number } | null = null; lots: { x0: number; x1: number; z0: number; z1: number }[] = []; chunk = ''; closed = new Set<string>(); places: Place[] = []; gates: Gate[] = []; outFronts: Front[] = []; track: any = null; yard: any = null; shopRow: any = null; spots: Record<string, { x: number; z: number; h: number }> = {}; desert: { x0: number; z0: number; x: number } | null = null; atlas2 = new Atlas(4, 12, 512, 128); /** The yard nobody gets chased into. */ estate: { x0: number; x1: number; z0: number; z1: number } | null = null; aj: [number, number] | null = null; rideLine: [number, number][] = []
  geo(k: string) { return (this.g[k + this.chunk] ||= new Geo()) }
  solid(x0: number, x1: number, z0: number, z1: number, y0: number, y1: number, map = true) { this.hash.box({ x0, x1, z0, z1, y0, y1 }); if (map) this.bld.push({ x0, x1, z0, z1 }) }

  private layout() {
    const { cfg: c, r } = this; let p = 0
    for (let i = 0; i <= c.nx; i++) { const m = i === c.mainI, w = m ? c.mainW : c.roadW; this.rx.push({ c: p + w / 2, w, main: m }); p += w + c.bx * (0.9 + r() * 0.2) }
    p = 0; const mj = Math.floor(c.nz / 2)
    for (let j = 0; j <= c.nz; j++) { const m = j === mj, w = m ? 24 : c.roadW; this.rz.push({ c: p + w / 2, w, main: m }); p += w + c.bz * (0.9 + r() * 0.2) }
    const ox = this.rx[c.nx].c / 2, oz = this.rz[c.nz].c / 2; this.rx.forEach(a => (a.c -= ox)); this.rz.forEach(a => (a.c -= oz))
    this.X0 = this.rx[0].c - c.roadW / 2; this.X1 = this.rx[c.nx].c + c.roadW / 2; this.Z0 = this.rz[0].c - c.roadW / 2; this.Z1 = this.rz[c.nz].c + c.roadW / 2
    const cas = shuffle([...Array(24).keys()], r)
    for (let i = 0; i < c.nx; i++) for (let j = 0; j < c.nz; j++) {
      const a = this.rx[i], b = this.rx[i + 1], d = this.rz[j], e = this.rz[j + 1], v = r(); let type = 'shops'
      const by = i === c.mainI - 1 || i === c.mainI
      if (c.kind === 'strip') type = by ? (j > 2 && j < 8 ? 'casino' : i === c.mainI && j === 8 ? 'shops' : i === c.mainI && j === 0 ? 'dealer' : i === c.mainI && j === 1 ? 'freeman' : i === c.mainI && j === c.nz - 1 ? 'club' : v < 0.6 ? 'towers' : 'shops') : v < 0.42 ? 'towers' : v < 0.72 ? 'shops' : v < 0.84 ? 'motel' : v < 0.93 ? 'lot' : 'park'
      if (c.kind === 'downtown') type = by && cas[j] % 3 === 0 ? 'casino' : v < 0.4 ? 'towers' : v < 0.8 ? 'shops' : v < 0.9 ? 'motel' : v < 0.96 ? 'lot' : 'park'
      if (c.kind === 'desert') type = by ? (v < 0.7 ? 'shops' : v < 0.85 ? 'casino' : 'motel') : v < 0.68 ? 'houses' : v < 0.8 ? 'park' : v < 0.9 ? 'motel' : 'lot'
      this.blocks.push({ x0: a.c + a.w / 2, x1: b.c - b.w / 2, z0: d.c + d.w / 2, z1: e.c - e.w / 2, i, j, type })
    }
    const lots = this.blocks.filter(b => b.type === 'lot' || b.type === 'park'); const need = 4 - lots.length
    if (need > 0) shuffle(this.blocks.filter(b => !['casino', 'shops', 'dealer', 'club', 'freeman'].includes(b.type)), r).slice(0, need).forEach(b => { b.type = 'lot'; lots.push(b) })
    shuffle(lots, r).slice(0, 4).forEach(b => (b.type = 'pad'))
    if (c.kind === 'strip') this.blocks.find(b => b.i === c.mainI - 1 && b.j === 0)!.type = 'charity' // straight across from the car dealer
  }
  tower(x0: number, x1: number, z0: number, z1: number, h: number, kind: string, col: RGB, y0 = 0, neon = '') {
    const r = this.r; this.geo(kind).box(x0, x1, y0, h, z0, z1, col, false, 28, Math.floor(r() * 8) / 8, Math.floor(r() * 8) / 8)
    const pl = this.geo('plain'); pl.flat(x0, x1, z0, z1, h, [0.1, 0.1, 0.11])
    const t = 0.4, H = h + 1, pc: RGB = [0.2, 0.19, 0.2]
    pl.box(x0 - 0.2, x1 + 0.2, h - 0.6, H, z0 - 0.2, z0 + t, pc); pl.box(x0 - 0.2, x1 + 0.2, h - 0.6, H, z1 - t, z1 + 0.2, pc); pl.box(x0 - 0.2, x0 + t, h - 0.6, H, z0, z1, pc); pl.box(x1 - t, x1 + 0.2, h - 0.6, H, z0, z1, pc)
    if (x1 - x0 > 9 && z1 - z0 > 9) for (let i = 0; i < 2 + r() * 3; i++) { const a = x0 + 2 + r() * (x1 - x0 - 6), b = z0 + 2 + r() * (z1 - z0 - 6); pl.box(a, a + 1.5 + r() * 2, h, h + 1 + r() * 1.6, b, b + 1.5 + r() * 2, [0.24, 0.25, 0.27]) }
    if (neon) { const n = this.geo('neon'), c = rgb(neon, 2.4), e = 0.18; for (const [a, b] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) n.box(a - e, a + e, y0, h + 1, b - e, b + e, c); n.box(x0, x1, H, H + 0.3, z0 - 0.3, z0, c); n.box(x0, x1, H, H + 0.3, z1, z1 + 0.3, c); n.box(x0 - 0.3, x0, H, H + 0.3, z0, z1, c); n.box(x1, x1 + 0.3, H, H + 0.3, z0, z1, c) }
    this.solid(x0, x1, z0, z1, y0, h)
  }
  private fill(b: Block) {
    const { r } = this, k = this.cfg.kind, I = 5, x0 = b.x0 + I, x1 = b.x1 - I, z0 = b.z0 + I, z1 = b.z1 - I, w = x1 - x0, d = z1 - z0
    const pl = this.geo('plain')
    this.geo('pave').box(b.x0, b.x1, -0.3, 0.15, b.z0, b.z1, W, true, 8)
    const inner = (col: RGB) => this.geo('dirt').flat(x0, x1, z0, z1, 0.17, col, [0, 0, w / 12, d / 12])
    const front = (x: number, z: number, nx: number, nz: number) => { const f = { x: x + nx * 2, z: z + nz * 2, nx, nz, y: 0.15 }; this.fronts.push(f); return f }
    if (b.i === 0 && b.j === this.off + this.cfg.nz - 1) this.morty = b
    if (b.type === 'casino') return this.casino(b)
    if (b.type === 'dealer') return this.dealer(b)
    if (b.type === 'charity') return this.giving(b)
    if (b.type === 'freeman') return this.freeman(b)
    if (b.type === 'club') return this.nightclub(b)
    if (b.type === 'towers') {
      const cols = w > 65 ? 3 : 2
      for (let i = 0; i < cols; i++) for (let j = 0; j < 2; j++) {
        const lw = w / cols, ld = d / 2, m = 1 + r() * 1.5, a = x0 + i * lw + m, e = a + lw - m * 2, f = z0 + j * ld + (j ? m : 0), g = f + ld - m
        const h = (k === 'downtown' ? 14 + r() * r() * 75 : 16 + r() * r() * 90), kind = ['glass', 'conc', 'brick', 'hotel'][Math.floor(r() * (k === 'downtown' ? 4 : 3.4))]
        const s = 0.7 + r() * 0.4, tint: RGB = [s, s * (0.92 + r() * 0.1), s * (0.88 + r() * 0.16)], neon = r() < 0.22 ? NEON[Math.floor(r() * 6)] : ''
        if (h > 42) { const q = 0.62; this.tower(a, e, f, g, h * 0.4, kind, tint); const cx = (a + e) / 2, cz = (f + g) / 2, hw = (e - a) / 2 * q, hd = (g - f) / 2 * q; this.tower(cx - hw, cx + hw, cz - hd, cz + hd, h, kind, tint, h * 0.4, neon); this.roofs.push({ x: cx, z: cz, nx: 0, nz: 1, y: h }) }
        else this.tower(a, e, f, g, h, kind, tint, 0, neon)
        const nz = j ? 1 : -1; front((a + e) / 2, j ? g : f, 0, nz)
        const fx = (a + e) / 2, fz = j ? g : f; this.geo('neon').box(fx - 1.4, fx + 1.4, 0.15, 3, fz - 0.08, fz + 0.08, rgb('#ffcf8a', 0.9)); pl.box(fx - 2.6, fx + 2.6, 3.1, 3.5, fz - (j ? 0 : 1.8), fz + (j ? 1.8 : 0), [0.12, 0.12, 0.14])
      }
      return
    }
    if (b.type === 'shops') {
      const n = Math.max(2, Math.round(w / 24)), dep = Math.min(20, d * 0.36), lw = w / n
      for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
        const a = x0 + i * lw + 0.4, e = a + lw - 0.8, h = 5.5 + r() * 3.5 + (k === 'downtown' && r() < 0.4 ? 9 : 0), f = s < 0 ? z0 : z1 - dep, g = f + dep, c = 0.2 + r() * 0.26, tint: RGB = [c, c * (0.68 + r() * 0.3), c * (0.6 + r() * 0.35)]
        pl.box(a, e, 0, h, f, g, tint); if (h > 9) this.geo('brick').box(a - 0.05, e + 0.05, 5.5, h, f - 0.05, g + 0.05, [0.9, 0.9, 0.9], false)
        this.solid(a, e, f, g, 0, h)
        const fz = s < 0 ? f : g, fx = (a + e) / 2, ww = (e - a) * 0.42, N = this.geo('neon')
        { const u = Math.floor(r() * 8) / 8, v = Math.floor(r() * 8) / 8; this.geo('store').sign(fx, 1.75, fz + s * 0.06, ww * 2, 2.5, 0, s, [u, v, u + ww * 2 / 20, v + 0.125], [1, 1, 1]); this.glows.push({ x: fx, z: fz + s * 2.6, c: '#ffce96', s: ww * 2.1 }) } void N; pl.box(fx - 0.9, fx + 0.9, 0.15, 2.9, fz - 0.1, fz + 0.1, [0.05, 0.05, 0.06])
        for (let q = -2; q <= 2; q++) if (q) pl.box(fx + q * ww / 2 - 0.05, fx + q * ww / 2 + 0.05, 0.5, 3, fz - 0.1, fz + 0.1, [0.04, 0.04, 0.05])
        for (const q of [a - 0.05, e + 0.05]) pl.box(q - 0.03, q + 0.03, 0, 1.1, f, g, [tint[0] * 0.45, tint[1] * 0.45, tint[2] * 0.45]); pl.box(a - 0.15, e + 0.15, h - 0.5, h + 0.25, f - 0.15, g + 0.15, [tint[0] * 0.55, tint[1] * 0.55, tint[2] * 0.55]); pl.box(a, e, 3.2, 3.45, fz - (s < 0 ? 1.7 : 0), fz + (s < 0 ? 0 : 1.7), [0.14, 0.1, 0.12])
        const F = front(fx, fz, 0, s); this.shopFronts.push({ ...F, x: fx, z: fz, w: e - a, h })
      }
      this.geo('road').flat(x0, x1, z0 + dep + 0.5, z1 - dep - 0.5, 0.18, [0.8, 0.8, 0.8], [0, 0, w / 10, 3])
      return
    }
    if (b.type === 'motel') {
      this.geo('road').flat(x0, x1, z0, z1, 0.18, [0.9, 0.9, 0.9], [0, 0, w / 10, d / 10])
      const col: RGB = r() < 0.5 ? [0.75, 0.4, 0.36] : [0.35, 0.6, 0.6]
      this.tower(x0 + 1, x0 + 10, z0 + 1, z1 - 1, 7.4, 'motel', col); this.tower(x0 + 10, x1 - 6, z0 + 1, z0 + 10, 7.4, 'motel', col)
      pl.box(x0 + 10, x0 + 11.6, 3.6, 3.8, z0 + 10, z1 - 1, [0.5, 0.5, 0.5]); this.geo('neon').box(x0 + 10, x0 + 10.2, 7.4, 7.6, z0 + 10, z1 - 1, rgb('#ff4a8d', 2.2)); this.geo('neon').box(x0 + 10, x1 - 6, 7.4, 7.6, z0 + 10, z0 + 10.2, rgb('#35dfff', 2.2))
      this.pool(x0 + w * 0.45, x0 + w * 0.7, z0 + d * 0.45, z0 + d * 0.7)
      front(x0 + 3, z1 - 1, 0, 1); front(x1 - 14, z0 + 1, 0, -1)
      const s = this.atlas.neon('MOTEL 5½', '#ff5aa0', 'COLOR TV · SOME DOORS'); const px = x1 - 5, pz = z1 - 1; pl.box(px - 0.2, px + 0.2, 0, 11, pz - 0.2, pz + 0.2, [0.3, 0.3, 0.3]); this.hash.post({ x: px, z: pz, r: 0.35 })
      this.geo('sign').sign(px, 9, pz + 0.3, 9, 3, 0, 1, s, [1.9, 1.9, 1.9]); this.geo('sign').sign(px, 9, pz - 0.3, 9, 3, 0, -1, s, [1.9, 1.9, 1.9]); return
    }
    if (b.type === 'houses') {
      inner([1, 0.93, 0.85]); const n = Math.max(3, Math.round(w / 32)), lw = w / n
      for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
        const cx = x0 + (i + 0.5) * lw, hw = lw * 0.33, dd = 13, f = s < 0 ? z0 + 6 : z1 - 6 - dd, g = f + dd, c = 0.6 + r() * 0.25, H = r() < 0.25 ? 6.4 : 3.6
        this.geo('motel').box(cx - hw, cx + hw, 0, H, f, g, [c, c * 0.86, c * 0.7], false, 28, Math.floor(r() * 8) / 8, 0); this.solid(cx - hw, cx + hw, f, g, 0, H)
        const R: RGB = [0.42, 0.2, 0.14], e = 0.8, ax = cx - hw - e, bx = cx + hw + e, az = f - e, bz = g + e, ry = H + 2.6, mz = (f + g) / 2, i0 = cx - hw * 0.45, i1 = cx + hw * 0.45, nn = 0.8
        pl.quad([ax, H, bz], [bx, H, bz], [i1, ry, mz], [i0, ry, mz], 0, nn, 0.6, [0, 0, 1, 1], R); pl.quad([bx, H, az], [ax, H, az], [i0, ry, mz], [i1, ry, mz], 0, nn, -0.6, [0, 0, 1, 1], R)
        pl.quad([bx, H, bz], [bx, H, az], [i1, ry, mz], [i1, ry, mz], 0.6, nn, 0, [0, 0, 1, 1], R); pl.quad([ax, H, az], [ax, H, bz], [i0, ry, mz], [i0, ry, mz], -0.6, nn, 0, [0, 0, 1, 1], R)
        const fz = s < 0 ? f : g, dx = cx + hw * 0.55; pl.box(dx - 2.4, dx + 2.4, 0.15, 2.6, fz - 0.1, fz + 0.1, [0.7, 0.66, 0.6]); this.geo('pave').flat(dx - 2.6, dx + 2.6, s < 0 ? b.z0 : fz, s < 0 ? fz : b.z1, 0.19, W, [0, 0, 1, 1])
        this.geo('neon').box(cx - hw * 0.4 - 0.25, cx - hw * 0.4 + 0.25, 2.3, 2.6, fz - 0.15, fz + 0.15, rgb('#ffc98a', 2)); pl.box(cx - hw * 0.4 - 0.55, cx - hw * 0.4 + 0.55, 0.15, 2.2, fz - 0.1, fz + 0.1, [0.25, 0.1, 0.08])
        front(cx - hw * 0.4, fz, 0, s); if (r() < 0.5) this.palms.push([cx - hw - 1.6, s < 0 ? z0 + 2 : z1 - 2, 0.8 + r() * 0.4, r() * 6])
        if (r() < 0.55 && d > 70) this.pool(cx - 4, cx + 4, s < 0 ? g + 5 : f - 11, s < 0 ? g + 11 : f - 5)
      }
      return
    }
    if (b.type === 'pad') {
      this.geo('road').flat(x0, x1, z0, z1, 0.18, [1, 1, 1], [0, 0, w / 10, d / 10]); const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; this.pads.push({ x: cx, z: cz })
      const m = this.geo('mark'), y = 0.2, c: RGB = [0.9, 0.9, 0.85]; m.flat(cx - 3, cx - 2, cz - 3.5, cz + 3.5, y, c); m.flat(cx + 2, cx + 3, cz - 3.5, cz + 3.5, y, c); m.flat(cx - 2, cx + 2, cz - 0.5, cz + 0.5, y, c)
      m.add(new THREE.RingGeometry(7, 7.6, 40).rotateX(-Math.PI / 2), mat(cx, y, cz), rgb('#ffc42e')); for (let i = 0; i < 8; i++) { const a = i * 0.785; this.geo('neon').box(cx + Math.cos(a) * 8.6 - 0.2, cx + Math.cos(a) * 8.6 + 0.2, 0.15, 0.45, cz + Math.sin(a) * 8.6 - 0.2, cz + Math.sin(a) * 8.6 + 0.2, rgb('#3dff8d', 2.5)) }
      this.tower(x0 + 1, x0 + 11, z0 + 1, z0 + 9, 4.5, 'motel', [0.7, 0.7, 0.72]); const s = this.atlas.neon('HELI-TOURS', '#4dffa0', 'KEYS ARE IN IT. PLEASE DON\'T.'); this.geo('sign').sign(x0 + 6, 6.6, z0 + 9.2, 12, 3, 0, 1, s, [1.9, 1.9, 1.9]); this.geo('sign').sign(x0 + 6, 6.6, z0 + 0.8, 12, 3, 0, -1, s, [1.9, 1.9, 1.9]); front(x0 + 6, z0 + 1, 0, -1); return
    }
    if (b.type === 'park') { inner(k === 'desert' ? [1, 0.93, 0.85] : [0.45, 0.62, 0.35]); for (let i = 0; i < 16; i++) this.palms.push([x0 + r() * w, z0 + r() * d, 0.7 + r() * 0.6, r() * 6]); if (r() < 0.7) this.pool(x0 + w * 0.35, x0 + w * 0.65, z0 + d * 0.35, z0 + d * 0.65); front((x0 + x1) / 2, z0, 0, -1); return }
    this.geo('road').flat(x0, x1, z0, z1, 0.18, [0.9, 0.9, 0.9], [0, 0, w / 10, d / 10]); const m = this.geo('mark'); for (let x = x0 + 4; x < x1 - 3; x += 3.2) for (const z of [z0 + 4, z1 - 9.5]) m.flat(x, x + 0.12, z, z + 5.5, 0.2, [0.7, 0.7, 0.7]); this.board((x0 + x1) / 2, (z0 + z1) / 2)
  }
  pool(x0: number, x1: number, z0: number, z1: number) { this.geo('pave').box(x0 - 0.8, x1 + 0.8, 0, 0.4, z0 - 0.8, z1 + 0.8, W, true, 6); this.geo('water').flat(x0, x1, z0, z1, 0.43, [1, 1, 1], [0, 0, (x1 - x0) / 8, (z1 - z0) / 8]) }
  board(x: number, z: number) {
    const a = ADS[this.ads.i % ADS.length], uv = this.ads.i < 8 ? this.ads.ad(...a) : (this.ads.slot().uv), pl = this.geo('plain')
    for (const s of [-4, 4]) { pl.box(x - 0.25, x + 0.25, 0, 9, z + s - 0.25, z + s + 0.25, [0.2, 0.2, 0.2]); this.hash.post({ x, z: z + s, r: 0.4 }) }
    pl.box(x - 0.3, x + 0.3, 8.6, 16.4, z - 7.4, z + 7.4, [0.1, 0.1, 0.1]); this.geo('ads').sign(x + 0.35, 12.5, z, 14, 7, 1, 0, uv, [1.15, 1.15, 1.15]); this.geo('ads').sign(x - 0.35, 12.5, z, 14, 7, -1, 0, uv, [1.15, 1.15, 1.15])
  }
  /** Used cars facing the boulevard, a gold one spinning under a canopy, and an office that is mostly signs. */
  private dealer(b: Block) {
    const pl = this.geo('plain'), N = this.geo('neon'), S = this.geo('sign'), x0 = b.x0 + 6, x1 = b.x1 - 6, z0 = b.z0 + 6, z1 = b.z1 - 6, cz = (b.z0 + b.z1) / 2, D = x1 - x0; this.geo('road').flat(x0, x1, z0, z1, 0.18, [0.85, 0.85, 0.88], [0, 0, D / 10, 7])
    const uv = this.atlas.neon("HONEST-ISH AL'S", '#ffd23d', 'USED CARS · FEW QUESTIONS'), uv2 = this.atlas.neon('CAR DEALER', '#4ab8ff', 'CASH. ONLY CASH. WHY DO YOU ASK?'); this.tower(x0 + D * 0.72, x1, z0 + 4, z1 - 4, 9, 'conc', [0.9, 0.9, 0.95], 0, '#4ab8ff'); const fx = x0 + D * 0.72; S.sign(fx - 0.15, 6.4, cz, 22, 5.5, -1, 0, uv, [1.8, 1.8, 1.8]); this.geo('store').sign(fx - 0.12, 1.9, cz, 34, 3.2, -1, 0, [0, 0.125, 1.4, 0.25], [1.1, 1.1, 1.1]); this.glows.push({ x: fx - 6, z: cz, c: '#ffe2a0', s: 34 })
    const slots: { x: number; z: number; h: number }[] = []; for (let i = 0; i < 6; i++) { const z = cz + (i - 2.5) * ((z1 - z0) / 6.3), x = x0 + 9; slots.push({ x, z, h: -Math.PI / 2 }); this.hash.box({ x0: x - 2.2, x1: x + 2.2, z0: z - 0.95, z1: z + 0.95, y0: 0, y1: 1.4 }); this.geo('mark').flat(x - 3, x + 3, z - 1.75, z - 1.62, 0.2, [0.9, 0.9, 0.85]) }
    const tx = x0 + D * 0.47; pl.add(new THREE.CylinderGeometry(3.6, 3.8, 0.55, 40), mat(tx, 0.43, cz), [0.12, 0.12, 0.14]); N.add(new THREE.TorusGeometry(3.7, 0.08, 8, 60).rotateX(Math.PI / 2), mat(tx, 0.7, cz), rgb('#ffc93d', 3)); this.hash.post({ x: tx, z: cz, r: 3.5 }); for (const [a, c] of [[-4.6, -4.6], [4.6, -4.6], [-4.6, 4.6], [4.6, 4.6]]) { pl.add(new THREE.CylinderGeometry(0.14, 0.14, 6, 10), mat(tx + a, 3, cz + c), [0.8, 0.62, 0.25]); this.hash.post({ x: tx + a, z: cz + c, r: 0.25 }) } pl.box(tx - 5, tx + 5, 6, 6.35, cz - 5, cz + 5, [0.1, 0.08, 0.05]); N.box(tx - 4, tx + 4, 5.94, 5.99, cz - 4, cz + 4, [1.2, 0.95, 0.55]); S.sign(tx - 5.05, 7.5, cz, 9, 2.25, -1, 0, this.atlas.neon('$250,000', '#ffc93d', 'SOLID GOLD ATTITUDE'), [2, 2, 2]); this.glows.push({ x: tx, z: cz, c: '#ffc93d', s: 15 })
    const sx = x0 + 2, sz = z0 + 5; pl.box(sx - 0.4, sx + 0.4, 0, 14, sz - 0.4, sz + 0.4, [0.3, 0.3, 0.3]); this.hash.post({ x: sx, z: sz, r: 0.6 }); for (const s of [1, -1]) S.sign(sx, 12, sz + s * 0.5, 12, 3, 0, s, uv2, [1.9, 1.9, 1.9]); S.sign(sx - 0.5, 12, sz, 12, 3, -1, 0, uv2, [1.9, 1.9, 1.9])
    this.lot = { slots, turn: { x: tx, z: cz }, out: { x: b.x0 - 2.6, z: cz, h: Math.PI } }; this.fronts.push({ x: fx - 2, z: cz, nx: -1, nz: 0, y: 0.15 })
  }
  /** A plain little cat charity. Nothing outside says what a donation does for you. */
  private giving(b: Block) {
    const pl = this.geo('plain'), x0 = b.x0 + 6, x1 = b.x1 - 6, cz = (b.z0 + b.z1) / 2, V = (b.z1 - b.z0) / 2 - 8, fx = x1 - 6
    this.geo('pave').flat(x0, x1, cz - V, cz + V, 0.18, [0.9, 0.9, 0.9], [0, 0, 8, 7]); this.tower(x0 + 2, fx, cz - V, cz + V, 7.4, 'brick', [0.72, 0.66, 0.62])
    pl.box(fx, fx + 0.1, 0.15, 2.9, cz - 1, cz + 1, [0.16, 0.24, 0.22]); pl.box(fx, fx + 1.5, 3.05, 3.2, cz - 1.8, cz + 1.8, [0.2, 0.26, 0.24]); this.geo('sign').sign(fx + 0.12, 3.9, cz, 4.4, 1.1, 1, 0, this.atlas.neon('CAT CHARITY', '#d9cba8'), [0.75, 0.75, 0.75]); this.geo('store').sign(fx + 0.1, 1.8, cz + 4.6, 4.4, 2, 1, 0, [0, 0.25, 0.2, 0.375], [0.45, 0.42, 0.36])
    // neon heart on the roof with a cat sitting in it
    { const N = this.geo('neon'), hx = fx - 2.5, hy = 15.6, H: THREE.Vector3[] = [], tube = (p: number[][], c: string, k: number, w = 0.15, closed = true) => N.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(0, q[1], q[0])), closed, 'catmullrom', 0.4), 110, w, 6, closed), mat(hx, hy - 0.75, cz, 0, 0.86, 0.86, 0.86), rgb(c, k))
      for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 2; H.push(new THREE.Vector3(0, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.4, 16 * Math.sin(t) ** 3 * 0.4)) } N.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(H, true), 120, 0.32, 8, true), mat(hx, hy, cz), rgb('#ff3b52', 1.7))
      tube([[-1.5, 1.7], [-1.45, 2.6], [-1.3, 3.7], [-0.6, 3], [0, 3.05], [0.6, 3], [1.3, 3.7], [1.45, 2.6], [1.5, 1.7], [0.95, 0.85], [0, 0.62], [-0.95, 0.85]], '#ffd9a0', 1.7); tube([[-0.85, 0.75], [-1.4, -0.6], [-1.6, -2.1], [-1.1, -2.9], [0, -3], [1.1, -2.9], [1.6, -2.1], [1.4, -0.6], [0.85, 0.75]], '#ffd9a0', 1.7, 0.15, false); tube([[1.3, -2.75], [2.5, -2.3], [2.9, -1.1], [2.4, -0.2], [2.9, 0.5]], '#ffd9a0', 1.7, 0.15, false)
      for (const s of [-1, 1]) { N.add(new THREE.SphereGeometry(0.2, 8, 6), mat(hx + 0.1, hy + 1.01, cz + s * 0.52, 0, 0.6, 1.2, 0.8), rgb('#7dff9a', 2)); for (const d of [0, 0.35]) tube([[s * 0.7, 1.45 - d * 0.3], [s * 2.1, 1.6 - d * 1.4]], '#fff0dc', 1.3, 0.05, false); pl.box(hx - 0.15, hx + 0.15, 7.4, 11.4, cz + s * 2 - 0.15, cz + s * 2 + 0.15, [0.25, 0.25, 0.27]) } N.add(new THREE.SphereGeometry(0.14, 8, 6), mat(hx + 0.1, hy + 0.54, cz), rgb('#ff8a9a', 1.8)); this.glows.push({ x: fx + 5, z: cz, c: '#ff6b7d', s: 16 }) }
    // a few regulars waiting by the door
    const ball = () => new THREE.SphereGeometry(1, 12, 9); for (const [x, z, h, c] of [[1, -2.1, 1.2, [0.62, 0.32, 0.1]], [1.4, 2.4, 2, [0.05, 0.05, 0.06]], [0.7, 3.2, 1.5, [0.6, 0.6, 0.62]]] as [number, number, number, RGB][]) { const M = mat(fx + x, 0.17, cz + z, h, 1.5, 1.5, 1.5), put = (g: THREE.BufferGeometry, m: THREE.Matrix4) => pl.add(g, M.clone().multiply(m), c); put(ball(), mat(0, 0.13, 0, 0, 0.09, 0.14, 0.12)); put(ball(), mat(0, 0.32, 0.06, 0, 0.075, 0.07, 0.07)); for (const q of [-1, 1]) put(new THREE.ConeGeometry(0.026, 0.06, 5), mat(q * 0.04, 0.4, 0.05)); put(new THREE.TorusGeometry(0.11, 0.018, 5, 12, 2.6).rotateX(Math.PI / 2), mat(0.04, 0.03, -0.06)) }
    this.glows.push({ x: fx + 2, z: cz, c: '#ffd9a0', s: 8 }); this.charity = { x: fx + 1.7, z: cz, nx: 1, nz: 0, y: 0.17 }; this.fronts.push({ ...this.charity }); this.clears.push({ x: b.x1 - 2, z: cz, r: 10 })
  }
  /** McCarry-On Airport: a long runway in the desert just past the east edge of town. */
  airX = 0
  private airport() {
    const J = this.aj, len = J ? J[1] - J[0] : Math.min(860, this.Z1 - this.Z0), cz = J ? (J[0] + J[1]) / 2 : (this.Z0 + this.Z1) / 2, x0 = J ? this.airX : this.X1, x1 = x0 + 150, z0 = cz - len / 2, z1 = cz + len / 2, rx = x1 - 26, pl = this.geo('plain'), N = this.geo('neon'), S = this.geo('sign'), col = '#5ad1ff', mk = this.geo('mark')
    this.geo('road').flat(x0, x1, z0, z1, J ? 0.012 : 0, [0.82, 0.82, 0.86], [0, 0, 15, len / 10]); mk.flat(rx - 16.4, rx - 16, z0 + 6, z1 - 6, 0.03, [0.9, 0.9, 0.86]); mk.flat(rx + 16, rx + 16.4, z0 + 6, z1 - 6, 0.03, [0.9, 0.9, 0.86]); for (let z = z0 + 40; z < z1 - 40; z += 26) mk.flat(rx - 0.4, rx + 0.4, z, z + 14, 0.03, [0.9, 0.9, 0.86]); for (const e of [z0 + 12, z1 - 34]) for (let i = 0; i < 8; i++) mk.flat(rx - 14 + i * 3.7, rx - 12 + i * 3.7, e, e + 22, 0.03, [0.9, 0.9, 0.86]); for (let z = z0 + 10; z < z1 - 8; z += 24) for (const s of [-1, 1]) { N.box(rx + s * 18 - 0.16, rx + s * 18 + 0.16, 0, 0.3, z - 0.16, z + 0.16, rgb(z < z0 + 40 ? '#3dff7a' : z > z1 - 40 ? '#ff3b30' : '#ffe2a0', 2.6)) } for (const s of [-1, 1]) mk.flat(rx - 60 + s * 0.3 - 0.15, rx - 60 + s * 0.3 + 0.15, cz - 110, cz + 110, 0.03, [0.85, 0.7, 0.12])
    // terminal, tower and hangar
    const T0 = x0 + 20; this.tower(T0, T0 + 20, cz - 34, cz + 34, 9, 'glass', [0.9, 0.95, 1], 0, col); const uv = this.atlas.neon('McCARRY-ON AIRPORT', col, 'YOUR BAGS ARE SOMEWHERE'); S.sign(T0 - 0.25, 11.6, cz, 30, 7.5, -1, 0, uv, [1.9, 1.9, 1.9]); S.sign(T0 + 20.25, 11.6, cz, 30, 7.5, 1, 0, uv, [1.9, 1.9, 1.9]); pl.box(T0 + 8, T0 + 12, 9, 15, cz - 16, cz + 16, [0.08, 0.08, 0.1]); pl.box(T0 + 4, T0 + 10, 0, 30, cz + 52, cz + 58, [0.75, 0.75, 0.78]); this.geo('black').box(T0 + 1.5, T0 + 12.5, 30, 35, cz + 49.5, cz + 60.5, [0.05, 0.08, 0.1]); pl.box(T0 + 1, T0 + 13, 35, 35.8, cz + 49, cz + 61, [0.8, 0.8, 0.82]); N.box(T0 + 1.2, T0 + 12.8, 30, 30.2, cz + 49.2, cz + 60.8, rgb(col, 2)); this.solid(T0 + 4, T0 + 10, cz + 52, cz + 58, 0, 36); this.beacon(T0 + 7, 38, cz + 55)
    const hz = cz - 78; pl.box(T0, T0 + 26, 0, 11, hz - 18, hz - 17, [0.42, 0.45, 0.5]); pl.box(T0, T0 + 26, 0, 11, hz + 17, hz + 18, [0.42, 0.45, 0.5]); pl.box(T0, T0 + 1, 0, 11, hz - 17, hz + 17, [0.38, 0.4, 0.46]); pl.box(T0 - 0.5, T0 + 26.5, 11, 12, hz - 18.5, hz + 18.5, [0.3, 0.32, 0.38]); this.solid(T0, T0 + 26, hz - 18, hz - 17, 0, 12); this.solid(T0, T0 + 26, hz + 17, hz + 18, 0, 12, false); this.solid(T0, T0 + 1, hz - 17, hz + 17, 0, 12); this.solid(T0, T0 + 26, hz - 18, hz + 18, 11, 12, false); S.sign(T0 + 26.6, 10, hz, 16, 4, 1, 0, this.atlas.neon('HANGAR 19½', '#ffb52d', 'NO ALIENS. STOP ASKING.'), [1.8, 1.8, 1.8]); for (const z of [-9, 0, 9]) N.box(T0 + 4, T0 + 22, 10.7, 10.85, hz + z - 0.2, hz + z + 0.2, [2.2, 2.1, 1.8]); this.glows.push({ x: T0 + 14, z: hz, c: '#ffe2b0', s: 30 }, { x: T0 - 8, z: cz, c: col, s: 34 }, { x: T0 + 30, z: cz, c: col, s: 34 }); for (let z = cz - 100; z < cz + 100; z += 36) this.lamps.push(new THREE.Vector3(T0 + 30, 7, z))
    this.air = { x0, x1, z0, z1, rx, gate: { x: x0 + 8, z: cz }, stands: [{ x: T0 + 44, z: cz - 12, h: Math.PI / 2, t: 'plane' }, { x: T0 + 44, z: cz + 8, h: Math.PI / 2, t: 'plane' }, { x: T0 + 44, z: cz + 32, h: Math.PI / 2, t: 'jet' }, { x: T0 + 15, z: hz, h: Math.PI / 2, t: 'plane' }] }
  }
  private nightclub(b: Block) {
    const N = this.geo('neon'), S = this.geo('sign'), pl = this.geo('plain'), x0 = b.x0 + 6, x1 = b.x1 - 6, cz = (b.z0 + b.z1) / 2, V = (b.z1 - b.z0) / 2 - 8, fx = x0 + 9, col = '#ff4aa0'; this.geo('road').flat(x0, fx, cz - V, cz + V, 0.18, [0.7, 0.6, 0.75], [0, 0, 1, 5]); pl.box(fx, x1, 0, 12, cz - V, cz + V, [0.1, 0.03, 0.12]); this.solid(fx, x1, cz - V, cz + V, 0, 12)
    for (let i = 0; i < 9; i++) { const z = cz - V + 1 + i * (V * 2 - 2) / 8; N.box(fx - 0.2, fx, 0.2, 11.6, z - 0.09, z + 0.09, rgb(i % 2 ? '#8a3dff' : col, 2.4)) } N.box(fx - 0.3, fx, 11.8, 12.1, cz - V, cz + V, rgb(col, 2.8)); const uv = this.atlas.neon('THE VELVET CACTUS', col, 'NIGHT CLUB · 21 AND OVER'); S.sign(fx - 0.35, 8.2, cz, 24, 6, -1, 0, uv, [1.9, 1.9, 1.9]); S.sign(fx - 0.35, 3.5, cz, 4.4, 1.1, -1, 0, this.atlas.neon('$50 COVER', '#ffe14a'), [1.8, 1.8, 1.8]); pl.box(fx - 0.25, fx, 0, 2.8, cz - 1.7, cz + 1.7, [0.35, 0.02, 0.08]); this.geo('dirt').flat(x0 + 1, fx, cz - 1.3, cz + 1.3, 0.2, [0.75, 0.02, 0.05], [0, 0, 1, 1])
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = fx - 1.6 - i * 2, z = cz + s * 1.9; pl.add(new THREE.CylinderGeometry(0.05, 0.13, 1, 10), mat(x, 0.65, z), [0.95, 0.7, 0.25]); this.hash.post({ x, z, r: 0.12 }) } const cx = (fx + x1) / 2, g = rgb('#3dff7a', 2.2); for (const p of [[[0, 0], [0, 13]], [[0, 4], [4.4, 4.3], [4.8, 6], [4.8, 9]], [[0, 6], [-4, 6.3], [-4.4, 7.5], [-4.4, 10.5]]]) N.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(0, q[1], q[0]))), 24, 0.28, 6), mat(cx - 12, 12, cz), g); this.glows.push({ x: fx - 5, z: cz, c: col, s: 26 }, { x: fx - 5, z: cz - V * 0.7, c: '#8a3dff', s: 20 }, { x: fx - 5, z: cz + V * 0.7, c: '#8a3dff', s: 20 }); this.club = { x: fx - 1.6, z: cz, nx: -1, nz: 0, name: 'THE VELVET CACTUS', col }
    this.valet.push({ x: x0 + 3.5, z: cz - V * 0.6, h: 0 }, { x: x0 + 3.5, z: cz + V * 0.6, h: Math.PI })
  }
  /** The Fluxor: a three-sided black glass pyramid, guarded by a sphinx that is part cat, part giraffe, part management. */
  private fluxor(b: Block, dir: number, name: string) {
    const fx = dir > 0 ? b.x1 - 6 : b.x0 + 6, D = b.x1 - b.x0 - 12, V = (b.z1 - b.z0) / 2 - 6, cz = (b.z0 + b.z1) / 2, X = (u: number) => fx - dir * u, pl = this.geo('plain'), N = this.geo('neon'), K = this.geo('black'), col = '#ffc93d', U = 27, L = D - U - 1, W2 = V - 1, H = 56, AU = U + L / 3
    const xb = (g: Geo, u0: number, u1: number, y0: number, y1: number, v0: number, v1: number, c: RGB) => g.box(Math.min(X(u0), X(u1)), Math.max(X(u0), X(u1)), y0, y1, cz + v0, cz + v1, c); this.geo('road').flat(Math.min(X(0), X(D)), Math.max(X(0), X(D)), cz - V, cz + V, 0.18, [0.95, 0.85, 0.7], [0, 0, 7, 6])
    // three faces meeting over the middle of a triangular base
    const at = (k: number, i: number): [number, number, number] => { const p = [[U, -W2], [U, W2], [U + L, 0]][i % 3], u = p[0] + (AU - p[0]) * k, v = p[1] * (1 - k); return [X(u), 0.15 + H * k, cz + v] }, apex = at(1, 0), mid = new THREE.Vector3(X(AU), H * 0.25, cz)
    const tri = (a: number[], c: number[], d: number[]) => { const A = new THREE.Vector3(...a as [number, number, number]), B = new THREE.Vector3(...c as [number, number, number]), C = new THREE.Vector3(...d as [number, number, number]), n = B.clone().sub(A).cross(C.clone().sub(A)), g = new THREE.BufferGeometry(); const flip = n.dot(A.clone().sub(mid)) < 0, q = flip ? [A, C, B] : [A, B, C]; g.setAttribute('position', new THREE.Float32BufferAttribute(q.flatMap(w => w.toArray()), 3)); g.computeVertexNormals(); K.add(g, null, [0.022, 0.022, 0.032]) }
    for (let i = 0; i < 3; i++) tri(at(0, i), at(0, i + 1), apex)
    const bar = (a: number[], c: number[], w: number, k: RGB) => { const A = new THREE.Vector3(a[0], a[1], a[2]), B = new THREE.Vector3(c[0], c[1], c[2]), d = B.clone().sub(A), l = d.length(); N.add(new THREE.CylinderGeometry(w, w, l, 6), new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)), k) }
    for (let i = 0; i < 3; i++) { bar(at(0, i), apex, 0.22, rgb(col, 3)); for (let k = 1; k < 13; k++) bar(at(k / 13, i), at(k / 13, i + 1), 0.05, rgb('#6fb0ff', 0.5)) } N.add(new THREE.OctahedronGeometry(1.6), mat(apex[0], apex[1] + 1.4, apex[2]), rgb('#fff0b0', 3)); this.beacon(apex[0], apex[1] + 4, apex[2])
    for (let y = 0; y < 7; y++) for (let s = 0; s < 9; s++) { const k = y / 7, u0 = U + (AU - U) * k, l = L * (1 - k), a = u0 + l * s / 9, e = u0 + l * (s + 1) / 9, w = W2 * (1 - k) * (1 - (s + 0.5) / 9); this.solid(Math.min(X(a), X(e)), Math.max(X(a), X(e)), cz - w, cz + w, y * H / 7, (y + 1) * H / 7, y === 0) }
    // the way in
    xb(pl, U - 3.5, U + 5, 0, 6.4, -4, 4, [0.045, 0.045, 0.055]); this.solid(Math.min(X(U - 3.5), X(U + 5)), Math.max(X(U - 3.5), X(U + 5)), cz - 4, cz + 4, 0, 6.4, false); const f = X(U - 3.5) + dir * 0.08; for (const v of [-2.3, 2.3]) xb(N, U - 3.75, U - 3.5, 0.15, 4.4, v - 0.12, v + 0.12, rgb(col, 2.6)); xb(N, U - 3.75, U - 3.5, 4.3, 4.5, -2.4, 2.4, rgb(col, 2.6)); this.geo('store').sign(f, 1.9, cz, 4.2, 3.4, dir, 0, [0, 0.625, 0.2, 0.75], [1.2, 1, 0.7]); this.geo('sign').sign(f + dir * 0.1, 5.4, cz, 6.4, 1.6, dir, 0, this.atlas.neon(name, col, 'PLEASE DO NOT CLIMB THE PYRAMID'), [1.9, 1.9, 1.9]); const dx = X(U - 5.6); this.casinos.push({ x: dx, z: cz, nx: dir, nz: 0, name, col }); this.fronts.push({ x: dx, z: cz, nx: dir, nz: 0, y: 0.17 })
    // the sphinx: walk between its legs to reach the door
    const S0 = mat(X(12.5), 0.15, cz, dir * Math.PI / 2), A = this.geo('plain'), put = (g: THREE.BufferGeometry, m: THREE.Matrix4 | null, c: RGB | null) => { if (m) g.applyMatrix4(m); A.add(g, S0, c) }, sand: RGB = [0.8, 0.56, 0.26], dark: RGB = [0.36, 0.19, 0.07], cream: RGB = [0.95, 0.8, 0.5]
    const tabby = (x: number, y: number, z: number, a: number): RGB => (-Math.cos(a) > 0.6 ? cream : Math.sin(z * 2.6 + Math.sin(a * 2) * 1.1 + Math.abs(x)) > 0.62 ? dark : sand), spot = (x: number, _y: number, z: number, a: number): RGB => (Math.sin(z * 2.9 + Math.sin(a * 3) * 0.9) * Math.cos(a * 3 + Math.floor(z * 0.92) * 1.7) > -0.12 ? [0.5, 0.24, 0.07] : cream)
    put(loft([[-7.6, 7.6, 0.2, 0.2], [-7.2, 7.6, 1.9, 1.7], [-4.6, 7.7, 2.9, 2.5], [0, 7.4, 2.6, 2.1], [4, 7.7, 2.9, 2.5], [6.8, 8.2, 1.9, 1.9], [7.6, 8.3, 0.2, 0.2]], tabby, 34, 10), null, null)
    for (const [x, z] of [[3, 5], [-3, 5], [3, -5.2], [-3, -5.2]]) { put(loft([[0, 0, 1.45, 1.7], [2.2, 0, 1, 1.15], [4.4, 0.1, 0.72, 0.78], [6.6, 0, 0.75, 0.82], [7, 0, 0.8, 0.9], [7.15, 0, 0.1, 0.1]], (_x, _y, k) => (Math.sin(k * 3.1) > 0.55 && k < 5.4 ? dark : k > 6 ? cream : sand), 20, 6), mat(x, 7.3, z, 0, 1, 1, 1, Math.PI / 2), null); put(new THREE.SphereGeometry(1, 16, 10), mat(x, 0.5, z + 0.6, 0, 1.05, 0.62, 1.45), cream); for (const q of [-0.45, 0, 0.45]) put(new THREE.BoxGeometry(0.06, 0.4, 0.5), mat(x + q, 0.55, z + 1.85), dark); const c = new THREE.Vector3(x, 0, z).applyMatrix4(S0); this.hash.post({ x: c.x, z: c.z, r: 1.05 }) }
    this.hash.box({ x0: X(12.5) - 8, x1: X(12.5) + 8, z0: cz - 3, z1: cz + 3, y0: 5.4, y1: 10.2 }); put(loft([[0, 0, 0.42, 0.42], [-2.4, 2.4, 0.36, 0.36], [-3.4, 6, 0.32, 0.32], [-2, 9, 0.32, 0.32], [-0.4, 9.2, 0.05, 0.05]], tabby, 14, 8), mat(0, 8.4, -7), null)
    put(loft([[0, 0, 1.7, 1.75], [2.5, 0, 1.15, 1.2], [6, 0, 0.92, 0.96], [10, 0, 0.82, 0.86], [13.2, 0, 0.8, 0.85]], spot, 30, 12), mat(0, 8.6, 5.8, 0, 1, 1, 1, -1.28), null)
    // human head, striped headcloth, tired eyes
    const h = (g: THREE.BufferGeometry, x: number, y: number, z: number, sx: number, sy: number, sz: number, c: RGB, rx = 0, rz = 0) => put(g, mat(x, 22.7 + y, 10 + z, 0, sx, sy, sz, rx, rz), c), skin: RGB = [0.74, 0.46, 0.24], ball = () => new THREE.SphereGeometry(1, 22, 16), gold: RGB = [1.1, 0.72, 0.12], blue: RGB = [0.05, 0.16, 0.5]
    h(ball(), 0, 0, 0, 1.55, 2, 1.65, skin); h(ball(), 0, -1.35, 0.55, 0.95, 0.75, 1, skin); h(new THREE.ConeGeometry(0.34, 1.1, 10), 0, -0.05, 1.72, 1, 1, 0.8, skin, -0.2); for (const q of [-1, 1]) { h(ball(), q * 0.58, 0.42, 1.36, 0.36, 0.2, 0.18, [1, 1, 0.95]); h(ball(), q * 0.56, 0.4, 1.5, 0.14, 0.16, 0.08, [0.02, 0.02, 0.02]); h(ball(), q * 0.58, 0.54, 1.41, 0.4, 0.13, 0.18, skin); h(new THREE.BoxGeometry(0.85, 0.12, 0.12), q * 0.6, 0.82, 1.42, 1, 1, 1, [0.03, 0.03, 0.05], 0, q * -0.14); h(new THREE.BoxGeometry(0.6, 0.08, 0.1), q * 1.12, 0.36, 1.12, 1, 1, 1, [0.03, 0.03, 0.05]); h(ball(), q * 1.52, 0, 0.1, 0.16, 0.42, 0.28, skin) } h(ball(), 0, -0.88, 1.46, 0.55, 0.12, 0.16, [0.55, 0.14, 0.12]); h(ball(), 0, -1.06, 1.42, 0.48, 0.13, 0.16, [0.62, 0.18, 0.15])
    for (let i = 0; i < 9; i++) { const t = i / 8; h(new THREE.TorusGeometry(1.62 + t * 0.12, 0.2, 7, 24, Math.PI), 0, 0.55, 0.85 - t * 2.1, 1.02, 1.05, 1, i % 2 ? blue : gold) } for (const q of [-1, 1]) for (let i = 0; i < 9; i++) h(new THREE.BoxGeometry(0.95, 0.42, 1.5 - i * 0.06), q * (1.72 + i * 0.05), 0.5 - i * 0.4, -0.35, 1, 1, 1, i % 2 ? blue : gold); h(new THREE.CylinderGeometry(0.2, 0.32, 1.3, 10), 0, -2.3, 1.35, 1, 1, 1, blue, 0.12); h(new THREE.ConeGeometry(0.2, 0.9, 8), 0, 2.45, 0.95, 1, 1, 1, gold)
    // sign, torches, palms
    const uv = this.atlas.neon(name, col, 'NOW WITH 25% FEWER SIDES'), mx = X(2), mz = cz + V - 7; pl.box(mx - 1, mx + 1, 0, 26, mz - 6.5, mz + 6.5, [0.05, 0.05, 0.06]); this.solid(mx - 1, mx + 1, mz - 6.5, mz + 6.5, 0, 26); for (const s of [1, -1]) { this.geo('sign').sign(mx + s * 1.05, 21.5, mz, 12.6, 5, s, 0, uv, [2, 2, 2]); this.geo('ads').sign(mx + s * 1.05, 14, mz, 11, 6, s, 0, this.ads.i < 8 ? this.ads.ad(...ADS[this.ads.i]) : this.ads.slot().uv, [1.2, 1.2, 1.2]); for (const y of [18.3, 25]) this.geo('chase').sign(mx + s * 1.07, y, mz, 13, 0.7, s, 0, [0, 0, 4, 1], [2.2, 1.8, 1.3]) }
    for (const u of [3, 9, 15.5, 20.5]) for (const s of [-1, 1]) { const x = X(u), z = cz + s * 5.6; pl.add(new THREE.CylinderGeometry(0.4, 0.22, 1.5, 10), mat(x, 0.9, z), [0.7, 0.5, 0.2]); N.add(new THREE.ConeGeometry(0.3, 0.9, 8), mat(x, 2.05, z), rgb('#ff8a1f', 3.2)); this.hash.post({ x, z, r: 0.4 }); this.glows.push({ x, z, c: '#ff9a3d', s: 9 }) } for (const u of [6, 16]) this.glows.push({ x: X(u), z: cz, c: '#ffb84d', s: 26 }); for (const s of [-1, 1]) for (const u of [10, 20]) this.palms.push([X(u), cz + s * (V - (s > 0 ? 17 : 3)), 1.1, u])
    this.valet.push({ x: X(11), z: cz - V * 0.5, h: 0 }, { x: X(11), z: cz + V * 0.36, h: Math.PI }); this.clears.push({ x: X(0), z: cz, r: 14 })
  }
  /** Freeman Street: a lit-up alley off the Strip with the Golden Nougat at the far end. */
  private freeman(b: Block) {
    const x0 = b.x0 + 6, x1 = b.x1 - 6, z0 = b.z0 + 6, z1 = b.z1 - 6, cz = (b.z0 + b.z1) / 2, E = x1 - 26, A = 7, pl = this.geo('plain'), N = this.geo('neon'), S = this.geo('sign'), col = '#ffc21a'; this.geo('pave').flat(x0, E, cz - A, cz + A, 0.19, [1.05, 0.95, 1.05], [0, 0, 8, 2])
    const names = ['PAWN YOUR PANTS', 'SOCKS & SHOTS', 'ELVIS-ISH PHOTOS', '99¢ DIGNITY', 'ZIP LINE (CLOSED)', 'HOT DOG PROPHET', 'WEDDINGS TO GO', 'DEEP FRIED EVERYTHING'], cs = NEON; let k = 0
    for (const s of [-1, 1]) { let x = x0; for (let i = 0; i < 4; i++) { const w = (E - x0 - 2) / 4, h = 10 + ((i * 7 + (s > 0 ? 3 : 0)) % 5) * 1.6, f = cz + s * A, bz = s < 0 ? z0 : z1; this.tower(x, x + w - 0.3, Math.min(f, bz), Math.max(f, bz), h, i % 2 ? 'brick' : 'conc', [0.8, 0.7, 0.75], 0, cs[(i + (s > 0 ? 3 : 0)) % 6]); const c = cs[k % 6]; S.sign(x + w / 2, 5.4, f - s * 0.12, w * 0.86, w * 0.215, 0, -s, this.atlas.neon(names[k++], c), [1.9, 1.9, 1.9]); this.geo('store').sign(x + w / 2, 1.8, f - s * 0.08, w * 0.8, 2.8, 0, -s, [(k * 0.13) % 1, (k % 8) / 8, (k * 0.13) % 1 + 0.5, (k % 8) / 8 + 0.125], [1.1, 1.1, 1.1]); this.glows.push({ x: x + w / 2, z: f - s * 3, c, s: 14 }); for (const y of [3.5, 7.6]) N.box(x + 0.2, x + w - 0.5, y, y + 0.1, f - s * 0.14 - 0.05, f - s * 0.14 + 0.05, rgb(c, 2.4)); x += w } this.fronts.push({ x: x0 + 20, z: cz + s * (A - 1.8), nx: 0, nz: -s, y: 0.17 }) }
    const t = canopy(), len = E - x0, g = new THREE.CylinderGeometry(A + 0.2, A + 0.2, len, 24, 1, true, -Math.PI / 2, Math.PI), M = new THREE.Mesh(g.rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, color: new THREE.Color(1.2, 1.2, 1.2) })); M.rotation.x = -Math.PI / 2; M.position.set((x0 + E) / 2, 9, cz); t.repeat.set(1, 3); this.group.add(M); this.disposables.push(t); this.anim.push(q => { t.offset.y = q * 0.09; t.offset.x = Math.sin(q * 0.3) * 0.3 }); for (let x = x0; x <= E; x += 8) for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI; N.add(new THREE.SphereGeometry(0.13, 6, 5), mat(x, 9 + Math.sin(a) * (A - 0.1), cz + Math.cos(a) * (A - 0.1)), [3, 2.4, 1.3]) }
    // gateway sign over the sidewalk end
    for (const s of [-1, 1]) { pl.box(x0 - 1.4, x0 - 0.8, 0, 10, cz + s * A - 0.3, cz + s * A + 0.3, [0.2, 0.15, 0.2]); this.hash.post({ x: x0 - 1.1, z: cz + s * A, r: 0.45 }) } const arch = this.atlas.neon('FREEMAN STREET', '#ff4a8d', 'IT IS TECHNICALLY AN ALLEY'); pl.box(x0 - 1.5, x0 - 0.7, 8.4, 13.2, cz - 9, cz + 9, [0.05, 0.03, 0.07]); S.sign(x0 - 1.56, 10.8, cz, 17.6, 4.4, -1, 0, arch, [2.1, 2.1, 2.1]); S.sign(x0 - 0.64, 10.8, cz, 17.6, 4.4, 1, 0, arch, [1.8, 1.8, 1.8]); for (const y of [8.4, 13.1]) this.geo('chase').sign(x0 - 1.6, y, cz, 18, 0.6, -1, 0, [0, 0, 6, 1], [2.3, 1.9, 1.3])
    // the Golden Nougat
    this.tower(E, x1, z0, z1, 34, 'hotel', [1.25, 0.9, 0.34], 0, col); const f = E - 0.12, name = 'GOLDEN NOUGAT'; S.sign(f, 6.4, cz, 12.6, 3.15, -1, 0, this.atlas.neon(name, col, 'CHEWY SINCE 1946'), [2, 2, 2]); S.sign(f, 26, cz, 34, 8.5, -1, 0, this.atlas.neon(name, col, 'CHEWY SINCE 1946'), [1.8, 1.8, 1.8]); this.geo('store').sign(f, 1.9, cz, 12, 3.3, -1, 0, [0, 0.625, 0.5, 0.75], [1.25, 1.05, 0.7]); for (const v of [-1.9, 1.9]) N.box(E - 0.3, E - 0.1, 0.15, 3.7, cz + v - 0.1, cz + v + 0.1, rgb(col, 2.8)); S.sign(E - 0.25, 3.9, cz, 3.4, 0.85, -1, 0, this.atlas.neon('ENTER', '#ffe9b0'), [1.8, 1.8, 1.8]); pl.box(E - 0.2, E - 0.13, 0.15, 3.2, cz - 0.05, cz + 0.05, [0.05, 0.04, 0.04]); for (const s of [-1, 1]) this.geo('chase').sign(f - 0.05, 8.4, cz + s * 0.01, 13, 0.5, -1, 0, [0, 0, 4, 1], [1.2, 1, 0.7])
    const bar = mat((E + x1) / 2, 40.5, cz, 0.35, 1, 1, 1, 0, 0.16), P = (gg: THREE.BufferGeometry, m: THREE.Matrix4, c: RGB) => pl.add(gg, bar.clone().multiply(m), c); P(new THREE.BoxGeometry(8, 7, 17), mat(0, 0, 7), [1.1, 0.7, 0.08]); for (let i = 0; i < 6; i++) P(new THREE.BoxGeometry(8.3, 7.3, 0.35), mat(0, 0, 0 + i * 2.7), [0.75, 0.42, 0.03]); P(new THREE.BoxGeometry(7.4, 6.4, 13), mat(0, 0, -8), [0.95, 0.9, 0.78]); for (let i = 0; i < 26; i++) { const a = (i * 0.618) % 1, q = (i * 0.383) % 1, fc = i % 3; P(new THREE.SphereGeometry(0.6, 8, 6), mat(fc === 0 ? 3.75 : fc === 1 ? -3.75 : (a - 0.5) * 6, fc < 2 ? (a - 0.5) * 5 : 3.2, -2.5 - q * 11, i, 1, 0.8, 1.3), [0.5, 0.27, 0.1]) }
    this.casinos.push({ x: E - 2.4, z: cz, nx: -1, nz: 0, name, col }); this.fronts.push({ x: E - 2.4, z: cz, nx: -1, nz: 0, y: 0.17 }); this.glows.push({ x: E - 5, z: cz, c: col, s: 18 }, { x: x0 - 4, z: cz, c: '#ff4a8d', s: 22 }); this.clears.push({ x: b.x0 + 2, z: cz, r: 12 })
  }
  private casino(b: Block) {
    const { r } = this, dir = b.i < this.cfg.mainI ? 1 : -1, I = 6, D = b.x1 - b.x0 - I * 2, V = (b.z1 - b.z0) / 2 - I, cz = (b.z0 + b.z1) / 2, fx = dir > 0 ? b.x1 - I : b.x0 + I
    const n = this.casinoN++ % (this.cfg.kind === 'strip' ? 10 : 9), name = CASINOS[n], col = n === 9 ? '#8fb4ff' : NEON[n % 6], X = (u: number) => fx - dir * u
    const bx = (kind: string, u0: number, u1: number, v0: number, v1: number, y0: number, y1: number, c: RGB, neon = '') => this.tower(Math.min(X(u0), X(u1)), Math.max(X(u0), X(u1)), cz + v0, cz + v1, y1, kind, c, y0, neon)
    const pl = this.geo('plain'), N = this.geo('neon'), ch = this.geo('chase')
    if (name === 'THE FLUXOR') return this.fluxor(b, dir, name)
    const T = Math.min(26, D * 0.32), mz0 = cz + (r() < 0.5 ? -1 : 1) * (V - 7)
    this.geo('road').flat(Math.min(X(0), X(T)), Math.max(X(0), X(T)), cz - V, cz + V, 0.18, [1, 0.95, 0.95], [0, 0, 2, 5])
    // podium
    const pod: RGB = [0.62, 0.5, 0.42]; bx('hotel', T, D, -V, V, 0, 11, pod)
    const face = X(T) + dir * 0.12
    for (const y of [3.7, 10.4]) { const s = y === 3.7 ? 6 : 0.5, a = X(T), c = a + dir * s; pl.box(Math.min(a, c), Math.max(a, c), y, y + 0.5, cz - V, cz + V, [0.25, 0.18, 0.12]); ch.sign(c + dir * 0.06, y + 0.25, cz, V * 2, 0.6, dir, 0, [0, 0, V, 1], [2, 1.7, 1.2]) }
    this.geo('store').sign(face, 1.9, cz, V * 1.5, 3.3, dir, 0, [0, 0.625, V * 1.5 / 24, 0.75], [1.25, 1.1, 0.9]); for (const v of [-V * 0.6, 0, V * 0.6]) this.glows.push({ x: X(T) + dir * 5, z: cz + v, c: '#ffb868', s: 19 }); this.glows.push({ x: X(2), z: mz0, c: col, s: 30 })
    for (let v = -V + 3; v < V; v += 6) { const c = X(T) + dir * 5; pl.add(new THREE.CylinderGeometry(0.35, 0.4, 3.6, 10), mat(c, 1.9, cz + v), [0.8, 0.65, 0.4]); this.hash.post({ x: c, z: cz + v, r: 0.4 }) }
    this.fronts.push({ x: X(T) + dir * 2.5, z: cz, nx: dir, nz: 0, y: 0.17 })
    this.casinos.push({ x: X(T) + dir * 2.5, z: cz, nx: dir, nz: 0, name, col }); this.valet.push({ x: X(T * 0.42), z: cz - V * 0.32, h: 0 }, { x: X(T * 0.42), z: cz + V * 0.32, h: Math.PI }, { x: X(T * 0.42), z: cz + V * 0.72, h: 0 }, { x: X(T * 0.42), z: cz - V * 0.72, h: Math.PI }); { const f0 = face + dir * 0.05; for (const v of [-1.9, 1.9]) N.box(Math.min(f0, f0 + dir * 0.15), Math.max(f0, f0 + dir * 0.15), 0.15, 3.5, cz + v - 0.1, cz + v + 0.1, rgb(col, 2.6)); this.geo('sign').sign(f0 + dir * 0.1, 3.05, cz, 3.4, 0.85, dir, 0, this.atlas.neon('ENTER', '#ffe9b0'), [1.8, 1.8, 1.8]); pl.box(Math.min(f0, f0 + dir * 0.06), Math.max(f0, f0 + dir * 0.06), 0.15, 2.6, cz - 0.05, cz + 0.05, [0.05, 0.04, 0.04]) }
    // marquee
    const uv = this.atlas.neon(name, col, ['CASINO · BUFFET · REGRET', 'WHERE THE CARPET WINS', '9,000 ROOMS · 2 EXITS', 'NOW 40% LESS HAUNTED'][n % 4]), mz = mz0, mx = X(2)
    pl.box(mx - 1, mx + 1, 0, 26, mz - 6.5, mz + 6.5, [0.08, 0.06, 0.1]); this.solid(mx - 1, mx + 1, mz - 6.5, mz + 6.5, 0, 26)
    for (const s of [1, -1]) { this.geo('sign').sign(mx, 21, mz + s * 6.55, 1.8, 7, 0, s, uv, [0.5, 0.5, 0.5]); this.geo('sign').sign(mx + s * 1.05, 21.5, mz, 12.6, 5, s, 0, uv, [2, 2, 2]); this.geo('ads').sign(mx + s * 1.05, 14, mz, 11, 6, s, 0, this.ads.i < 8 ? this.ads.ad(...ADS[this.ads.i]) : this.ads.slot().uv, [1.2, 1.2, 1.2]) }
    for (const y of [18.3, 25]) for (const s of [1, -1]) ch.sign(mx + s * 1.07, y, mz, 13, 0.7, s, 0, [0, 0, 4, 1], [2.2, 1.8, 1.3])
    this.geo('sign').sign(face, 7.2, cz, 24, 5.6, dir, 0, uv, [1.8, 1.8, 1.8])
    const mid = T + (D - T) / 2, top = 11, cx = X(mid), roof = (y: number, u = mid, v = 0) => this.roofs.push({ x: X(u), z: cz + v, nx: dir, nz: 0, y })
    const lathe = (pts: [number, number][], m: string, c: RGB, x = cx, z = cz, y = top, seg = 28) => this.geo(m).add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), mat(x, y, z), c)
    const h = 55 + r() * 45
    switch (name) {
      case 'THE SPLAT': {
        lathe([[7, 0], [4, 40], [3.4, 120], [6, 128], [13, 134], [14, 139], [12, 143], [5, 146], [3, 150], [0.6, 158], [0.3, 185]], 'plain', [0.75, 0.73, 0.7]); lathe([[14.2, 135.5], [14.6, 138.5]], 'neon', rgb('#7ae4ff', 2.2)); lathe([[12.6, 142.6], [12.3, 143.2]], 'neon', rgb(col, 3)); for (let i = 1; i < 6; i++) lathe([[7 - i * 0.5, i * 20], [6.9 - i * 0.5, i * 20 + 0.7]], 'neon', rgb('#ff5a9d', 2.4)); this.solid(cx - 4, cx + 4, cz - 4, cz + 4, 11, 145); this.solid(cx - 10, cx + 10, cz - 10, cz + 10, 145, 154, false); roof(154); pl.flat(cx - 10, cx + 10, cz - 10, cz + 10, 154, [0.2, 0.2, 0.22]); this.beacon(cx, 197, cz); break
      }
      case 'SEIZERS PALACE': { const s = Math.min(V - 2, (D - T) / 2 - 1); for (let i = 0; i < 6; i++) { const q = s * (1 - i * 0.15), y = 11 + i * 8; this.tower(cx - q, cx + q, cz - q, cz + q, y + 8, 'hotel', [1, 0.78, 0.35], y); const c = rgb('#ffb02e', 2.2); N.box(cx - q - 0.1, cx + q + 0.1, y + 7.7, y + 8, cz + q, cz + q + 0.2, c); N.box(cx - q - 0.1, cx + q + 0.1, y + 7.7, y + 8, cz - q - 0.2, cz - q, c); N.box(cx + q, cx + q + 0.2, y + 7.7, y + 8, cz - q, cz + q, c); N.box(cx - q - 0.2, cx - q, y + 7.7, y + 8, cz - q, cz + q, c) } roof(59); break }
      case 'CIRCUS CIRCUITS': { for (const [u, v, s] of [[mid, 0, 1], [mid + 4, V * 0.62, 0.55], [mid + 4, -V * 0.62, 0.55]]) for (let i = 0; i < 16; i++) { const g = new THREE.ConeGeometry(18 * s, 20 * s, 2, 1, true, i * Math.PI / 8, Math.PI / 8); pl.add(g, mat(X(u), top + 16 * s, cz + v), i % 2 ? [0.95, 0.92, 0.85] : [0.8, 0.07, 0.1]) } for (const [v, s] of [[0, 1], [V * 0.62, 0.55], [-V * 0.62, 0.55]]) { lathe([[18 * s, 0], [18 * s, 6 * s]], 'plain', [0.85, 0.75, 0.5], X(v ? mid + 4 : mid), cz + v); lathe([[18.3 * s, 6 * s], [18.3 * s, 6 * s + 0.5]], 'neon', rgb('#ffd24a', 2.4), X(v ? mid + 4 : mid), cz + v) } this.solid(cx - 13, cx + 13, cz - 13, cz + 13, 11, 27); bx('hotel', D - 12, D, -V, V, 11, 46, [0.9, 0.5, 0.6], '#ff4a5e'); roof(46, D - 6); break }
      case 'THE GARAGE': { lathe([[24, 0], [18, 9], [12, 20], [7, 30], [5.5, 34], [4, 31]], 'dirt', [0.36, 0.25, 0.24], cx, cz, top, 14); lathe([[4.6, 31.5], [0, 32]], 'neon', rgb('#ff5a14', 4)); for (let i = 0; i < 6; i++) { const a = i * 1.05 + r(); for (let j = 0; j < 9; j++) { const R = 5.8 + j * 2, y = top + 32.5 - j * 3.5, A = a + Math.sin(j) * 0.13; N.box(cx + Math.cos(A) * R - 0.7, cx + Math.cos(A) * R + 0.7, y - 2.2, y + 1.4, cz + Math.sin(A) * R - 0.7, cz + Math.sin(A) * R + 0.7, rgb(j % 2 ? '#ff4a10' : '#ff8a1f', 2.6)) } } this.solid(cx - 11, cx + 11, cz - 11, cz + 11, 11, 40); this.fire(cx, top + 32, cz); bx('hotel', D - 11, D, -V, V, 11, 62, [0.8, 0.5, 0.4], '#ff5a2d'); roof(62, D - 5.5); break }
      case 'BELLAGI-NO': {
        bx('hotel', D - 15, D, -V, V, 11, h + 15, [1, 0.85, 0.62], '#ffcf7a'); bx('hotel', D - 28, D - 15, -9, 9, 11, h + 15, [1, 0.85, 0.62]); roof(h + 15, D - 7)
        const u0 = 6, u1 = T - 7.5, a = Math.min(X(u0), X(u1)), e = Math.max(X(u0), X(u1)), z0 = mz > cz ? cz - V + 1 : cz - 4, z1 = mz > cz ? cz + 4 : cz + V - 1; pl.box(a, e, 0, 0.75, z0, z1, [0.6, 0.55, 0.5]); this.geo('water').flat(a + 0.6, e - 0.6, z0 + 0.6, z1 - 0.6, 0.78, W, [0, 0, 3, 4]); this.solid(a, e, z0, z1, 0, 0.76, false); this.fountain((a + e) / 2, z0 + 3, z1 - 3); this.valet.splice(-4, 4); break
      }
      case 'OMG GRAND': { bx('glass', T + 6, T + 22, -V + 2, -V + 20, 11, h, [0.9, 0.8, 1], col); bx('glass', T + 6, T + 22, V - 20, V - 2, 11, h, [0.9, 0.8, 1], col); for (const s of [-1, 1]) { const y = h + 8, zz = cz + s * (V - 11), xx = X(T + 14); const m = mat(xx, y, zz, s * 0.6, 1); pl.add(new THREE.BoxGeometry(12, 12, 12), m, [0.85, 0.06, 0.12]); for (const [a, c, e, f] of [[0, 0, 6.05, 0], [3, 3, 6.05, 0], [-3, -3, 6.05, 0], [3, 3, 6.05, 1.57], [-3, -3, 6.05, 1.57], [0, 0, 6.05, -1.57], [3, -3, 6.05, 3.14], [-3, 3, 6.05, 3.14]]) N.add(new THREE.CircleGeometry(1.3, 18), m.clone().multiply(mat(0, 0, 0, f).multiply(mat(a, c, e))), [1.3, 1.3, 1.3]) } bx('glass', T + 9, T + 19, -V + 20, V - 20, h - 12, h - 5, [0.9, 0.8, 1]); roof(h - 5, T + 14); break }
      case 'THE FLAMIN-GOAT': { bx('conc', D - 14, D, -V, V, 11, h * 0.8, [0.95, 0.55, 0.62], '#ff5aa8'); roof(h * 0.8, D - 7); const xx = X(T + 6), tube = (p: number[][], c: string, k = 0.32, closed = false) => N.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(0, q[1], q[0])), closed, 'catmullrom', 0.35), 90, k, 6, closed), mat(xx, 11.5, cz), rgb(c, 2.8))
        // a neon goat, balanced on one leg like it saw a flamingo do it once
        tube([[-9, 17], [-10.5, 14], [-8, 11], [-2, 10], [4, 11], [6.5, 13.5], [8.5, 18], [11, 19.5], [14.5, 18.2], [15.4, 19.6], [12.5, 23], [9.5, 23.8], [7, 21.5], [4, 17.4], [-3, 18], [-7, 18.4]], '#ff4a9d', 0.34, true); tube([[1, 10.4], [1.4, 5], [0.6, 0.4], [2.4, 0]], '#ff8a3d'); tube([[-3, 10.2], [-1.4, 6.6], [1, 6]], '#ff8a3d'); tube([[9.6, 23.8], [8.8, 27.5], [5.2, 28.6], [3.6, 26.2]], '#ffd24a'); tube([[11.2, 23.4], [11.2, 27], [8.2, 29.6]], '#ffd24a'); tube([[13.6, 18], [13, 14.8], [12, 16.6]], '#fff0d0', 0.24); tube([[-9.6, 16.6], [-12.4, 18.8]], '#ff4a9d'); N.add(new THREE.SphereGeometry(0.5, 10, 8), mat(xx, 33, cz + 11.6), [3, 3, 3]); // the curry has arrived: three red-hot squiggles that fire one after another
        for (let i = 0; i < 3; i++) { const y0 = 14.9 - i * 1.15, dr = [0.5, -1.4, -3.4][i], P: THREE.Vector3[] = []; for (let k = 0; k <= 14; k++) { const t = k / 14; P.push(new THREE.Vector3(0, y0 + dr * t * 1.6 + Math.sin(t * 13) * 0.62 * Math.min(1, t * 3), -11.1 - t * 8.4)) } const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 70, 0.38, 6), m = new THREE.MeshBasicMaterial(), M = new THREE.Mesh(g, m); M.position.set(xx, 11.5, cz); this.group.add(M); this.disposables.push(m); this.anim.push(q => { const f = (q * 1.5 - i * 0.16) % 1, k = f < 0.62 ? 1 : 0.25; m.color.setRGB(1.15 * k, 0.012 * k, 0.008 * k) }) }
        for (const v of [-6, 5]) pl.box(xx + dir * -1 - 0.3, xx + dir * -1 + 0.3, 11, 27, cz + v - 0.3, cz + v + 0.3, [0.2, 0.2, 0.2]); break }
      case 'THE STINK': { bx('glass', D - 13, D, -V, V, 11, h, [0.8, 0.85, 1], '#29d3ff'); roof(h, D - 6); this.wheel(X(T + 9), 11 + 27, cz); break }
      case 'WYNN OR LOSE': { bx('glass', D - 16, D, -V, V, 11, h + 10, [1.25, 0.95, 0.4], '#ffcf3d'); roof(h + 10, D - 8); const g = rgb('#3dff7a', 2.2), xx = X(T + 6); for (const p of [[[0, 0], [0, 32]], [[0, 10], [9, 10.5], [10, 13], [10, 22]], [[0, 15], [-8, 15.5], [-9, 18], [-9, 25]]]) for (const o of [-1.1, 1.1]) N.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(o, q[1] + 0.5, q[0]))), 24, 0.32, 6), mat(xx, 11, cz), g); break }
      default: { { const m = mat(X(T + 5), 19, cz, 0.4, 7, 5.6, 6.4); pl.add(new THREE.IcosahedronGeometry(1, 1), m, [0.8, 0.84, 0.95]); for (const s of [-1, 1]) N.box(X(T + 5) - 7, X(T + 5) + 7, 11.1, 11.5, cz + s * 7 - 0.15, cz + s * 7 + 0.15, rgb(col, 2)) } for (let i = 0; i < 3; i++) bx(i % 2 ? 'glass' : 'hotel', T + 3 + i * 4, D - 2 - (2 - i) * 3, -V + 3 + i * (V * 0.62), -V + 3 + i * (V * 0.62) + V * 0.56, 11, h * (0.6 + i * 0.25), [0.9, 0.9, 0.85], col); roof(h * 1.1, (T + 11 + D - 2) / 2, -V + 3 + 1.24 * V + V * 0.28) }
    }
    for (const v of [-V + 1, V - 1]) for (let u = 3; u < T; u += 9) if (Math.abs(cz + v - mz) > 8 || u > 5) this.palms.push([X(u), cz + v, 1 + r() * 0.3, r() * 6])
  }
  beacon(x: number, y: number, z: number) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.9), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 0.3, 0.2) })); m.position.set(x, y, z); this.group.add(m); this.anim.push(t => (m.visible = t % 1.4 < 0.7)) }
  private pts(n: number, size: number, color: THREE.Color, op: number) {
    const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const t = radial(); const m = new THREE.PointsMaterial({ size, map: t, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }); const p = new THREE.Points(g, m); p.frustumCulled = false; this.group.add(p); this.disposables.push(t); return { a, g, m, p }
  }
  private fire(x: number, y: number, z: number) { const n = 120, { a, g } = this.pts(n, 5, new THREE.Color(1.8, 0.55, 0.12), 0.6), s = [...Array(n)].map(() => [Math.random(), Math.random() * 6.28, Math.random()]); this.anim.push(t => { const k = 0.6 + Math.max(0, Math.sin(t * 0.35)) * 1.7; for (let i = 0; i < n; i++) { const q = (t * 0.45 + s[i][0]) % 1; a[i * 3] = x + Math.cos(s[i][1]) * (1 + q * 6 * s[i][2]) * k; a[i * 3 + 1] = y + q * 16 * k - q * q * 9; a[i * 3 + 2] = z + Math.sin(s[i][1]) * (1 + q * 6 * s[i][2]) * k } g.attributes.position.needsUpdate = true }) }
  private fountain(x: number, z0: number, z1: number) { const J = 11, K = 26, { a, g } = this.pts(J * K, 1.5, new THREE.Color(0.75, 0.9, 1.1), 0.42); this.anim.push(t => { for (let j = 0; j < J; j++) { const h = 3 + 11 * Math.pow(Math.abs(Math.sin(t * 0.55 + j * 0.42)), 2), z = z0 + (z1 - z0) * j / (J - 1), sw = Math.sin(t * 0.8 + j * 0.3) * 0.25; for (let k = 0; k < K; k++) { const q = (k / K + t * 0.6) % 1, i = (j * K + k) * 3; a[i] = x + sw * q * h * 0.7; a[i + 1] = 0.8 + 4 * h * q * (1 - q); a[i + 2] = z + (((k * 7) % 5) - 2) * q * 0.25 } } g.attributes.position.needsUpdate = true }) }
  private wheel(x: number, y: number, z: number) {
    const w = new Geo(), R = 25, d = [0.5, 0.5, 0.55] as RGB, solid = new Geo(); for (const o of [-1.2, 1.2]) solid.add(new THREE.TorusGeometry(R, 0.35, 6, 64).rotateY(Math.PI / 2), mat(o, 0, 0), d); w.add(new THREE.TorusGeometry(R - 1, 0.25, 6, 72).rotateY(Math.PI / 2), null, rgb('#ff2d7a', 2.6)); w.add(new THREE.TorusGeometry(R * 0.45, 0.2, 6, 48).rotateY(Math.PI / 2), null, rgb('#29d3ff', 2.4))
    for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10; solid.add(new THREE.BoxGeometry(0.12, R, 0.12), new THREE.Matrix4().makeRotationX(a).multiply(mat(0, R / 2, 0)), d); w.add(new THREE.SphereGeometry(1.5, 10, 8), mat(0, Math.cos(a) * R, Math.sin(a) * R), rgb(i % 2 ? '#ff4a3d' : '#dfe8ff', 1.1)) }
    const G = new THREE.Group(); G.add(new THREE.Mesh(w.geometry(), new THREE.MeshBasicMaterial({ vertexColors: true })), new THREE.Mesh(solid.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6, roughness: 0.4 }))); G.position.set(x, y, z); this.group.add(G); this.anim.push(t => (G.rotation.x = t * 0.06))
    for (const s of [-1, 1]) this.geo('plain').add(new THREE.BoxGeometry(1, 30, 1), mat(x + s * 2.4, y - 13.5, z, 0, 1, 1, 1, s * 0.2), [0.6, 0.6, 0.65])
  }
  /** A pawn booth on every side of every block. */
  private kiosks() {
    const uv = this.atlas.neon('PAWN', '#c77dff'), S = this.geo('sign'), N = this.geo('neon'), pl = this.geo('plain')
    for (const b of this.blocks.slice(0, this.core)) for (let s = 0; s < 4; s++) {
      const vert = s > 1, nx = vert ? (s === 2 ? -1 : 1) : 0, nz = vert ? 0 : s === 0 ? -1 : 1, edge = vert ? (nx < 0 ? b.x0 : b.x1) : nz < 0 ? b.z0 : b.z1, a0 = vert ? b.z0 : b.x0, L = vert ? b.z1 - b.z0 : b.x1 - b.x0, o = nx + nz
      const P = (d: number, v: number) => (vert ? { x: edge - o * d, z: v } : { x: v, z: edge - o * d }); let c = NaN
      for (const t of [0.5, 0.36, 0.64, 0.26, 0.74, 0.43, 0.57, 0.17, 0.83, 0.31, 0.69]) { const v = a0 + L * t, m = P(4.1, v), q = P(2, v); if (this.hash.at(m.x, m.z).b.some(k => m.x + 2.3 > k.x0 && m.x - 2.3 < k.x1 && m.z + 2.3 > k.z0 && m.z - 2.3 < k.z1 && Math.min(vert ? k.x1 - (m.x - 0.82) : k.x1 - (m.x - 2.2), vert ? m.x + 0.82 - k.x0 : m.x + 2.2 - k.x0, vert ? k.z1 - (m.z - 2.2) : k.z1 - (m.z - 0.82), vert ? m.z + 2.2 - k.z0 : m.z + 0.82 - k.z0) > 0.02) || this.fronts.some(f => Math.hypot(f.x - q.x, f.z - q.z) < 5) || [...this.shops, ...(this.petStore ? [this.petStore] : [])].some(f => Math.hypot(f.x - q.x, f.z - q.z) < 7) || this.clears.some(f => Math.hypot(f.x - q.x, f.z - q.z) < f.r) || (this.club && Math.hypot(this.club.x - q.x, this.club.z - q.z) < 17) || (this.lot && Math.hypot(this.lot.out.x - q.x, this.lot.out.z - q.z) < 12) || this.pawns.some(f => Math.hypot(f.x - q.x, f.z - q.z) < 6) || this.palms.some(f => Math.hypot(f[0] - m.x, f[1] - m.z) < 2.6)) continue; c = v; break }
      if (Number.isNaN(c)) continue
      const bx = (g: Geo, d0: number, d1: number, v0: number, v1: number, y0: number, y1: number, k: RGB) => { const p = P(d0, c + v0), q = P(d1, c + v1); g.box(Math.min(p.x, q.x), Math.max(p.x, q.x), y0, y1, Math.min(p.z, q.z), Math.max(p.z, q.z), k) }, body: RGB = [0.16, 0.1, 0.2]
      bx(pl, 3.3, 4.95, -2.1, 2.1, 0.15, 3.1, body); bx(pl, 3.1, 4.98, -2.25, 2.25, 3.1, 3.3, [0.08, 0.05, 0.1]); bx(N, 3.24, 3.3, -1.5, 1.5, 1.15, 2.4, [0.95, 0.72, 0.4]); bx(pl, 2.95, 3.3, -1.7, 1.7, 1, 1.12, [0.4, 0.3, 0.2]); for (let i = this.hi ? -4 : -1; i <= (this.hi ? 4 : 1); i++) bx(pl, 3.18, 3.23, i * 0.33 - 0.025, i * 0.33 + 0.025, 1.12, 2.4, [0.06, 0.05, 0.06]); bx(N, 3.05, 3.12, -2.25, 2.25, 3.08, 3.16, rgb('#c77dff', 2.6))
      bx(pl, 3.8, 4.1, -2.1, 2.1, 3.3, 4.5, [0.05, 0.03, 0.07]); const f = P(3.77, c), k = P(4.13, c); S.sign(f.x, 3.92, f.z, 4.2, 1.05, nx, nz, uv, [2, 2, 2]); S.sign(k.x, 3.92, k.z, 4.2, 1.05, -nx, -nz, uv, [1.6, 1.6, 1.6]); for (const e of [-1, 1]) { const w = P(3.3, c + e * 2.15); S.sign(w.x, 2.1, w.z, 1.5, 0.42, vert ? 0 : e, vert ? e : 0, uv, [1.7, 1.7, 1.7]) }
      const A = P(3.3, c - 2.1), B = P(4.95, c + 2.1); this.solid(Math.min(A.x, B.x), Math.max(A.x, B.x), Math.min(A.z, B.z), Math.max(A.z, B.z), 0, 3.3, false); const q = P(2.1, c); this.pawns.push({ x: q.x, z: q.z, nx, nz, y: 0.15 }); this.glows.push({ x: q.x, z: q.z, c: '#a050ff', s: 7 })
    }
  }
  claimed = new Set<Front>()
  private signs() {
    const r = this.r, F = shuffle(this.shopFronts, r), L = shuffle([...RESTAURANTS], r); let gap = 130
    // the pet store takes the shop closest to The Fluxor
    const plat = this.casinos.find(c => c.name === 'THE FLUXOR'); let pet: Front | null = null; if (plat) { pet = F.reduce((a, b) => (Math.hypot(b.x - plat.x, b.z - plat.z) < Math.hypot(a.x - plat.x, a.z - plat.z) ? b : a)); F.splice(F.indexOf(pet), 1) }
    while (this.shops.length < L.length && gap > 20) { for (const f of F) { if (this.shops.length >= L.length) break; if (this.shops.every(s => Math.hypot(s.x - f.x, s.z - f.z) > gap)) this.shops.push({ ...f, r: L[this.shops.length] }) } gap *= 0.75 }
    for (const f of F) { if (this.pawns.length > 1) break; if (this.shops.some(s => s.x === f.x && s.z === f.z) || this.pawns.some(q => Math.hypot(q.x - f.x, q.z - f.z) < 330)) continue; this.pawns.push({ ...f }) }
    const pawnUv = this.atlas.neon('PAWN & ORDER', '#c77dff', 'WE BUY GOLD · WE ASK LATER'), S = this.geo('sign'), uvs = SHOPS.slice(1).map((n, i) => this.atlas.neon(n, NEON[i % 6], i % 3 ? '' : 'OPEN LATE'))
    if (pet) { const w = Math.min((pet.w || 10) * 0.96, 18), uv = this.atlas.neon('PET STORE', '#5dff8f', 'CLAWS & EFFECT'); S.sign(pet.x + pet.nx * 0.2, 6.2, pet.z + pet.nz * 0.2, w, w / 4, pet.nx, pet.nz, uv, [2, 2, 2]); S.sign(pet.x + pet.nx * 0.2, 9.6, pet.z + pet.nz * 0.2, w * 0.7, w * 0.175, pet.nx, pet.nz, this.atlas.neon('TIGERS $50', '#ffb52d'), [2, 2, 2]); this.geo('plain').box(pet.x - w * 0.36, pet.x + w * 0.36, 8.1, 11.2, pet.z - 0.15, pet.z + 0.12, [0.06, 0.05, 0.06]); this.geo('chase').sign(pet.x + pet.nx * 1.75, 3.35, pet.z + pet.nz * 1.75, pet.w || 10, 0.4, pet.nx, pet.nz, [0, 0, 4, 1], [1.4, 2.2, 1.4]); this.glows.push({ x: pet.x + pet.nx * 4, z: pet.z + pet.nz * 4, c: '#5dff8f', s: 19 }); this.petStore = { ...pet, x: pet.x + pet.nx * 2.6, z: pet.z + pet.nz * 2.6 } }
    frontage(this, F.filter(f => !this.shops.some(s => s.x === f.x && s.z === f.z) && !this.pawns.some(s => s.x === f.x && s.z === f.z)))
    for (const f of F) {
      if (this.claimed.has(f)) { r(); continue }
      const s = this.shops.find(q => q.x === f.x && q.z === f.z) || (this.pawns.some(q => q.x === f.x && q.z === f.z) ? PAWN : undefined), w = Math.min((f.w || 10) * (s ? 0.94 : 0.62), s ? 18 : 12), uv = s === PAWN ? pawnUv : s ? this.atlas.neon(s.r.name, s.r.color, 'OPEN 25 HOURS') : uvs[Math.floor(r() * uvs.length)]
      S.sign(f.x + f.nx * 0.2, s ? 6.2 : 4.6, f.z + f.nz * 0.2, w, w / 4, f.nx, f.nz, uv, s ? [2, 2, 2] : [1.35, 1.35, 1.35])
      this.glows.push({ x: f.x + f.nx * 4, z: f.z + f.nz * 4, c: s ? s.r.color : '#a050c0', s: s ? 19 : 12 })
      if (s) this.geo('chase').sign(f.x + f.nx * 1.75, 3.35, f.z + f.nz * 1.75, f.w || 10, 0.4, f.nx, f.nz, [0, 0, (f.w || 10) / 3, 1], [2, 1.8, 1.4])
    }
    for (const s of [...this.shops, ...this.pawns]) { s.x += s.nx * 2.6; s.z += s.nz * 2.6 }
  }
  private roads() {
    const { rx, rz } = this, m = this.geo('mark'), y = 0.02, white: RGB = [0.72, 0.72, 0.7], yel: RGB = [0.85, 0.6, 0.12], pave = this.geo('pave')
    const D = this.waste, bed = (a: number, b: number, d: number, e: number) => this.geo('road').flat(a, b, d, e, 0, W, [0, 0, (b - a) / 10, (e - d) / 10]); bed(this.X0, D ? D.x : this.X1, this.Z0, this.Z1); if (D) bed(D.x, this.X1, this.Z0, D.z)
    const seg = (vert: boolean, R: Road, a: number, b: number) => {
      const f = (o0: number, o1: number, s0: number, s1: number, c: RGB) => vert ? m.flat(R.c + o0, R.c + o1, s0, s1, y, c) : m.flat(s0, s1, R.c + o0, R.c + o1, y, c), e = R.w / 2, A = a + 5.5, B = b - 5.5
      if (R.main && vert) { const M = 1.8; pave.box(R.c - M, R.c + M, 0, 0.2, a + 7, b - 7, W, true, 8); for (let s = a + 12; s < b - 10; s += 13) this.palms.push([R.c, s, 1.1, s]) }
      else { f(-0.22, -0.08, A, B, yel); f(0.08, 0.22, A, B, yel) }
      if (R.main) for (const o of vert ? [-7, 7] : [-5.6, 5.6]) for (let s = A + 1; s < B - 3; s += 7) f(o - 0.07, o + 0.07, s, s + 3, white)
      for (const s of [-1, 1]) { const o = R.main ? 1.9 : 0.3; f(Math.min(s * o, s * e), Math.max(s * o, s * e), s > 0 !== vert ? A - 0.4 : B, s > 0 !== vert ? A : B + 0.4, white); f(s * (e - 0.35) - 0.06, s * (e - 0.35) + 0.06, A, B, [0.4, 0.4, 0.4]) }
      for (const s of [a + 1, b - 4]) for (let o = -e + 0.7; o < e - 0.6; o += 1.25) f(o, o + 0.6, s, s + 3, white)
    }
    rx.forEach((R, i) => { for (let j = 0; j < rz.length - 1; j++) if (!this.shut(i, j, i, j + 1)) seg(true, R, rz[j].c + rz[j].w / 2, rz[j + 1].c - rz[j + 1].w / 2) })
    rz.forEach((R, j) => { for (let i = 0; i < rx.length - 1; i++) if (!this.shut(i, j, i + 1, j)) seg(false, R, rx[i].c + rx[i].w / 2, rx[i + 1].c - rx[i + 1].w / 2) })
    if (this.cfg.kind === 'downtown') { // Glow Tunnel: a light canopy over the cross street
      const R = rz[Math.floor(rz.length / 2)], a = rx[2].c + 14, b = rx[rx.length - 3].c - 14, t = canopy(), g = new THREE.CylinderGeometry(17, 17, b - a, 28, 1, true, -Math.PI / 2 * 0.86, Math.PI * 0.86); const M = new THREE.Mesh(g.rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, color: new THREE.Color(1.15, 1.15, 1.15) }))
      M.rotation.x = -Math.PI / 2
      M.position.set((a + b) / 2, 5, R.c); t.repeat.set(2, 5); this.group.add(M); this.disposables.push(t); this.anim.push(q => { t.offset.y = q * 0.05; t.offset.x = Math.sin(q * 0.2) * 0.3 })
      for (let x = a; x < b; x += 24) for (const s of [-1, 1]) if (!rx.some(v => Math.abs(v.c - x) < v.w / 2 + 2)) { this.geo('plain').box(x - 0.4, x + 0.4, 0, 9, R.c + s * 15.6 - 0.4, R.c + s * 15.6 + 0.4, [0.7, 0.7, 0.75]); this.hash.post({ x, z: R.c + s * 15.6, r: 0.6 }) }
    }
  }
  private street() {
    const { rx, rz, r } = this, posts: THREE.Matrix4[] = []
    const along = (vert: boolean, R: Road, a: number, b: number) => { const o0 = this.off, C0 = this.rx[0].c - 9, C1 = this.rx[this.cfg.nx].c + 9, D0 = this.rz[o0].c - 9, D1 = this.rz[o0 + this.cfg.nz].c + 9, mid = (a + b) / 2, inn = (vert ? R.c > C0 && R.c < C1 : mid > C0 && mid < C1) && (vert ? mid > D0 && mid < D1 : R.c > D0 && R.c < D1), step = !inn ? 62 : R.main ? 26 : 34; let s = 1; for (let p = a + 10; p < b - 8; p += step) { for (const q of R.main ? [1, -1] : [(s = -s)]) { const o = q * (R.w / 2 + 1), x = vert ? R.c + o : p, z = vert ? p : R.c + o, ry = vert ? (q > 0 ? -Math.PI / 2 : Math.PI / 2) : (q > 0 ? Math.PI : 0); posts.push(mat(x, 0, z, ry)); this.hash.post({ x, z, r: 0.16 }); this.lamps.push(new THREE.Vector3(x + Math.sin(ry) * 2.6, 7, z + Math.cos(ry) * 2.6)) } } }
    rx.forEach((R, i) => { for (let j = 0; j < rz.length - 1; j++) if (!this.shut(i, j, i, j + 1)) along(true, R, rz[j].c + rz[j].w / 2, rz[j + 1].c - rz[j + 1].w / 2) })
    rz.forEach((R, j) => { for (let i = 0; i < rx.length - 1; i++) if (!this.shut(i, j, i + 1, j)) along(false, R, rx[i].c + rx[i].w / 2, rx[i + 1].c - rx[i + 1].w / 2) })
    const inst = (g: THREE.BufferGeometry, m: THREE.Material, M: THREE.Matrix4[], shadow = false) => { const I = new THREE.InstancedMesh(g, m, M.length); M.forEach((q, i) => I.setMatrixAt(i, q)); I.castShadow = shadow; I.frustumCulled = false; this.group.add(I); return I }
    const dark = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.4 }), glow = new THREE.MeshBasicMaterial({ vertexColors: true })
    const pg = new Geo(), hg = new Geo(), grey: RGB = [0.1, 0.1, 0.11]; pg.add(new THREE.CylinderGeometry(0.07, 0.12, 7.2, 7), mat(0, 3.6, 0), grey); pg.add(new THREE.BoxGeometry(0.1, 0.1, 2.8), mat(0, 7.15, 1.35), grey); pg.add(new THREE.BoxGeometry(0.4, 0.14, 0.9), mat(0, 7.15, 2.6), grey); hg.add(new THREE.BoxGeometry(0.32, 0.05, 0.75), mat(0, 7.05, 2.6), rgb('#ffc27a', 5))
    inst(pg.geometry(), dark, posts, true); inst(hg.geometry(), glow, posts)
    const pt = radial('rgba(255,255,255,.75)', 'rgba(255,255,255,.22)'); this.disposables.push(pt); const pm = new THREE.MeshBasicMaterial({ map: pt, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: this.dusk ? 0x35210f : 0x8a5a2a, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }); pm.userData.hex = 0x8a5a2a; this.pools.push(pm); const pool = inst(new THREE.PlaneGeometry(19, 19).rotateX(-Math.PI / 2), pm, this.lamps.map(l => mat(l.x, 0.17, l.z))); pool.renderOrder = 2
    // signals
    const sp: THREE.Matrix4[] = [], heads: THREE.Matrix4[] = []
    rx.forEach((X, i) => rz.forEach((Z, j) => { if (!this.lit4(i, j)) return; const off = (i + j) % 2; for (const [sx, sz, ry, ns] of [[1, 1, Math.PI, 1], [-1, -1, 0, 1], [1, -1, -Math.PI / 2, 0], [-1, 1, Math.PI / 2, 0]] as const) { const x = X.c + sx * (X.w / 2 + 0.9), z = Z.c + sz * (Z.w / 2 + 0.9); sp.push(mat(x, 0, z, ry)); this.hash.post({ x, z, r: 0.16 }); const dx = ns ? -sx * 3.4 : 0, dz = ns ? 0 : -sz * 3.4; for (let k = 0; k < 3; k++) { heads.push(mat(x + dx, 6.05 - k * 0.38, z + dz, ns ? 0 : Math.PI / 2)); this.signalInfo.push({ ns: !!ns, off, k }) } } }))
    const sg = new Geo(); sg.add(new THREE.CylinderGeometry(0.08, 0.11, 6.4, 7), mat(0, 3.2, 0), grey)
    const s2: THREE.Matrix4[] = [], s3: THREE.Matrix4[] = []; for (let i = 0; i < heads.length; i += 3) { const p = new THREE.Vector3().setFromMatrixPosition(heads[i + 1]), q = new THREE.Vector3().setFromMatrixPosition(sp[i / 3]); s2.push(mat((p.x + q.x) / 2, 6.35, (p.z + q.z) / 2, 0, Math.abs(p.x - q.x) + 0.1, 0.09, Math.abs(p.z - q.z) + 0.1)); s3.push(mat(p.x, 5.67, p.z, 0, 0.42, 1.25, 0.42)) }
    const gb = new Geo(); gb.add(new THREE.BoxGeometry(1, 1, 1), null, [0.05, 0.05, 0.05]); inst(sg.geometry(), dark, sp); const G1 = gb.geometry(); inst(G1, dark, s2); inst(G1, dark, s3)
    this.signalHeads = inst(new THREE.BoxGeometry(0.24, 0.24, 0.5), new THREE.MeshBasicMaterial(), heads); this.setSignals(0)
    // palms
    const tg = new Geo(); for (let i = 0; i < 5; i++) tg.add(new THREE.CylinderGeometry(0.17 - i * 0.012, 0.2 - i * 0.012, 1.85, 7), mat(Math.sin(i * 0.5) * 0.12, 0.9 + i * 1.8, 0), i % 2 ? [0.3, 0.22, 0.15] : [0.25, 0.18, 0.12])
    const lg = new Geo(); for (let i = 0; i < 13; i++) { const a = i * 2.4, up = 0.5 + (i % 4) * 0.28, L = 2.7 + (i % 3) * 0.4; let px = 0, py = 0; for (let s = 0; s < 5; s++) { const t = (s + 1) / 5, nx = t * L, ny = up * t * 1.6 - t * t * 2.3, w0 = 0.42 * Math.sin((s / 5) * 2.6 + 0.35), w1 = 0.42 * Math.sin(t * 2.6 + 0.35) * (t === 1 ? 0.2 : 1), P = (d: number, y: number, w: number) => [Math.cos(a) * d - Math.sin(a) * w, 9.1 + y, Math.sin(a) * d + Math.cos(a) * w], q = 0.75 + r() * 0.4; for (const sd of [-1, 1]) lg.quad(P(px, py, 0), P(nx, ny, 0), P(nx, ny - w1 * 0.6, sd * w1), P(px, py - w0 * 0.6, sd * w0), 0, 1, 0, [0, 0, 1, 1], [0.13 * q, 0.27 * q, 0.09 * q]); px = nx; py = ny } }
    const PM = this.palms.map(([x, z, s, a]) => { const q = { x, z, r: 0.22 * s }; this.hash.post(q); this.trees.push({ x, z, s, a, cut: 0, post: q }); return mat(x, 0, z, a, s, s * (0.85 + (Math.abs(x * 7 + z) % 1) * 0.3)) }); this.treeM.push(inst(tg.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), PM, true)); this.treeM.push(inst(lg.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide }), PM, true))
  }
  glows: { x: number; z: number; c: string; s: number }[] = []; props: Prop[] = []; propM: THREE.InstancedMesh[] = []; private pH = new Map<number, Prop[]>(); private live: Prop[] = []
  private clutter() {
    const r = this.r, G: Geo[] = [0, 1, 2, 3].map(() => new Geo()), C = (a: number, b: number, h: number, n = 12) => new THREE.CylinderGeometry(a, b, h, n)
    G[0].add(C(0.28, 0.24, 0.85), mat(0, 0.43, 0), [0.12, 0.2, 0.17]); G[0].add(C(0.31, 0.31, 0.08), mat(0, 0.88, 0), [0.05, 0.08, 0.07]); G[0].add(C(0.17, 0.17, 0.02), mat(0, 0.925, 0), [0.01, 0.01, 0.01])
    G[1].add(C(0.13, 0.16, 0.6), mat(0, 0.3, 0), [0.75, 0.1, 0.06]); G[1].add(new THREE.SphereGeometry(0.15, 10, 6), mat(0, 0.62, 0), [0.75, 0.1, 0.06]); G[1].add(C(0.06, 0.06, 0.44, 8), mat(0, 0.44, 0, 0, 1, 1, 1, 0, 1.57), [0.8, 0.75, 0.6])
    G[2].add(new THREE.BoxGeometry(0.48, 0.95, 0.44), mat(0, 0.6, 0), [1, 1, 1]); G[2].add(new THREE.BoxGeometry(0.4, 0.4, 0.02), mat(0, 0.78, 0.225), [0.04, 0.05, 0.06]); G[2].add(new THREE.BoxGeometry(0.36, 0.12, 0.36), mat(0, 0.06, 0), [0.1, 0.1, 0.1])
    G[3].add(new THREE.ConeGeometry(0.2, 0.72, 12), mat(0, 0.38, 0), [0.95, 0.25, 0.04]); G[3].add(C(0.125, 0.15, 0.12), mat(0, 0.38, 0), [1, 1, 0.95]); G[3].add(new THREE.BoxGeometry(0.46, 0.05, 0.46), mat(0, 0.03, 0), [0.1, 0.1, 0.1])
    const N = [0, 0, 0, 0], put = (k: number, x: number, z: number, a: number) => { const p: Prop = { k, i: N[k]++, x, y: 0.15, z, a, vx: 0, vy: 0, vz: 0, rx: 0, w: 0, hit: 0 }; this.props.push(p); const key = this.pk(x, z); const l = this.pH.get(key); if (l) l.push(p); else this.pH.set(key, [p]) }
    for (const [bi, b] of this.blocks.entries()) for (let i = 0; i < (bi >= this.core ? 2 : this.cfg.kind === 'desert' ? 4 : 9); i++) { const s = Math.floor(r() * 4), t = 0.12 + r() * 0.76, e = 1.3, x = s < 2 ? b.x0 + t * (b.x1 - b.x0) : s === 2 ? b.x0 + e : b.x1 - e, z = s < 2 ? (s ? b.z1 - e : b.z0 + e) : b.z0 + t * (b.z1 - b.z0), q = r(); if (['speed', 'meet'].includes(b.type) || [...this.shops, ...this.pawns].some(o => Math.hypot(o.x - x, o.z - z) < 7)) continue; put(q < 0.4 ? 0 : q < 0.55 ? 1 : q < 0.85 ? 2 : 3, x, s < 2 ? z : z, [Math.PI, 0, -Math.PI / 2, Math.PI / 2][s]) }
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }); G.forEach((g, k) => { const I = new THREE.InstancedMesh(g.geometry(), m, Math.max(1, N[k])); I.count = N[k]; I.castShadow = true; I.frustumCulled = false; if (k === 2) for (let i = 0; i < N[k]; i++) I.setColorAt(i, new THREE.Color(NEON[i % 6]).multiplyScalar(0.7)); this.propM.push(I); this.group.add(I) }); this.props.forEach(p => this.setProp(p))
    const t = radial('rgba(255,255,255,.8)', 'rgba(255,255,255,.25)'); this.disposables.push(t); const gm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -9, polygonOffsetUnits: -9 }), Math.max(1, this.glows.length)); this.glows.forEach((g, i) => { gm.setMatrixAt(i, mat(g.x, 0.2, g.z, 0, g.s)); gm.setColorAt(i, new THREE.Color(g.c).multiplyScalar(this.dusk ? 0.12 : 0.27)) }); this.pools.push(gm.material as THREE.MeshBasicMaterial); gm.frustumCulled = false; gm.renderOrder = 3; this.group.add(gm)
  }
  /** Is this stretch of road blocked off by the airport or an estate? */
  shut(i: number, j: number, a: number, b: number) { return this.closed.size > 0 && this.closed.has(`${Math.min(i, a)},${Math.min(j, b)},${i === a ? 'v' : 'h'}`) }
  /** Only the original city has traffic lights. The outskirts have stop signs and hope. */
  lit4(i: number, j: number) { const o = this.off; return j >= o && i <= this.cfg.nx && j <= o + this.cfg.nz }
  private pk(x: number, z: number) { return Math.floor(x / 16) * 4001 + Math.floor(z / 16) }
  private setProp(p: Prop) { this.propM[p.k].setMatrixAt(p.i, mat(p.x, p.y, p.z, p.a, 1, 1, 1, p.rx)) }
  trees: { x: number; z: number; s: number; a: number; cut: number; post: { x: number; z: number; r: number } }[] = []; private treeM: THREE.InstancedMesh[] = []
  /** Feeds a palm into the drum, top last. Returns true when there is nothing left of it. */
  grind(i: number, dt: number) { const t = this.trees[i]; t.cut = Math.min(1, t.cut + dt); const k = t.cut >= 1 ? 0 : t.s, M = mat(t.x + (Math.random() - 0.5) * 0.08, -t.cut * 9.5 * t.s, t.z + (Math.random() - 0.5) * 0.08, t.a, k, k * (0.85 + (Math.abs(t.x * 7 + t.z) % 1) * 0.3)); for (const m of this.treeM) { m.setMatrixAt(i, M); m.instanceMatrix.needsUpdate = true } if (t.cut >= 1) { t.post.x = 1e7; return true } return false }
  /** Moves one piece of clutter by hand, or by fork. */
  carry(p: Prop, x: number, y: number, z: number, a: number) { p.x = x; p.y = y; p.z = z; p.a = a; p.rx = 0; this.setProp(p); this.propM[p.k].instanceMatrix.needsUpdate = true }
  /** Sets it down where it can be knocked over again. */
  putDown(p: Prop) { for (const [k, l] of this.pH) { const i = l.indexOf(p); if (i >= 0) { l.splice(i, 1); if (!l.length) this.pH.delete(k); break } } const k = this.pk(p.x, p.z), l = this.pH.get(k); if (l) l.push(p); else this.pH.set(k, [p]); p.hit = 0; p.vx = p.vy = p.vz = p.w = 0 }
  pick(p: Prop) { p.hit = 1; this.live = this.live.filter(q => q !== p) }
  /** Sends street clutter flying. Returns kinds hit. */
  smash(x: number, z: number, r: number, vx: number, vz: number, out: Prop[]) { const sp = Math.hypot(vx, vz); if (sp < 2) return; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const l = this.pH.get(this.pk(x + i * 16, z + j * 16)); if (l) for (const p of l) if (!p.hit && Math.hypot(p.x - x, p.z - z) < r + 0.3) { p.hit = 1; p.vx = vx * (0.9 + Math.random() * 0.4) + (Math.random() - 0.5) * 3; p.vz = vz * (0.9 + Math.random() * 0.4) + (Math.random() - 0.5) * 3; p.vy = 2 + sp * 0.18 * Math.random(); p.w = 3 + sp * 0.5; this.live.push(p); out.push(p) } } }
  stepProps(dt: number) { if (!this.live.length) return; const d = new Set<number>(); this.live = this.live.filter(p => { p.vy -= 14 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rx += p.w * dt; if (p.y < 0.25) { p.y = 0.25; p.vy = Math.abs(p.vy) * 0.35; const k = Math.exp(-3.5 * dt); p.vx *= k; p.vz *= k; p.w *= k } this.setProp(p); d.add(p.k); if (Math.hypot(p.vx, p.vz) < 0.3 && p.vy < 0.4) { p.rx = Math.PI / 2; this.setProp(p); return false } return true }); d.forEach(k => (this.propM[k].instanceMatrix.needsUpdate = true)) }
  far: THREE.Mesh[] = []
  /** Hides neighborhoods that are too far away to matter. */
  look(x: number, z: number, d: number) { for (const m of this.far) { const s = m.geometry.boundingSphere!; m.visible = Math.hypot(s.center.x - x, s.center.z - z) < d + s.radius } }
  private phase = -1
  static CYCLE = 22
  /** 0 = go, 1 = caution, 2 = stop */
  light(i: number, j: number, ns: boolean, t: number) { const q = ((t + ((i + j) % 2) * City.CYCLE / 2) % City.CYCLE), a = ns ? q : (q + City.CYCLE / 2) % City.CYCLE; return a < 8 ? 0 : a < 10 ? 1 : 2 }
  setSignals(t: number) {
    const C = City.CYCLE, st = (ns: boolean, off: number) => this.light(off, 0, ns, t), key = st(true, 0) * 27 + st(true, 1) * 9 + st(false, 0) * 3 + st(false, 1); if (key === this.phase || !C) return; this.phase = key
    const off = new THREE.Color(0.02, 0.02, 0.02), on = [new THREE.Color(0.1, 3, 0.9), new THREE.Color(3, 1.6, 0.1), new THREE.Color(3.4, 0.15, 0.1)]
    this.signalInfo.forEach((s, i) => { const v = st(s.ns, s.off); this.signalHeads.setColorAt(i, v === 2 - s.k ? on[v] : off) }); this.signalHeads.instanceColor!.needsUpdate = true
  }
  private finish() {
    const F: Record<string, Parameters<typeof facade>[1]> = {
      glass: { wall: '#1d2530', glass: '#27405c', ww: 0.9, wh: 0.8, lit: 0.34, hues: ['#bfe0ff', '#ffe2b0', '#8fc4ff', '#fff'] },
      hotel: { wall: '#a98a68', glass: '#5a4128', ww: 0.62, wh: 0.66, lit: 0.5, hues: ['#ffc070', '#ffd9a0', '#ffa850', '#ffe9c8'], bands: true },
      conc: { wall: '#8a8480', glass: '#26303a', ww: 0.55, wh: 0.55, lit: 0.36, hues: ['#ffd9a0', '#cfe4ff', '#ffb870'], bands: true },
      brick: { wall: '#6b4034', glass: '#1b232b', ww: 0.42, wh: 0.56, lit: 0.34, hues: ['#ffc98a', '#ffe0b0', '#ff9a6a'] },
      motel: { wall: '#c8b8a4', glass: '#2a3138', ww: 0.5, wh: 0.5, lit: 0.45, hues: ['#ffd29a', '#ffb878', '#bcd9ff'] },
    }
    const S = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), k = this.dusk ? 0.75 : 1.25
    const M: Record<string, THREE.Material> = {}; let i = 1
    for (const n in F) if (Object.keys(this.g).some(k => k.split('@')[0] === n)) { const f = facade(i++ * 31, F[n]); this.disposables.push(f.map, f.emissiveMap, f.orm); M[n] = S({ map: f.map, emissiveMap: f.emissiveMap, emissive: 0xffffff, emissiveIntensity: k, roughnessMap: f.orm, metalnessMap: f.orm, roughness: 1, metalness: 1 }); this.lit.push(M[n] as THREE.MeshStandardMaterial) }
    const asphalt = noise([64, 64, 68], 26, 3, 7), pv = paving(8), dirt = noise([176, 142, 104], 30, 5), wt = noise([60, 170, 190], 40, 6), ct = chaser(); wt.repeat.set(1, 1); this.disposables.push(asphalt, pv, dirt, wt, ct, this.atlas.t, this.ads.t)
    const stx = stores(); this.disposables.push(stx); M.store = new THREE.MeshBasicMaterial({ vertexColors: true, map: stx })
    const po = { polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }
    M.road = S({ map: asphalt, roughness: 0.82, metalness: 0 }); M.pave = S({ map: pv, roughness: 0.88 }); M.dirt = S({ map: dirt, roughness: 1 }); M.turf = S({ map: dirt, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); M.lane = S({ map: asphalt, roughness: 0.82, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); M.plain = S({ roughness: 0.78 }); M.black = S({ roughness: 0.1, metalness: 0.85, envMapIntensity: 1.7 }); M.mark = S({ roughness: 0.75, ...po })
    M.water = S({ color: 0x1590a8, emissive: 0x0a6f86, emissiveMap: wt, emissiveIntensity: this.dusk ? 0.5 : 1.1, roughness: 0.06, metalness: 0.2 }); this.anim.push(t => { wt.offset.set(Math.sin(t * 0.2) * 0.1, t * 0.02) })
    M.neon = new THREE.MeshBasicMaterial({ vertexColors: true }); M.sign = new THREE.MeshBasicMaterial({ vertexColors: true, map: this.atlas.t }); M.ads = new THREE.MeshBasicMaterial({ vertexColors: true, map: this.ads.t }); M.chase = new THREE.MeshBasicMaterial({ vertexColors: true, map: ct }); this.anim.push(t => { ct.offset.x = Math.floor(t * 5) * 0.25 })
    this.groundMats = [M.road, M.pave, M.mark] as any
    M.sign2 = new THREE.MeshBasicMaterial({ vertexColors: true, map: this.atlas2.t }); this.disposables.push(this.atlas2.t); const far: THREE.Mesh[] = []
    for (const q in this.g) { const n = q.split('@')[0], m = new THREE.Mesh(this.g[q].packed(), M[n]); if (q !== n) far.push(m); m.receiveShadow = !['store', 'neon', 'sign', 'sign2', 'ads', 'chase'].includes(n); m.castShadow = ['glass', 'hotel', 'conc', 'brick', 'motel', 'plain', 'black'].includes(n); this.group.add(m) }
    this.g = {}; this.far = far
    // desert floor and mountains
    const d2 = dirt.clone(); d2.repeat.set(this.off ? 290 : 170, this.off ? 290 : 170); d2.needsUpdate = true; this.disposables.push(d2); const fl = new THREE.Mesh(new THREE.PlaneGeometry(this.off ? 7200 : 4200, this.off ? 7200 : 4200).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: d2, roughness: 1, color: this.dusk ? 0xd8a47c : 0x9a8578 })); fl.position.y = -0.35; fl.receiveShadow = true; this.group.add(fl)
    const hr = this.off ? 2250 : 1450, mg = new Geo(), rr = mulberry(12), hts = [...Array(97)].map((_, i) => 60 + 90 * Math.abs(Math.sin(i * 0.31) * Math.sin(i * 0.13 + 1)) + rr() * 45); hts[96] = hts[0]
    for (let i = 0; i < 96; i++) { const a = i / 96 * Math.PI * 2, b = (i + 1) / 96 * Math.PI * 2, P = (t: number, R: number, y: number) => [Math.cos(t) * R, y, Math.sin(t) * R], c: RGB = this.dusk ? [0.36, 0.17, 0.2] : [0.055, 0.045, 0.09], s = 0.85 + rr() * 0.3; mg.quad(P(a, hr, -5), P(b, hr, -5), P(b, hr + 200, hts[i + 1]), P(a, hr + 200, hts[i]), 0, 1, 0, [0, 0, 1, 1], [c[0] * s, c[1] * s, c[2] * s]) }
    this.hills = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false }); this.group.add(new THREE.Mesh(mg.geometry(), this.hills))
  }
  private drawMini() {
    const s = this.miniS, P = MP, PT = this.top, c = document.createElement('canvas'); c.width = (this.X1 - this.X0 + P * 2) * s; c.height = (this.Z1 - this.Z0 + P + PT) * s; const g = c.getContext('2d')!, X = (x: number) => (x - this.X0 + P) * s, Z = (z: number) => (z - this.Z0 + PT) * s
    g.fillStyle = '#241c22'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#5d5a6b'; g.fillRect(X(this.X0), Z(this.Z0), (this.X1 - this.X0) * s, (this.Z1 - this.Z0) * s); if (this.waste) { g.fillStyle = '#241c22'; g.fillRect(X(this.waste.x), Z(this.waste.z), (this.X1 - this.waste.x) * s + 1, (this.Z1 - this.waste.z) * s + 1) }
    { const a = this.air; g.fillStyle = '#4a4858'; g.fillRect(X(a.x0), Z(a.z0), (a.x1 - a.x0) * s, (a.z1 - a.z0) * s); g.fillStyle = '#8d8aa0'; g.fillRect(X(a.rx - 16), Z(a.z0), 32 * s, (a.z1 - a.z0) * s) }
    for (const b of this.blocks) { g.fillStyle = b.type === 'park' ? '#1d3a2b' : b.type === 'pad' ? '#184040' : ['estate', 'farm', 'adam'].includes(b.type) ? '#24402c' : b.type === 'speed' ? '#2c4a30' : b.type === 'homes' || b.type === 'hood' || b.type === 'trailers' ? '#2b2530' : '#1c1826'; g.fillRect(X(b.x0), Z(b.z0), (b.x1 - b.x0) * s, (b.z1 - b.z0) * s) }
    g.fillStyle = '#383048'; for (const b of this.bld) g.fillRect(X(b.x0), Z(b.z0), (b.x1 - b.x0) * s, (b.z1 - b.z0) * s)
    g.textAlign = 'center'; g.textBaseline = 'middle'; for (const p of this.pads) { g.fillStyle = '#4dffa0'; g.font = 'bold 15px sans-serif'; g.fillText('H', X(p.x), Z(p.z)) }
    for (const p of this.pawns) { g.fillStyle = '#a860e8'; g.fillRect(X(p.x) - 2, Z(p.z) - 2, 4, 4) } for (const p of this.casinos) { g.fillStyle = '#ffc93d'; g.beginPath(); g.arc(X(p.x), Z(p.z), 4.5, 0, 7); g.fill() }
    if (this.petStore) { g.fillStyle = '#5dff8f'; g.beginPath(); g.arc(X(this.petStore.x), Z(this.petStore.z), 5, 0, 7); g.fill() }
    { const dot = (p: { x: number; z: number } | null | undefined, k: string) => { if (!p) return; g.fillStyle = k; g.beginPath(); g.arc(X(p.x), Z(p.z), 5, 0, 7); g.fill() }; dot(this.lot?.turn, '#4ab8ff'); dot(this.club, '#ff4aa0'); dot(this.charity, '#ffffff') }
    this.mini = c; this.drawExtra?.(g, X, Z, s)
  }
  drawExtra: ((g: CanvasRenderingContext2D, X: (x: number) => number, Z: (z: number) => number, s: number) => void) | null = null
  mx(x: number) { return (x - this.X0 + MP) * this.miniS } mz(z: number) { return (z - this.Z0 + this.top) * this.miniS } get top() { return this.desert ? 620 : MP }
  ground(x: number, z: number) { const A = this.air; if (x >= A.x0 && x < A.x1 && z > A.z0 && z < A.z1) return 0; if (x < this.X0 || x > this.X1 || z < this.Z0 || z > this.Z1 || (this.waste && x > this.waste.x && z > this.waste.z)) return -0.35; const T = this.track; if (T && x > T.x0 && x < T.x1 && z > T.z0 && z < T.z1) return 0; for (const l of this.lots) if (x > l.x0 && x < l.x1 && z > l.z0 && z < l.z1) return 0; for (const r of this.rx) if (Math.abs(x - r.c) < r.w / 2) return 0; for (const r of this.rz) if (Math.abs(z - r.c) < r.w / 2) return 0; return 0.15 }
  height(x: number, z: number, y: number) { let h = this.ground(x, z); for (const b of this.hash.at(x, z).b) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && b.y1 <= y + 0.7 && b.y1 > h) h = b.y1; return h }
  node(i: number, j: number) { return { x: this.rx[i].c, z: this.rz[j].c } }
  private around(x: number, z: number) { const f = (R: Road[], v: number) => { let i = 0; while (i < R.length - 2 && R[i + 1].c < v) i++; return [i, i + 1] }; const a = f(this.rx, x), b = f(this.rz, z); return a.flatMap(i => b.map(j => [i, j])).map(q => { const d = this.dead.get(`${q[0]},${q[1]}`); return d ? [...d] : q }) }
  /** Road route as a polyline from a to b. */
  route(ax: number, az: number, bx: number, bz: number): { x: number; z: number }[] {
    // estates are only reached through their gates
    if (this.gates.length) { const ga = this.inside(ax, az), gb = this.inside(bx, bz); if (ga === gb && ga) return [{ x: ax, z: az }, { x: bx, z: bz }]; if (ga) return [{ x: ax, z: az }, ...this.route(ga.x, ga.z + 5, bx, bz)]; if (gb) return [...this.route(ax, az, gb.x, gb.z + 5), { x: bx, z: bz }] }
    let best = 1e9, A = [0, 0], B = [0, 0]; const As = this.around(ax, az), Bs = this.around(bx, bz)
    const on = (R: Road[], v: number) => R.findIndex(r => Math.abs(v - r.c) < r.w / 2 + 6)
    const cell = (R: Road[], v: number) => { let i = 0; while (i < R.length - 2 && R[i + 1].c < v) i++; return i }, col = (x: number, z: number) => { const i = on(this.rx, x), j = cell(this.rz, z); return i >= 0 && this.shut(i, j, i, j + 1) ? -1 : i }, row = (x: number, z: number) => { const j = on(this.rz, z), i = cell(this.rx, x); return j >= 0 && this.shut(i, j, i + 1, j) ? -1 : j }
    const rA = col(ax, az), zA = row(ax, az), rB = col(bx, bz), zB = row(bx, bz)
    if (((rA >= 0 && rA === rB && Math.abs(az - bz) < 400) || (zA >= 0 && zA === zB)) && !this.blocked(ax, az, bx, bz)) return [{ x: ax, z: az }, { x: bx, z: bz }]
    const pen = (p: number[], ri: number, zi: number) => (ri >= 0 && p[0] !== ri && !(zi >= 0 && p[1] === zi)) || (zi >= 0 && ri < 0 && p[1] !== zi) ? 200 : 0
    for (const p of As) for (const q of Bs) { const a = this.node(p[0], p[1]), b = this.node(q[0], q[1]), d = Math.abs(ax - a.x) + Math.abs(az - a.z) + Math.abs(a.x - b.x) + Math.abs(a.z - b.z) + Math.abs(b.x - bx) + Math.abs(b.z - bz) + pen(p, rA, zA) + pen(q, rB, zB); if (d < best) { best = d; A = p; B = q } }
    if (this.closed.size) { const w = this.detour(A, B, rA >= 0); if (w) return [{ x: ax, z: az }, ...w, { x: bx, z: bz }] }
    const a = this.node(A[0], A[1]), b = this.node(B[0], B[1]), pts = [{ x: ax, z: az }, a]; if (A[0] !== B[0] && A[1] !== B[1]) pts.push(rA >= 0 ? this.node(A[0], B[1]) : this.node(B[0], A[1])); if (a !== b) pts.push(b); pts.push({ x: bx, z: bz }); return pts
  }
  inside(x: number, z: number) { return this.gates.find(g => Math.abs(x - g.cx) < g.w + 2 && Math.abs(z - g.cz) < g.d + 2) }
  private blocked(ax: number, az: number, bx: number, bz: number) { for (const c of this.cuts) if (Math.max(Math.min(ax, bx), c.x0) < Math.min(Math.max(ax, bx), c.x1) + 0.01 && Math.max(Math.min(az, bz), c.z0) < Math.min(Math.max(az, bz), c.z1) + 0.01) return true; return false }
  cuts: { x0: number; x1: number; z0: number; z1: number }[] = []; private ways = new Map<string, { x: number; z: number }[] | null>()
  /** Way around the airport and the speedway, when the plain L-shaped route would cut through one. */
  private detour(A: number[], B: number[], vert: boolean) {
    const k = `${A},${B},${vert}`, old = this.ways.get(k); if (old !== undefined) return old; const line = (i: number, j: number, a: number, b: number) => { while (i !== a || j !== b) { const x = i + Math.sign(a - i), y = j + (i === a ? Math.sign(b - j) : 0); if (this.shut(i, j, x, y)) return false; i = x; j = y } return true }
    const M = vert ? [A[0], B[1]] : [B[0], A[1]]; if (line(A[0], A[1], M[0], M[1]) && line(M[0], M[1], B[0], B[1])) { this.ways.set(k, null); return null }
    const nx = this.rx.length, nz = this.rz.length, best = new Float64Array(nx * nz * 2).fill(1e12), prev = new Int32Array(nx * nz * 2).fill(-1), done = new Uint8Array(nx * nz * 2), id = (i: number, j: number, v: number) => (j * nx + i) * 2 + v; best[id(A[0], A[1], 0)] = best[id(A[0], A[1], 1)] = 0; const open = [id(A[0], A[1], 0), id(A[0], A[1], 1)]
    while (open.length) { let m = 0; for (let q = 1; q < open.length; q++) if (best[open[q]] < best[open[m]]) m = q; const n = open.splice(m, 1)[0]; if (done[n]) continue; done[n] = 1; const v = n & 1, c = n >> 1, i = c % nx, j = (c - i) / nx; if (i === B[0] && j === B[1]) break; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= nx || b >= nz || this.shut(i, j, a, b)) continue; const w = dj ? 1 : 0, e = id(a, b, w), d = best[n] + Math.abs(this.rx[a].c - this.rx[i].c) + Math.abs(this.rz[b].c - this.rz[j].c) + (w !== v ? 25 : 0); if (d < best[e]) { best[e] = d; prev[e] = n; open.push(e) } } }
    let e = id(B[0], B[1], 0); if (best[id(B[0], B[1], 1)] < best[e]) e = id(B[0], B[1], 1); const out: { x: number; z: number }[] = []; let lv = -1; for (let n = e; n >= 0; n = prev[n]) { const c = n >> 1, i = c % nx, j = (c - i) / nx, v = n & 1; if (v !== lv || prev[n] < 0) out.unshift(this.node(i, j)); lv = v } const w = out.filter((p, q) => !q || p.x !== out[q - 1].x || p.z !== out[q - 1].z); this.ways.set(k, w); return w
  }
  clampPos(p: { x: number; z: number; y?: number }) { const m = (p.y ?? 0) > 12 ? 480 : 160; p.x = clamp(p.x, this.X0 - m, this.X1 + m); const d = this.desert, n = d && m < 480 ? (p.x > d.x0 ? 560 : 160) : m; if (d && m < 480 && p.z < this.Z0 - 162 && p.x < d.x0 + 4) p.x = d.x0 + 4; p.z = clamp(p.z, this.Z0 - (d ? Math.max(n, m < 480 ? n : 760) : m), this.Z1 + m) }
  dispose() { this.group.traverse((o: any) => { o.geometry?.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: any) => m.dispose()); if (o.isInstancedMesh) o.dispose() }); this.disposables.forEach(d => d.dispose()) }
}
