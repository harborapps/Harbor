import type { Game } from './game'
import { Human } from './humans'
import { pick } from './util'
const F = ['Roxy', 'Dee', 'Marisol', 'Jade', 'Vivian', 'Tasha', 'Lola', 'Quinn'], M = ['Dex', 'Ray', 'Mateo', 'Vince', 'Cole', 'Andre', 'Nico', 'Hank']
const YES = ['You had me at "free delivery."', 'I was bored anyway. What are we stealing?', 'Okay. But I get to pick the car.', 'You are trouble. I like it.'], NO = ['Ha! No.', 'I am waiting for someone.', 'Is that... chowder on your shirt?', 'My mother warned me about you.', 'Come back when you have a nicer car.']
export interface PartnerSave { who: string; fem: boolean; skin: any; hair: any; shirt: any; pants: any; shorts: boolean; sleeve: boolean; hat: number; hatc: any; size: number }
/** Someone nearby of the opposite sex who has not been asked yet. */
export function crush(g: Game) { if (g.car || g.partner || g.me.down || g.room || g.crime.arr || g.crime.stand) return null; let b: Human | null = null, bd = 2.5; for (const h of g.hs) { const d = Math.hypot(h.x - g.me.x, h.z - g.me.z); if (d < bd && h.fem !== g.me.fem && !h.asked && !h.veh && !h.ko && (h.st === 'walk' || h.st === 'drunk') && !h.robbed) { b = h; bd = d } } return b }
export function flirt(g: Game) {
  const h = crush(g); if (!h || g.state !== 'play') return false; h.asked = true; h.h = Math.atan2(g.me.x - h.x, g.me.z - h.z); const odds = 0.42 + g.save.karma / 300 + Math.min(0.2, g.save.cash / 5000)
  if (Math.random() < odds) { join(g, h, pick(h.fem ? F : M)); g.say(h, pick(YES), 4); g.toast(`You and ${h.who} are a couple now. Partner in life, partner in crime.`, 5); g.snd.cash(); g.autosave() } else { g.say(h, pick(NO), 3.5); h.st = 'angry'; h.t = 3; g.snd.bad() } return true
}
export function join(g: Game, h: Human, who: string) { h.st = 'partner'; h.who = who; h.keep = true; h.robbed = true; h.asked = true; h.neck = h.ring = false; g.partner = h }
export function split(g: Game) { const h = g.partner; if (!h) return; g.partner = null; h.keep = false; h.vis = true; h.st = 'walk'; h.block = -1; if (g.room) g.hs = g.hs.filter(q => q !== h); g.toast(`You and ${h.who} broke up. ${h.fem ? 'She' : 'He'} is keeping the getaway playlist.`, 5); g.autosave() }
export function pack(h: Human | null): PartnerSave | null { return h ? { who: h.who, fem: h.fem, skin: h.skin, hair: h.hair, shirt: h.shirt, pants: h.pants, shorts: h.shorts, sleeve: h.sleeve, hat: h.hat, hatc: h.hatc, size: h.size } : null }
export function unpack(g: Game, s: PartnerSave) { const h = new Human(); Object.assign(h, s); h.place(g.me.x + 1, g.me.z + 1, g.me.y); g.hs.push(h); join(g, h, s.who) }
/** Moves the partner along: rides with you, follows on foot, and goes for thieves and brawlers. Returns a walking goal. */
export function follow(g: Game, h: Human) {
  const me = g.me; if (g.car) { h.vis = false; h.sp = 0; h.x = g.px; h.z = g.pz; h.y = g.py; return null }
  if (!h.vis || Math.hypot(h.x - me.x, h.z - me.z) > 45 || Math.abs(h.y - me.y) > 6) { h.vis = true; h.st = 'partner'; for (const a of [2.2, -2.2, 3.1, 1.2, 0]) { const x = me.x + Math.sin(g.yaw + a) * 1.6, z = me.z + Math.cos(g.yaw + a) * 1.6; if (!g.w.hash.solid(x, me.y + 1, z)) { h.place(x, z, g.w.height(x, z, me.y + 0.3)); break } } h.vx = h.vz = h.vy = 0 }
  let foe: Human | null = null; if (!g.room) { const t = g.thief; if (t && !t.down && Math.hypot(t.x - me.x, t.z - me.z) < 32) foe = t; else foe = g.hs.find(q => q.st === 'brawl' && Math.hypot(q.x - me.x, q.z - me.z) < 10) || null }
  if (foe) { const d = Math.hypot(foe.x - h.x, foe.z - h.z); if (d < 1.4) { h.punch = 1; const a = Math.atan2(foe.x - h.x, foe.z - h.z); foe.knock(Math.sin(a) * 4, Math.cos(a) * 4, 2.4); g.snd.punch(); g.say(h, pick(['Nobody robs us!', 'That is OUR burrito!', 'Got him!', 'Date night!']), 2.4) } return { x: foe.x, z: foe.z, sp: 7.6 } }
  const d = Math.hypot(me.x - h.x, me.z - h.z); return { x: me.x, z: me.z, sp: d > 6 ? 7.8 : d > 2.1 ? Math.max(3.4, me.sp) : 0 }
}
