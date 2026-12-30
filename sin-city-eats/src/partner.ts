import type { Game } from './game'
import { Human } from './humans'
import { pick } from './util'
const F = ['Roxy', 'Dee', 'Marisol', 'Jade', 'Vivian', 'Tasha', 'Lola', 'Quinn'], M = ['Dex', 'Ray', 'Mateo', 'Vince', 'Cole', 'Andre', 'Nico', 'Hank']
const YES = ['You had me at "free delivery."', 'I was bored anyway. What are we stealing?', 'Okay. But I get to pick the car.', 'You are trouble. I like it.'], NO = ['Ha! No.', 'I am waiting for someone.', 'Is that... chowder on your shirt?', 'My mother warned me about you.', 'Come back when you have a nicer car.']
export interface PartnerSave { who: string; fem: boolean; skin: any; hair: any; shirt: any; pants: any; shorts: boolean; sleeve: boolean; hat: number; hatc: any; size: number }
export const MAX_PARTNERS = 5
const rideI = (g: Game, h: Human) => { const r = g.hs.filter(q => q.ride); return g.partners.length + Math.max(0, r.indexOf(h)) }
/** Someone nearby of the opposite sex who has not been asked yet. */
export function crush(g: Game) { if (g.car || g.partners.length >= MAX_PARTNERS || g.me.down || g.room || g.crime.arr || g.crime.stand) return null; let b: Human | null = null, bd = 2.5; for (const h of g.hs) { const d = Math.hypot(h.x - g.me.x, h.z - g.me.z); if (d < bd && h.fem !== g.me.fem && !h.asked && !h.veh && !h.ko && (h.st === 'walk' || h.st === 'drunk') && !h.robbed) { b = h; bd = d } } return b }
export function flirt(g: Game) {
  const h = crush(g); if (!h || g.state !== 'play') return false; h.asked = true; h.h = Math.atan2(g.me.x - h.x, g.me.z - h.z); const odds = 0.42 + g.save.karma / 300 + Math.min(0.2, g.save.cash / 5000)
  if (Math.random() < odds) { join(g, h, pick((h.fem ? F : M).filter(n => !g.partners.some(p => p.who === n)))); g.say(h, pick(YES), 4); g.toast(g.partners.length > 1 ? `${h.who} is in too. That makes ${g.partners.length} partners. This will end well.` : `You and ${h.who} are a couple now. Partner in life, partner in crime.`, 5); g.snd.cash(); g.autosave() } else { g.say(h, pick(NO), 3.5); h.st = 'angry'; h.t = 3; g.snd.bad() } return true
}
export function join(g: Game, h: Human, who: string) { h.st = 'partner'; h.who = who; h.keep = true; h.robbed = true; h.asked = true; h.neck = h.ring = false; h.ex = 0; g.partners.push(h) }
/** Ends it. They leave with a cut of your wallet: 10% for an only partner, or 3 to 10% each when there are several. */
export function split(g: Game, h: Human) {
  const n = g.partners.length; if (!g.partners.includes(h)) return 0; const cut = Math.floor(g.save.cash * (n > 1 ? 0.03 + Math.random() * 0.07 : 0.1)); g.partners = g.partners.filter(q => q !== h); g.save.cash -= cut
  const d = g.room?.door, x0 = d ? d.x : g.px, z0 = d ? d.z : g.pz; for (let i = 0; i < 8; i++) { const a = g.yaw + i * 0.8 + n, x = x0 + Math.sin(a) * 2.6, z = z0 + Math.cos(a) * 2.6; if (!g.city.hash.solid(x, 1, z)) { h.place(x, z, g.city.ground(x, z)); break } }
  h.vis = true; h.vx = h.vz = h.vy = 0; h.st = 'walk'; h.block = -1; h.ex = cut; h.robbed = cut < 1; h.keep = false; g.say(h, pick(['I want half! Fine, less than half!', 'And I am taking the good snacks!', 'My lawyer is Gary too!', 'You smell like fryer oil anyway!']), 4); return cut
}
export function dump(g: Game, who: Human[]) { let t = 0; const names = who.map(h => h.who); for (const h of [...who]) t += split(g, h); g.persist(); g.toast(`${names.join(', ')} left with $${t.toLocaleString()} of your money.${t ? ' Mug them and you can get most of it back.' : ''}`, 7); g.snd.bad(); g.autosave() }
export function pack(h: Human | null): PartnerSave | null { return h ? { who: h.who, fem: h.fem, skin: h.skin, hair: h.hair, shirt: h.shirt, pants: h.pants, shorts: h.shorts, sleeve: h.sleeve, hat: h.hat, hatc: h.hatc, size: h.size } : null }
export function unpack(g: Game, s: PartnerSave) { const h = new Human(); Object.assign(h, s); h.place(g.me.x + 1, g.me.z + 1, g.me.y); g.hs.push(h); join(g, h, s.who) }
/** Moves the partner along: rides with you, follows on foot, and goes for thieves and brawlers. Returns a walking goal. */
export function follow(g: Game, h: Human) {
  const me = g.me; if (g.car) { h.vis = false; h.sp = 0; h.x = g.px; h.z = g.pz; h.y = g.py; return null }
  if (!h.vis || Math.hypot(h.x - me.x, h.z - me.z) > 45 || Math.abs(h.y - me.y) > 6) { h.vis = true; h.st = h.role || 'partner'; for (const a of [2.2, -2.2, 3.1, 1.2, 0]) { const x = me.x + Math.sin(g.yaw + a) * 1.6, z = me.z + Math.cos(g.yaw + a) * 1.6; if (!g.w.hash.solid(x, me.y + 1, z)) { h.place(x, z, g.w.height(x, z, me.y + 0.3)); break } } h.vx = h.vz = h.vy = 0 }
  let foe: Human | null = null; const i = h.role ? rideI(g, h) : Math.max(0, g.partners.indexOf(h)); if (!g.room && !h.role) { const t = g.thief; if (t && !t.down && Math.hypot(t.x - me.x, t.z - me.z) < 32) foe = t; else foe = g.hs.find(q => (q.st === 'brawl' || q.st === 'mugger') && Math.hypot(q.x - me.x, q.z - me.z) < 10) || null
    // cops get beaten back too: each partner takes the closest one nobody else is on
    if (!foe && g.t > h.cd) { let bd = 13; for (const q of g.hs) if ((q.st === 'cop' || (q.st === 'bigcop' && g.crime.stand?.phase === 'cop')) && !q.down) { const d = Math.hypot(q.x - me.x, q.z - me.z) + (g.partners.some(o => o !== h && o.foe === q) ? 5 : 0); if (d < bd) { bd = d; foe = q } } } }
  h.foe = foe
  if (foe) { const d = Math.hypot(foe.x - h.x, foe.z - h.z); if (d < 1.4 && (foe.st === 'cop' || foe.st === 'bigcop')) { h.punch = 1; h.cd = g.t + 1.5; g.snd.punch(); const a = Math.atan2(foe.x - h.x, foe.z - h.z); if (Math.random() < 0.78) { foe.knock(Math.sin(a) * 5, Math.cos(a) * 5, 2.6); foe.beat = true; g.say(h, pick(['Run, baby, run!', 'Leave my driver alone!', 'Not today, officer!', 'He had it coming!']), 2.4) } else { h.knock(-Math.sin(a) * 3, -Math.cos(a) * 3, 2); g.say(h, 'Ow! Cheap shot!', 2) } }
    else if (d < 1.4) { h.punch = 1; const a = Math.atan2(foe.x - h.x, foe.z - h.z); foe.knock(Math.sin(a) * 4, Math.cos(a) * 4, 2.4); g.snd.punch(); g.say(h, pick(['Nobody robs us!', 'That is OUR burrito!', 'Got him!', 'Date night!']), 2.4) } return { x: foe.x, z: foe.z, sp: 7.6 } }
  const f = me.h, back = 1.3 + Math.floor(i / 2) * 1.2, off = i ? (i % 2 ? -1 : 1) * (1 + (i > 2 ? 0.5 : 0)) : 0.9, x = me.x - Math.sin(f) * back + Math.cos(f) * off, z = me.z - Math.cos(f) * back - Math.sin(f) * off, d = Math.hypot(x - h.x, z - h.z); return { x, z, sp: d > 6 ? 7.8 : d > 1 ? Math.max(3, Math.min(7.4, me.sp * 1.08)) : 0 }
}
