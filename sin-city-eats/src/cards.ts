/** Slot odds, blackjack and Texas hold'em rules. No rendering in here so it can be tested alone. */
export interface Card { r: number; s: number }
export const FACE = (c: Card) => (['J', 'Q', 'K', 'A'][c.r - 11] || String(c.r)), SUIT = ['♠', '♥', '♦', '♣']
export function deck(): Card[] { const d: Card[] = []; for (let s = 0; s < 4; s++) for (let r = 2; r < 15; r++) d.push({ r, s }); for (let i = 51; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]] } return d }

export const SYMS = ['7', '★', '♦', '♣', '♥', '🍒']
/** Ordinary machines: pay often enough to be fun, and lose over time (about 76 cents back per dollar). */
export function spin(bet: number, lose = false) {
  const q = lose ? 1 : Math.random(), T: [number, number, number][] = [[0.0012, 100, 0], [0.006, 25, 1], [0.02, 8, 2], [0.07, 3, 3], [0.12, 1, 5]]; let a = 0
  for (const [p, m, s] of T) { a += p; if (q < a) return { reels: m === 1 ? [5, 5, Math.floor(Math.random() * 5)] : [s, s, s], win: bet * m } }
  const x = Math.floor(Math.random() * 5), y = Math.floor(Math.random() * 6); let z = Math.floor(Math.random() * 6); while (z === x || z === y) z = (z + 1) % 6; return { reels: [x, y, z], win: 0 }
}
/** The one machine that is on your side. $20 loads 20 plays. */
export interface Gold { left: number; gap: number; jack?: number }
export const JACKPOTS = [25000, 50000, 100000, 500000]
/** Spins until the next big one: 8 to 12. Saved with the game, so leaving does not reset it. */
const nextJack = () => 8 + Math.floor(Math.random() * 5)
export function goldSpin(g: Gold) {
  g.left--; g.gap--; let win = 1, reels = [Math.floor(Math.random() * 3), 3, 4]
  if (g.gap <= 0) { win += 5; g.gap = Math.random() < 0.5 ? 3 : 6; reels = [5, 5, 2] }
  const q = Math.random(); const J: [number, number][] = [[0.003, 500], [0.008, 250], [0.02, 100], [0.04, 50]]; for (const [p, v] of J) if (q < p) { win += v; reels = v > 200 ? [2, 2, 2] : [1, 1, 1]; break }
  if (!g.jack || g.jack < 1 || g.jack > 12) g.jack = nextJack()
  if (--g.jack <= 0) { win += JACKPOTS[Math.floor(Math.random() * 4)]; reels = [0, 0, 0]; g.jack = nextJack() }
  return { reels, win }
}
/** Clucky Sevens, one per casino: every $25 played on a machine pays back exactly $50, in a random order. The remaining payouts are saved per casino. */
const CLUCK = [[25, 10, 5, 5, 5], [20, 10, 10, 5, 5], [15, 15, 10, 5, 5], [30, 5, 5, 5, 5], [20, 10, 5, 5, 5, 5]]
export function cluckSpin(all: Record<string, number[]>, at: string) {
  let bag = all[at]; if (!bag?.length) { bag = [...CLUCK[Math.floor(Math.random() * CLUCK.length)]]; while (bag.length < 25) bag.push(0); for (let i = 24; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]] } all[at] = bag }
  const win = bag.pop()!, s = win >= 20 ? 0 : win >= 15 ? 1 : win >= 10 ? 3 : 5; return { reels: win ? [s, s, s] : spin(0, true).reels, win }
}

export const total = (h: Card[]) => { let t = 0, a = 0; for (const c of h) { t += c.r === 14 ? 11 : Math.min(10, c.r); if (c.r === 14) a++ } while (t > 21 && a--) t -= 10; return t }
export class Blackjack {
  d: Card[] = []; me: Card[] = []; dl: Card[] = []; bet = 0; on = false; msg = 'Place your bet.'
  constructor(public pay: (n: number) => void) {}
  deal(b: number) { this.d = deck(); this.bet = b; this.pay(-b); this.me = [this.d.pop()!, this.d.pop()!]; this.dl = [this.d.pop()!, this.d.pop()!]; this.on = true; this.msg = 'Hit or stand?'; if (total(this.me) === 21) { this.on = false; if (total(this.dl) === 21) { this.pay(b); this.msg = 'Two blackjacks. Push.' } else { const w = Math.floor(b * 2.5); this.pay(w); this.msg = `Blackjack! You win $${w - b}.` } } }
  hit() { this.me.push(this.d.pop()!); if (total(this.me) > 21) { this.on = false; this.msg = `Bust. You lose $${this.bet}.` } else if (total(this.me) === 21) this.stand() }
  double() { this.pay(-this.bet); this.bet *= 2; this.me.push(this.d.pop()!); if (total(this.me) > 21) { this.on = false; this.msg = `Bust. You lose $${this.bet}.` } else this.stand() }
  stand() { while (total(this.dl) < 17) this.dl.push(this.d.pop()!); this.on = false; const a = total(this.me), b = total(this.dl); if (b > 21 || a > b) { this.pay(this.bet * 2); this.msg = `You win $${this.bet}.` } else if (a === b) { this.pay(this.bet); this.msg = 'Push. Bet returned.' } else this.msg = `Dealer has ${b}. You lose $${this.bet}.` }
}

const NAMES = ['High card', 'Pair', 'Two pair', 'Three of a kind', 'Straight', 'Flush', 'Full house', 'Four of a kind', 'Straight flush']
export const handName = (v: number) => NAMES[Math.floor(v / 15 ** 5)]
function five(c: Card[]) {
  const n = new Map<number, number>(); for (const q of c) n.set(q.r, (n.get(q.r) || 0) + 1); const g = [...n].sort((a, b) => b[1] - a[1] || b[0] - a[0]), rs = g.map(q => q[0]), fl = c.every(q => q.s === c[0].s); let st = 0
  if (n.size === 5) { const s = [...rs].sort((a, b) => b - a); if (s[0] - s[4] === 4) st = s[0]; else if (s[0] === 14 && s[1] === 5) st = 5 }
  const k = st && fl ? 8 : g[0][1] === 4 ? 7 : g[0][1] === 3 && g[1][1] === 2 ? 6 : fl ? 5 : st ? 4 : g[0][1] === 3 ? 3 : g[0][1] === 2 && g[1][1] === 2 ? 2 : g[0][1] === 2 ? 1 : 0, t = st ? [st] : rs
  let v = k; for (let i = 0; i < 5; i++) v = v * 15 + (t[i] || 0); return v
}
export function best(c: Card[]) { if (c.length === 5) return five(c); let b = -1; for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) b = Math.max(b, five(c.filter((_, k) => k !== i && k !== j))); return b }
function equity(h: Card[], board: Card[], n = 50) { let w = 0; for (let i = 0; i < n; i++) { const d = deck().filter(c => ![...h, ...board].some(q => q.r === c.r && q.s === c.s)), o = d.slice(0, 2), b = [...board, ...d.slice(2, 7 - board.length)]; const x = best([...h, ...b]), y = best([...o, ...b]); w += x > y ? 1 : x === y ? 0.5 : 0 } return w / n }
export interface Seat { name: string; cards: Card[]; inn: boolean; you: boolean; did: string }
/** Fixed-bet Texas hold'em: ante, then one round of betting per street. */
export class Poker {
  d: Card[] = []; seats: Seat[] = []; board: Card[] = []; pot = 0; street = 0; phase: 'idle' | 'act' | 'face' = 'idle'; msg = 'Ante up to play a hand.'; show = false
  constructor(public unit: number, public pay: (n: number) => void) {}
  /** Most a single hand can cost. */
  get max() { return this.unit * 9 }
  start() { this.d = deck(); this.board = []; this.pot = 4 * this.unit; this.street = 0; this.show = false; this.pay(-this.unit); this.seats = ['You', 'Dusty', 'Aunt Carol', 'The Accountant'].map((name, i) => ({ name, cards: [this.d.pop()!, this.d.pop()!], inn: true, you: !i, did: 'Ante' })); this.phase = 'act'; this.msg = 'Check, bet or fold.' }
  private foes() { return this.seats.filter(s => !s.you && s.inn) }
  private str(s: Seat) { return equity(s.cards, this.board) }
  private answer(s: Seat, amt: number) { const e = this.str(s); if (e > 0.38 || Math.random() < 0.07) { this.pot += amt; s.did = 'Calls'; return e } s.inn = false; s.did = 'Folds'; return -1 }
  act(a: 'check' | 'bet' | 'call' | 'fold') {
    const u = this.unit, me = this.seats[0]
    if (a === 'fold') { me.inn = false; me.did = 'Folds'; this.end(); return }
    if (a === 'call' && this.phase === 'face') { this.pay(-u); this.pot += u; me.did = 'Calls'; this.next(); return }
    if (this.phase !== 'act') return
    if (a === 'check') { me.did = 'Checks'; let by: Seat | null = null; for (const s of this.foes()) if (!by && (this.str(s) > 0.64 ? Math.random() < 0.75 : Math.random() < 0.06)) { by = s; s.did = 'Bets'; this.pot += u } else if (!by) s.did = 'Checks'; if (by) { for (const s of this.foes()) if (s !== by) this.answer(s, u); this.phase = 'face'; this.msg = `${by.name} bets $${u}. Call or fold?` } else this.next(); return }
    this.pay(-u); this.pot += u; me.did = 'Bets'; let by: Seat | null = null; for (const s of this.foes()) { const e = this.answer(s, u); if (!by && e > 0.84 && Math.random() < 0.55) { by = s; this.pot += u; s.did = 'Raises' } } if (by) { for (const s of this.foes()) if (s !== by) this.answer(s, u); this.phase = 'face'; this.msg = `${by.name} raises $${u}. Call or fold?` } else this.next()
  }
  private next() { if (!this.foes().length) { this.end(); return } if (this.street === 3) { this.end(); return } this.street++; for (let i = 0; i < (this.street === 1 ? 3 : 1); i++) this.board.push(this.d.pop()!); this.phase = 'act'; this.msg = ['', 'The flop.', 'The turn.', 'The river.'][this.street] + ' Check, bet or fold.' }
  private end() {
    this.phase = 'idle'; const me = this.seats[0]; if (!me.inn) { this.msg = 'You folded.'; return } const f = this.foes(); if (!f.length) { this.pay(this.pot); this.msg = `Everyone folded. You take $${this.pot}.`; return }
    this.show = true; const v = [me, ...f].map(s => ({ s, v: best([...s.cards, ...this.board]) })), top = Math.max(...v.map(q => q.v)), w = v.filter(q => q.v === top); if (w.some(q => q.s.you)) { const g = Math.floor(this.pot / w.length); this.pay(g); this.msg = w.length > 1 ? `Split pot with ${handName(top).toLowerCase()}. You get $${g}.` : `${handName(top)}! You win $${g}.` } else this.msg = `${w[0].s.name} wins with ${handName(top).toLowerCase()}.`
  }
}

/** American roulette: 0, 00 and 1 to 36. 37 stands for 00. */
export const WHEEL = [0, 28, 9, 26, 30, 11, 7, 20, 32, 17, 5, 22, 34, 15, 3, 24, 36, 13, 1, 37, 27, 10, 25, 29, 12, 8, 19, 31, 18, 6, 21, 33, 16, 4, 23, 35, 14, 2]
const REDS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36])
export const colorOf = (n: number) => (n === 0 || n === 37 ? 'green' : REDS.has(n) ? 'red' : 'black')
export const label = (n: number) => (n === 37 ? '00' : String(n))
/** Bet name -> does it win on n, and what it pays to one. Plain numbers are written n0 to n37. */
export const OUTSIDE: Record<string, { t: string; pays: number; hit: (n: number) => boolean }> = {
  red: { t: 'Red', pays: 1, hit: n => colorOf(n) === 'red' }, black: { t: 'Black', pays: 1, hit: n => colorOf(n) === 'black' }, odd: { t: 'Odd', pays: 1, hit: n => n > 0 && n < 37 && n % 2 === 1 }, even: { t: 'Even', pays: 1, hit: n => n > 0 && n < 37 && n % 2 === 0 },
  low: { t: '1 to 18', pays: 1, hit: n => n > 0 && n < 19 }, high: { t: '19 to 36', pays: 1, hit: n => n > 18 && n < 37 }, d1: { t: '1st 12', pays: 2, hit: n => n > 0 && n < 13 }, d2: { t: '2nd 12', pays: 2, hit: n => n > 12 && n < 25 }, d3: { t: '3rd 12', pays: 2, hit: n => n > 24 && n < 37 },
}
export const LUCKY = { bet: 'black', amount: 450, pays: 12300000 }
/** Settles a spin. The win includes returned stakes. At the lucky table, exactly $450 on black always pays the big one, wherever the ball lands. */
export function roulette(bets: Record<string, number>, lucky = false, n = Math.floor(Math.random() * 38)) {
  let win = 0; const big = lucky && bets[LUCKY.bet] === LUCKY.amount; for (const k in bets) { const b = bets[k]; if (!b) continue; if (big && k === LUCKY.bet) { win += LUCKY.pays; continue } if (k[0] === 'n') { if (+k.slice(1) === n) win += b * 36 } else if (OUTSIDE[k].hit(n)) win += b * (OUTSIDE[k].pays + 1) } return { n, win, big }
}
