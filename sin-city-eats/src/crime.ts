import type { Game } from './game'
import { Human } from './humans'
import { Vehicle } from './vehicles'
import { clamp, pick, wrap } from './util'

/** Robbery, karma, the pawn shop, the pistol and the officer who tackles people. */
export interface Loot { n: string; v: number; age: number }
export const HOT = 15 * 60
const RUN = 20, WAIT = 9
const D = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z)
const NECK = ['Gold chain', 'Pearl necklace', 'Diamond pendant', 'Chain with a dollar sign'], RING = ['Wedding ring', 'Class ring', 'Pinky ring', 'Suspiciously large diamond ring']
const HANDS = ['Take it! Take it!', 'Not the necklace!', 'It was fake anyway!', 'I just won that!', 'My ex gave me that. Go ahead.']
const DOWN = ['My vest! My good vest!', 'Officer down! Dramatically!', 'I was two days from retirement!']

export class Crime {
  target: Human | null = null; hold = 0; cd = 0; mag = 10; reload = 0; manhunt = false; popT = 0
  stand: { phase: 'call' | 'cop' | 'leap' | 'pin' | 'zap'; t: number; cop: Human | null; x: number; z: number; sx: number; sz: number; fine?: number } | null = null
  arr: { t: number; cop: Human | null; x: number; z: number } | null = null
  constructor(public g: Game) {}
  swarm = false; near = 0; wary = 0
  /** Police within sight: two to a patrol car (one once the partner has stepped out) plus everyone on foot. */
  count() { const g = this.g, p = { x: g.px, z: g.pz }; let n = 0; for (const v of g.vs) if (v.mode === 'cop' && v.life < 900 && v.hp > 0 && D(v, p) < 95) n += v.officer ? 1 : 2; for (const h of g.hs) if ((h.st === 'cop' || h.st === 'bigcop') && !h.ko && D(h, p) < 95) n++; return n }
  /** With a tiger around, no officer makes an arrest until 20 of them are there. */
  get guarded() { return this.g.pets.tigers > 0 && !this.swarm }
  watch(dt: number) {
    const g = this.g; if (!g.heat || !g.pets.tigers) { this.swarm = false; this.near = this.wary = 0; return } this.near = this.count(); if (this.swarm) return; if (this.near) this.wary += dt
    if (this.near >= 20) { this.swarm = true; g.snd.bad(); g.toast('Twenty cops. They are done being scared of the tiger.', 5) } else if (g.hs.some(h => h.st === 'cop' && D(h, g.me) < 24) && Math.random() < dt * 0.55) { const h = pick(g.hs.filter(q => q.st === 'cop' && D(q, g.me) < 24)), quit = this.near < 17 && this.wary < 75 && Math.random() < 0.5; if (quit) { h.st = 'flee'; h.t = -5; h.beat = true; g.say(h, pick(['I QUIT!', 'TIGER! TIGER! TIGER!', 'Tell my wife I ran!', 'Keep the badge!']), 3); if (Math.random() < 0.6) g.pets.growl(); return } g.say(h, pick(['Is that a TIGER?!', 'Nope. Calling backup.', 'I am not paid enough for tigers.', 'You arrest him. No, YOU.', 'Nice kitty. Nice kitty.', 'It is LOOKING at me.', 'Back up. Back UP.']), 3); if (Math.random() < 0.5) g.pets.growl() }
  }
  get price() { return Math.round((this.manhunt ? 120 : 40) * Math.max(1, Math.ceil(this.g.heat))) }
  /** An officer has you. Five seconds to pay, run or be taken down. */
  arrest(dt: number) {
    if (this.g.immune) { this.arr = null; return }
    const g = this.g, m = g.me, v = g.car, los = (h: Human) => g.city.hash.los(h.x, h.z, m.x, m.z, m.y + 1.2); if (this.stand || g.fade > 0 || this.guarded) { this.arr = null; return }
    const A = this.arr; if (!A) {
      if (v) { if (!v.heli && v.speed < 2 && g.vs.some(c => c.mode === 'cop' && c.life < 900 && D(c, v) < 7.5)) this.arr = { t: 0, cop: null, x: v.x, z: v.z } }
      else if (!m.down) { const c = g.hs.find(h => h.st === 'cop' && Math.abs(h.y - m.y) < 1.6 && D(h, m) < (h.taser ? 7 : 3.2) && los(h)); if (c) { this.arr = { t: 0, cop: c, x: m.x, z: m.z }; g.say(c, c.taser ? 'Taser! Do not move!' : 'On the ground! Last chance!', 4) } } return
    }
    A.t += dt; if (v) { if (v.speed > 4.5) { this.arr = null; return } if (A.t >= 5) { this.arr = null; g.exit(); const c = A.cop || g.human(m.x + Math.sin(m.h) * -2.6, m.z + Math.cos(m.h) * -2.6, 'cop'); this.strike(c) } return }
    const c = A.cop || (A.cop = g.hs.find(h => h.st === 'cop' && D(h, m) < 12) || null); if (!c) { if (A.t > 3) this.arr = null; return } if (c.down || c.st !== 'cop') { this.arr = null; return } const d = D(c, m)
    if (c.taser) { if (d > 12 || !los(c)) { this.arr = null; return } c.aim = 0.2; if (A.t >= 5 || (A.t > 0.8 && Math.hypot(m.x - A.x, m.z - A.z) > 5)) this.strike(c) } else { if (d > 7.5) { this.arr = null; g.toast('You slipped away. Keep running!', 2); return } if (A.t >= 5 && d < 5) this.strike(c) }
  }
  strike(c: Human) {
    const g = this.g, m = g.me; this.arr = null; const fine = 25 * Math.max(1, Math.ceil(g.heat)); c.st = 'bigcop'; c.t = 0; c.h = Math.atan2(m.x - c.x, m.z - c.z)
    if (c.taser) { this.stand = { phase: 'zap', t: 0, cop: c, x: m.x, z: m.z, sx: 0, sz: 0, fine }; c.aim = 3; m.st = 'player'; m.knock(Math.sin(c.h) * 1.5, Math.cos(c.h) * 1.5, 1.4); m.t = -4; g.crushed(16); g.shake = 0.9; g.snd.tone(70, 1.3, 'sawtooth', 0.35, 0, 58); g.snd.hiss(1.1, 6000, 0.25); g.say(m, 'GZZZZRRT!', 1.8); g.toast('Tased!', 3) }
    else { this.stand = { phase: 'leap', t: 0, cop: c, x: m.x, z: m.z, sx: c.x, sz: c.z, fine }; g.say(c, 'TIMBER!', 1.5) }
  }
  bribe5() {
    const g = this.g, c = this.price, A = this.arr!; if (g.save.cash < c) { g.toast(`They want $${c}. You do not have it.`, 2); g.snd.bad(); return } g.save.cash -= c; g.heat = 0; g.bust = 0; this.manhunt = false; if (A.cop) g.say(A.cop, pick(['I saw nothing.', 'Have a blessed evening.', 'Wrong guy, everybody!']), 3); this.arr = null
    for (const h of g.hs) if (h.st === 'cop') { h.st = 'walk'; h.block = -1 } for (const v of g.vs) if (v.mode === 'cop') v.life = 999; g.snd.cash(); g.toast(`$${c} makes it all go away.`, 4); g.persist()
  }
  get loot() { return this.g.save.loot } get worth() { return Math.round(this.loot.reduce((a, l) => a + l.v, 0) * this.cut) }
  /** Owning a pawn shop pays off everywhere. */
  get cut() { return this.g.world.owns('pawn') ? 1.25 : 1 }
  get bribe() { return Math.max(75, Math.round(this.worth * 0.5)) }
  reset() { this.arr = null; this.target = null; this.hold = 0; this.stand = null; this.manhunt = false }
  karma(n: number, why: string) {
    const S = this.g.save, a = S.karma; S.karma = clamp(a + n, -100, 100); if (S.karma === a) return
    const e = this.g.el.pop; e.textContent = `${n > 0 ? '+' : '−'}${Math.abs(n)} karma · ${why}`; e.dataset.bad = n < 0 ? '1' : ''; e.dataset.on = '1'; this.popT = 2.4
  }
  /** Your partner works the next person over. */
  private duo(h: Human) { const g = this.g, S = g.save; for (const p of g.partners) { if (D(p, g.me) > 12) continue; const o = g.hs.find(q => q !== h && !g.partners.includes(q) && !q.robbed && !q.veh && !q.ko && D(q, p) < 9 && ['walk', 'drunk', 'flee'].includes(q.st)); if (!o) continue; const c = 8 + Math.floor(Math.random() * 52); S.cash += c; o.robbed = true; if (o.neck || o.ring) S.loot.push({ n: o.neck ? pick(NECK) : pick(RING), v: 80 + Math.floor(Math.random() * 300), age: 0 }); o.neck = o.ring = false; o.st = 'flee'; o.t = 0; g.say(p, `Got $${c} off this one!`, 3) } }
  confiscate() { const n = this.loot.length; this.g.save.loot = []; this.g.persist(); return n }
  /** The person you would rob right now, if any. */
  mark() { const g = this.g, m = g.me; if (g.car || m.down || this.stand || this.arr || g.room) return null; let b: Human | null = null, bd = 2.3; for (const h of g.hs) { if (h.robbed || h.veh || h === g.thief || g.partners.includes(h) || !['walk', 'drunk', 'flee', 'angry', 'stand', 'brawl', 'down', ...(h.who === 'Walt' ? ['npc'] : [])].includes(h.st) || h.ko || Math.abs(h.y - m.y) > 1.4) continue; const d = D(h, m), a = Math.abs(wrap(Math.atan2(h.x - m.x, h.z - m.z) - m.h)); if (d < bd && (a < 1.3 || d < 1)) { b = h; bd = d } } return b }
  pawnNear() { const g = this.g; return !g.car && !g.me.down ? g.city.pawns.find(p => D(p, g.me) < 3.4) || null : null }
  rob() {
    const g = this.g; if (g.state !== 'play' || this.target || g.fade > 0) return; if (g.room) { g.toast('Not in here. Security has cameras in the cameras.', 2.5); return } const pg = g.hs.find(q => q.preg && !g.car && D(q, g.me) < 2.2); if (pg) { const n = Math.min(100, Math.floor(g.save.cash)); g.save.cash -= n; g.persist(); g.snd.bad(); g.me.knock(Math.sin(pg.h) * 3, Math.cos(pg.h) * 3, 2); g.say(pg, 'I am growing a PERSON. What are YOU doing?', 4); g.toast(n ? `She robbed you back. You are out $${n}, and you apologized.` : 'She robbed you back. You had nothing. She was disappointed in you.', 5); return } const h = this.mark(); if (!h) return
    this.target = h; this.hold = 0.85; g.me.h = Math.atan2(h.x - g.me.x, h.z - g.me.z); h.h = g.me.h + Math.PI; if (!h.down) { h.st = 'robbed'; h.t = 0 } g.say(h, pick(HANDS), 2.2)
  }
  private finish(h: Human) {
    if (h.who === 'Walt') { h.robbed = false; if (!h.down) h.st = 'npc'; this.g.toast('He had four dollars, a can opener, and a photograph of a cat. You put it all back. He watched you do it.', 6); this.g.life.cruel('tried to rob a man with nothing'); return }
    if (h.ex) { const g = this.g, n = Math.max(1, Math.round(h.ex * (0.8 + Math.random() * 0.15))); g.save.cash += n; h.ex = 0; h.robbed = true; g.snd.cash(); g.toast(`You mugged ${h.who} and got $${n.toLocaleString()} back. Romance is dead.`, 5); this.karma(-3, 'mugged your ex'); if (!h.down) { h.st = 'flee'; h.t = 0 } if (g.seen(60)) g.addHeat(1); g.persist(); return }
    const g = this.g, S = g.save, cash = 8 + Math.floor(Math.random() * 62), got = [`$${cash}`]; h.robbed = true; S.cash += cash
    if (h.neck) { const n = pick(NECK); S.loot.push({ n, v: 90 + Math.floor(Math.random() * 330), age: 0 }); got.push(n) }
    if (h.ring) { const n = pick(RING); S.loot.push({ n, v: 60 + Math.floor(Math.random() * 520), age: 0 }); got.push(n) }
    const jew = h.neck || h.ring; h.neck = h.ring = false; g.snd.cash(); g.toast('Got ' + got.join(', ') + (jew ? '. Pawn it within 15 minutes.' : '.'), 4); this.karma(jew ? -10 : -6, 'robbery')
    this.duo(h); g.morty.did('rob'); if (!h.down) { h.st = Math.random() < 0.2 ? 'brawl' : 'flee'; h.t = 0 } if (g.seen(60)) g.addHeat(1.2); else if (Math.random() < 0.35) g.addHeat(0.6); g.persist()
  }
  /** Context action on E. Returns true when it was handled. */
  use() {
    const g = this.g, s = this.stand
    if (this.arr) { this.bribe5(); return true }
    if (s?.phase === 'cop' && s.cop) { this.payoff(); return true }
    if (!s && this.loot.length && this.pawnNear()) { this.sell(); return true }
    if (!s && g.save.gem && !g.panel && this.pawnNear()) { if (g.heat) { g.toast('“Not with sirens outside.” Lose the police first.', 3); return true } const p = this.pawnNear()!; g.openPanel({ k: 'haggle', x: p.x, z: p.z, r: 3, name: 'Pawn shop', price: 0 }); return true }
    if (!s && !g.panel && g.mob.near()) { g.mob.open(); return true }
    return false
  }
  private sell() {
    const g = this.g, S = g.save, fresh = S.loot.filter(l => l.age < HOT), hot = S.loot.filter(l => l.age >= HOT), sum = Math.round(fresh.reduce((a, l) => a + l.v, 0) * this.cut)
    if (fresh.length) { S.cash += sum; S.loot = hot; g.snd.cash(); g.toast(`Pawned ${fresh.length} ${fresh.length > 1 ? 'pieces' : 'piece'} for $${sum}. No receipt.`, 4); g.persist() }
    if (hot.length) { const p = this.pawnNear()!; this.stand = { phase: 'call', t: 0, cop: null, x: p.x, z: p.z, sx: 0, sz: 0 }; g.snd.bad(); g.toast('“This stuff is on the hot list. Police are on the way.” Wait, or run?', 7) }
  }
  private payoff() {
    const g = this.g, s = this.stand!, c = this.bribe; if (g.save.cash < c) { g.toast(`The officer wants $${c}. You do not have it. Run!`, 3); return }
    g.save.cash -= c; const n = this.confiscate(); g.snd.cash(); g.say(s.cop!, 'Pleasure doing business.', 3.5); g.toast(`You paid $${c}. The officer kept the jewelry too.`, 5); s.cop!.st = 'walk'; s.cop!.block = -1; this.stand = null; void n
  }
  shoot() {
    const g = this.g, m = g.me; if (g.state !== 'play' || g.car || m.down || this.cd > 0 || this.reload > 0 || g.fade > 0 || this.target) return
    if (g.room) { g.toast('Put that away. Seriously.', 2.5); return }
    this.cd = 0.27; this.mag--; if (this.mag <= 0) { this.reload = 1.4; this.mag = 10 } m.h = g.yaw; m.aim = 0.7
    // aim at the police, brawler or thief closest to the middle of the screen
    let best = 0.3, hit: Human | Vehicle | null = null; const look = (o: Human | Vehicle, wide: number) => { const d = D(o, m); if (d > 48 || d < 0.3 || Math.abs(o.y - m.y) > 12) return; const a = Math.abs(wrap(Math.atan2(o.x - m.x, o.z - m.z) - g.yaw)); const lim = Math.max(best, d < 7 ? 0.6 : 0); if (a < Math.min(lim, wide + 1.2 / d) && g.city.hash.los(m.x, m.z, o.x, o.z, m.y + 1.4)) { best = a; hit = o } }
    for (const h of g.hs) if (!h.down && (h.st === 'cop' || h.st === 'bigcop' || h.st === 'brawl' || h.st === 'mugger' || h === g.thief)) look(h, 0.24)
    if (!hit) for (const v of g.vs) if (v.s.id === 'police' && v.driver && v.hp > 0) look(v, 0.26)
    const t = hit as Human | Vehicle | null, a = t ? Math.atan2(t.x - m.x, t.z - m.z) : g.yaw, L = t ? D(t, m) : 30; m.h = a
    const sx = Math.sin(a), cz = Math.cos(a), mx = m.x + sx * 0.7 + cz * -0.18, mz = m.z + cz * 0.7 + sx * 0.18; g.e.puff(mx, m.y + 1.4, mz, { n: 3, v: 0.4, up: 0.3, l: 0.07, s: 0.3, c: 0xffc060, k: 4 }); for (let i = 1; i < 7; i++) g.e.puff(m.x + sx * L * i / 7, m.y + 1.35, m.z + cz * L * i / 7, { v: 0, up: 0, l: 0.08, s: 0.13, c: 0xffe0a0, k: 3 })
    g.snd.hiss(0.16, 3200, 0.9); g.snd.tone(170, 0.13, 'square', 0.4, 0, 45); g.shake = Math.max(g.shake, 0.32)
    for (const h of g.hs) if (D(h, m) < 38 && (h.st === 'walk' || h.st === 'drunk' || h.st === 'angry')) { h.st = 'flee'; h.t = 0 }
    if (!t) { if (g.seen(60)) g.addHeat(1); return }
    if (t instanceof Vehicle) { t.hp -= 13; g.e.puff(t.x, 0.9, t.z, { n: 8, v: 3, up: 3, l: 0.4, s: 0.12, g: 10, c: 0xffb050, k: 4 }); this.wantedByAll(); return }
    const cop = t.st === 'cop' || t.st === 'bigcop'; g.say(t, cop ? pick(DOWN) : 'Ow! OW! Okay!', 3); t.knock(sx * 4.5, cz * 4.5, 2.2); if (t !== g.thief) t.ko = true
    if (cop) { if (this.stand?.cop === t) this.stand = null; this.karma(-20, 'shot an officer'); this.wantedByAll() } else if (g.seen(60)) g.addHeat(1)
  }
  /** Every officer in the city drops what they are doing. */
  private wantedByAll() {
    const g = this.g; g.heat = 5; g.unseen = 0; if (!this.manhunt) { this.manhunt = true; g.toast('You shot at the police. EVERY cop in the city is coming.', 5); g.snd.bad() }
    for (const v of g.vs) if (v.s.id === 'police' && v.mode !== 'player' && v.mode !== 'cop' && v.driver && v.hp > 0) { v.mode = 'cop'; v.siren = true; v.life = 0; v.turn = null }
  }
  tick(dt: number) {
    const g = this.g, m = g.me, S = g.save; this.cd -= dt; if (this.reload > 0) this.reload -= dt; if (m.aim > 0) m.aim -= dt; if (this.popT > 0 && (this.popT -= dt) <= 0) g.el.pop.dataset.on = ''
    for (const l of S.loot) { const a = l.age; l.age += dt; if (a < HOT && l.age >= HOT) g.toast(`Your ${l.n.toLowerCase()} is hot now. The pawn shop will know.`, 5); else if (a < HOT - 120 && l.age >= HOT - 120) g.toast('Two minutes left to pawn your stolen jewelry.', 4) }
    if (!g.heat) this.manhunt = false
    const h = this.target; if (h) { m.aim = 0.3; m.vx = m.vz = 0; this.hold -= dt; if (m.down || g.car || D(h, m) > 3.6) { if (h.st === 'robbed') { h.st = 'flee'; h.t = 0 } this.target = null } else if (this.hold <= 0) { this.target = null; this.finish(h) } }
    const s = this.stand; if (!s) return; s.t += dt; const p = { x: g.px, z: g.pz }
    if ((s.phase === 'call' || s.phase === 'cop') && Math.hypot(p.x - s.x, p.z - s.z) > RUN) { if (s.cop) s.cop.st = 'cop'; this.stand = null; if (g.heat < 2) { g.heat = 0; g.addHeat(2) } g.toast('You ran. They have your description and you still have the jewelry.', 5); return }
    if (s.phase === 'call') { if (s.t > WAIT) { // the big officer comes in from up the street
      let x = s.x, z = s.z; for (const [a, b] of [[17, 0], [-17, 0], [0, 17], [0, -17], [9, 0], [-9, 0]]) if (!g.city.hash.solid(s.x + a, 1, s.z + b) && g.city.hash.los(s.x + a, s.z + b, s.x, s.z)) { x = s.x + a; z = s.z + b; break }
      const c = g.human(x, z, 'cop'); c.st = 'bigcop'; c.size = 1.36; c.keep = true; c.neck = c.ring = false; c.robbed = true; s.cop = c; s.phase = 'cop'; s.t = 0; g.say(c, 'Nobody move. Especially you.', 4) } return }
    const c = s.cop!; if (c.down) { this.stand = null; return } if (!g.hs.includes(c)) { this.stand = null; return }
    if (s.phase === 'cop' && this.g.pets.tigers && !this.swarm) { c.st = 'cop'; c.taser = false; this.stand = null; if (g.heat < 2) { g.heat = 0; g.addHeat(2) } g.say(c, 'That is a tiger. Backup! BACKUP!', 4); g.pets.growl(); g.toast('The officer wants nothing to do with your tiger. Backup is coming.', 5); return }
    if (s.phase === 'cop') { const d = D(c, p), a = Math.atan2(p.x - c.x, p.z - c.z); c.h += wrap(a - c.h) * Math.min(1, dt * 8); c.sp = d > 4.4 ? (s.t < 5 ? 2.3 : 5.6) : 0; c.x += Math.sin(c.h) * c.sp * dt; c.z += Math.cos(c.h) * c.sp * dt; g.city.hash.push(c, c.y, 0.45, { nx: 0, nz: 0 }); c.y = g.city.height(c.x, c.z, c.y + 0.3)
      if (d < 4.6 && s.t > 5.5 && g.py < 3) { if (g.car) { if (g.car.speed > 3) return; g.exit() } s.phase = 'leap'; s.t = 0; s.sx = c.x; s.sz = c.z; g.say(c, 'TIMBER!', 1.5); g.snd.tone(90, 0.5, 'sawtooth', 0.25, 0, 260) } return }
    if (s.phase === 'leap') { const k = Math.min(1, s.t / 0.55); c.sp = 0; c.x = s.sx + (m.x - s.sx) * k; c.z = s.sz + (m.z - s.sz) * k; c.y = m.y + Math.sin(k * Math.PI) * 1.7 + k * 0.3; c.pitch = 1.45 * k; if (k >= 1) { s.phase = 'pin'; s.t = 0; const a = c.h; m.st = 'player'; m.knock(Math.sin(a) * 2.5, Math.cos(a) * 2.5, 0.8); m.t = -4; g.crushed(22); g.shake = 1; g.snd.crash(0.9); g.e.puff(m.x, 0.3, m.z, { n: 14, v: 3, up: 1.2, l: 0.9, s: 1.2, c: 0x9a8a78 }); const n = this.confiscate(); g.toast(`Tackled!${n ? ` The officer took ${n > 1 ? 'all ' + n + ' pieces of jewelry' : 'the jewelry'}.` : ''}`, 4) } return }
    if (s.phase === 'zap') { c.sp = 0; if (s.t < 1.5) { m.h += Math.sin(s.t * 70) * 0.09; c.aim = 0.3; const k = Math.random(); g.e.puff(c.x + (m.x - c.x) * k, m.y + 0.3 + (1 - k) * 1.1, c.z + (m.z - c.z) * k, { v: 0.2, up: 0.2, l: 0.1, s: 0.22, c: 0x7fd0ff, k: 5 }); g.e.puff(m.x, m.y + 0.4, m.z, { v: 1.4, up: 1.5, l: 0.15, s: 0.16, c: 0xbfe8ff, k: 5 }) } if (s.t > 2.1) { s.t = -99; g.wipe('BUSTED', () => { this.stand = null; g.book(s.fine ?? 50) }) } return }
    c.x = m.x - Math.sin(c.h) * 0.75; c.z = m.z - Math.cos(c.h) * 0.75; c.y = m.y + 0.34; c.pitch = 1.45; c.sp = 0; if (s.t > 1.9) { s.t = -99; g.wipe('BUSTED', () => { this.stand = null; g.book(s.fine ?? 50) }) }
  }
  hud() {
    this.g.txt('tig', this.g.heat && this.g.pets.tigers ? (this.swarm ? 'Tiger outnumbered!' : `Tiger on guard · police ${Math.min(20, this.near)}/20`) : '')
    const g = this.g, E = g.el, k = g.save.karma, L = this.loot; g.txt('karT', `Karma ${k > 0 ? '+' : ''}${k}`); E.karF.style.left = k < 0 ? 50 + k / 2 + '%' : '50%'; E.karF.style.width = Math.abs(k) / 2 + '%'; E.karF.dataset.bad = k < 0 ? '1' : ''
    if (L.length) { const old = Math.max(...L.map(l => l.age)), r = Math.max(0, HOT - old); g.txt('loot', `${L.length} stolen · $${this.worth} · ${r > 0 ? `${Math.floor(r / 60)}:${String(Math.floor(r % 60)).padStart(2, '0')}` : 'HOT'}`); E.loot.dataset.hot = r < 120 ? '1' : '' } else { g.txt('loot', g.save.gem ? 'Fancy necklace · find a pawn shop' : ''); E.loot.dataset.hot = '' }
  }
  prompt(t: boolean) {
    if (this.arr) return `${t ? '' : 'E  '}Bribe the ${this.arr.cop?.taser ? 'taser cop' : 'cop'}, $${this.price} (${Math.max(0, Math.ceil(5 - this.arr.t))})`
    const s = this.stand; if (s?.phase === 'cop') return `${t ? '' : 'E  '}Pay off the officer, $${this.bribe}`; if (s?.phase === 'call') return `Police in ${Math.max(0, Math.ceil(WAIT - s.t))}. Wait or run?`; if (s) return ''
    if (this.loot.length && this.pawnNear()) return `${t ? '' : 'E  '}Pawn the jewelry, $${this.worth}`; if (this.g.save.gem && this.pawnNear()) return `${t ? '' : 'E  '}Sell the fancy necklace`; if (this.g.mob.near()) return `${t ? '' : 'E  '}${this.g.mob.label}`; if (this.target) return 'Hand it over...'
    const h = this.mark(); if (!h) return ''; return `${t ? '' : 'G  '}Rob ${h.ex ? `${h.who} (your $${h.ex.toLocaleString()})` : h.neck && h.ring ? '(necklace and ring)' : h.neck ? '(necklace)' : h.ring ? '(ring)' : '(cash)'}`
  }
}
