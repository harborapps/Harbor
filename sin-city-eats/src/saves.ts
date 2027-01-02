import { CLUB_CUSTOMERS, CUSTOMERS, ROOF_CUSTOMERS, type Customer, type Food } from './data'
import type { Game, Save } from './game'
import { pack, unpack, type PartnerSave } from './partner'
import { SPECS, aplus } from './vehicles'
/** Full game saves: where you are, what you drive, the order in hand, money, karma and partner. */
export interface SaveFile { v: 1; when: number; map: string; x: number; z: number; y: number; h: number; hp: number; heat: number; car: { t: string; c: number; hp: number; own?: number; loose?: any; glass?: boolean; tool?: string } | null; partner?: PartnerSave | null; partners?: PartnerSave[]; save: Save; order: null | { shop: string; food: Food; c: Customer; to: { x: number; z: number; y: number }; stage: 'pickup' | 'deliver'; time: number; limit: number; pay: number; q: number; temp: number; roof: boolean; dist: number; club?: boolean; pl?: string } }
export const SLOTS = ['auto', '1', '2', '3'] as const
export type SlotId = (typeof SLOTS)[number]
const K = (s: SlotId) => 'sin-city-eats-slot-' + s
export function read(s: SlotId): SaveFile | null { try { const f = JSON.parse(localStorage.getItem(K(s)) || 'null'); return f && f.v === 1 && f.save && f.map ? f : null } catch { return null } }
export function readAll() { return Object.fromEntries(SLOTS.map(s => [s, read(s)])) as Record<SlotId, SaveFile | null> }
export function erase(s: SlotId) { try { localStorage.removeItem(K(s)) } catch { /* private mode */ } }
export function snapshot(g: Game): SaveFile {
  const o = g.order, d = g.room?.door, v = g.car
  return { v: 1, when: Date.now(), map: g.map.id, x: d ? d.x : g.px, z: d ? d.z : g.pz, y: d ? 0.15 : g.py, h: v ? v.h : g.me.h, hp: Math.max(20, g.hp), heat: g.heat, car: v ? { t: v.s.id, c: v.color, hp: Math.max(15, v.hp), own: g.save.cars.indexOf(v.own as any), loose: v.loose, glass: v.glass || undefined, tool: v.s.id === 'skid' ? v.tool || 'none' : undefined } : null, partners: g.partners.map(p => pack(p)!), save: JSON.parse(JSON.stringify(g.save)), order: o && o.stage !== 'offer' ? { shop: o.shop.r.name, food: o.food, c: o.c, to: { x: o.to.x, z: o.to.z, y: o.to.y }, stage: o.stage, time: o.time, limit: o.limit, pay: o.pay, q: o.q, temp: o.temp, roof: o.roof, dist: o.dist, club: o.club, pl: o.pl } : null }
}
/** Brings a save from before the new cars up to date. Runs once per save. */
export function modernize(s: Save) {
  if (!s.lf || s.lf.ver) return s; const old = /^(Midlife Sedan|Soccer Dad SUV|Desert Pickup|Venganza GT|Rusty |Oro |Strega|Corsaro|Kessler|Monarch|Bad Decision|Stainless|Rear Admiral|'\d\d )/
  s.cars = (s.cars || []).map(o => { const t = o.t === 'sedan' ? 'cvsv' : o.t; return { ...o, t, n: old.test(o.n) ? SPECS[t]?.name || o.n : o.n, ok: o.t === 'oro' ? true : o.ok } }); s.lf = { ...s.lf, ver: 26, day: s.lf.day || 1 }; return s
}
export function write(g: Game, s: SlotId) { try { localStorage.setItem(K(s), JSON.stringify(snapshot(g))); return true } catch { return false } }
export async function restore(g: Game, f: SaveFile) {
  await g.load(f.map); const was = f.save.lf?.ver; g.save = modernize({ ...g.blank(), ...f.save }); if (!g.save.homes.includes('trailer') && !g.save.lf.sold.includes('trailer')) g.save.homes = [...g.save.homes, 'trailer']; g.applyLook(); g.persist(); g.hp = f.hp; g.heat = f.heat; g.eta = 15; g.scene = { x: f.x, z: f.z }; const c = g.city, m = g.me, fly = !!f.car && ['heli', 'plane'].includes(SPECS[f.car.t]?.kind), y = f.car && !fly ? 0 : f.y; let x = f.x, z = f.z; if (!was && c.off && !fly && z < c.rz[c.off].c) { x = c.rx[c.cfg.mainI].c + 8; z = c.rz[c.off].c } if (!f.car && c.hash.solid(x, y + 1, z)) { x = c.shops[0].x; z = c.shops[0].z } m.place(x, z, c.height(x, z, y + 0.4)); m.h = g.yaw = f.h
  for (const v of g.vs) if (v.s.id !== 'beater' && Math.hypot(v.x - x, v.z - z) < 14) { if (v.keep) { v.x += 28 } else v.life = 999 } g.vs = g.vs.filter(v => { if (v.life > 900 && !v.keep) { g.e.scene.remove(v.root); g.hs = g.hs.filter(h => h.veh !== v); return false } return true })
  if (f.car && SPECS[f.car.t]) { const v = g.add(f.car.t, f.car.c); v.hp = f.car.hp; v.own = g.save.cars[f.car.own ?? -1] || null; v.loose = f.car.loose || null; if (f.car.tool) v.wear(f.car.tool === 'none' ? null : f.car.tool as 'bucket'); if (f.car.glass) { aplus(v); g.life.crew.truck = v } v.fit(); v.place(x, z, f.h, fly ? f.y : 0); if (v.plane && f.y > 3) v.f = 36; g.board(v) } for (const q of f.partners || (f.partner ? [f.partner] : [])) unpack(g, q)
  const o = f.order; if (o) { const s = c.shops.find(q => q.r.name === o.shop), pool: { x: number; z: number; y: number; nx: number; nz: number }[] = o.club && c.club ? [{ ...c.club, y: 0.17 }] : o.roof ? c.roofs : [...c.fronts, ...c.outFronts, ...c.roofs], to = pool.slice().sort((a, b) => Math.hypot(a.x - o.to.x, a.z - o.to.z) - Math.hypot(b.x - o.to.x, b.z - o.to.z))[0]; if (s && to) { const cu = [...CUSTOMERS, ...ROOF_CUSTOMERS, ...CLUB_CUSTOMERS].find(q => q.who === o.c.who) || o.c; g.order = { ...o, shop: s, c: cu, to, ttl: 0 }; m.carry = o.stage === 'deliver'; g.thiefT = 20 } } g.paintOrder(); g.world.sky(true); g.phone.badge(); g.play(); g.toast('Welcome back. Right where you left it.', 3)
}
