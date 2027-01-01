import { useEffect, useReducer, useRef, useState } from 'react'
import { Blackjack, FACE, Poker, SUIT, SYMS, cluckSpin, goldSpin, spin, total, type Card } from './cards'
import { PetShop } from './PetShop'
import { CarLot, Dancer } from './ShopPanels'
import { Charity } from './Charity'
import { Closet, Ending, Garage, PhoneApp } from './PhoneApp'
import { HitOrder, MobBill } from './Hit'
import { TalkBox } from './Talk'
import { Haggle } from './Haggle'
import { RouletteTable } from './Roulette'
import type { Spot } from './casino'
import type { Game } from './game'

const C = ({ c, hid }: { c: Card; hid?: boolean }) => hid ? <span className="sce-card back" aria-label="Face-down card" /> : <span className="sce-card" data-red={c.s === 1 || c.s === 2 ? '1' : ''}>{FACE(c)}<em>{SUIT[c.s]}</em></span>
export function Gamble({ game, spot, cash, onClose }: { game: Game; spot: Spot; cash: number; onClose: () => void }) {
  const pay = (n: number) => { game.save.cash += n; if (n > 0) game.snd.cash(); game.persist() }
  return (
    <div className="sce-gam"><div className="sce-felt" data-k={spot.k}>
      <div className="sce-row"><b className="sce-gname">{spot.k === 'talk' ? '' : spot.name}</b><span className="sce-gcash">${cash.toLocaleString()}</span></div>
      {spot.k === 'talk' ? <TalkBox game={game} first={spot.talk} onClose={onClose} /> : spot.k === 'hit' ? <HitOrder game={game} cash={cash} /> : spot.k === 'mob' ? <MobBill game={game} cash={cash} /> : spot.k === 'phone' ? <PhoneApp game={game} cash={cash} onClose={onClose} /> : spot.k === 'end' ? <Ending id={spot.tab!} /> : spot.k === 'closet' ? <Closet game={game} cash={cash} /> : spot.k === 'garage' ? <Garage game={game} cash={cash} shop={spot.car} /> : spot.k === 'charity' ? <Charity game={game} cash={cash} /> : spot.k === 'haggle' ? <Haggle game={game} /> : spot.k === 'roulette' ? <RouletteTable game={game} spot={spot} cash={cash} /> : spot.k === 'car' ? <CarLot game={game} spot={spot} cash={cash} /> : spot.k === 'dancer' ? <Dancer game={game} spot={spot} cash={cash} onClose={onClose} /> : spot.k === 'pets' ? <PetShop game={game} cash={cash} /> : spot.k === 'slot' ? <Slot game={game} spot={spot} cash={cash} pay={pay} /> : spot.k === 'blackjack' ? <BJ cash={cash} pay={pay} /> : <Pk unit={spot.price} cash={cash} pay={pay} />}
      {spot.k !== 'talk' && <button className="sce-alt sce-leave" onClick={onClose}>{spot.k === 'phone' ? 'Put it away' : spot.k === 'end' ? 'Keep playing' : spot.k === 'closet' || spot.k === 'garage' ? 'Done' : spot.k === 'pets' ? 'Leave the store' : 'Walk away'}</button>}
    </div></div>
  )
}
type P = { cash: number; pay: (n: number) => void }
function Slot({ game, spot, cash, pay }: P & { game: Game; spot: Spot }) {
  const [reels, setReels] = useState([0, 2, 4]), [msg, setMsg] = useState('Good luck.'), [busy, setBusy] = useState(false), tm = useRef(0), gold = game.save.gold
  useEffect(() => () => clearInterval(tm.current), [])
  const left = spot.gold ? gold.left : 0, ok = left > 0 || cash >= spot.price
  const go = () => {
    if (busy || !ok) return; let res: { reels: number[]; win: number }
    if (spot.gold) { if (!gold.left) { gold.left = 20; pay(-spot.price) } res = goldSpin(gold) } else { pay(-spot.price); res = spot.cluck ? cluckSpin((game.save.cluck ||= {}), spot.cluck) : spin(spot.price) }
    // the result is banked now, so leaving mid-spin never loses a win
    if (res.win) { game.save.cash += res.win; try { game.store() } catch { /* private mode */ } }
    setBusy(true); setMsg(' '); let n = 0; clearInterval(tm.current); tm.current = window.setInterval(() => { n++; game.snd.tone(300 + (n % 5) * 60, 0.04, 'square', 0.05); setReels(o => o.map((v, i) => (n > 5 + i * 4 ? res.reels[i] : (v + 1 + i) % 6))); if (n > 15) { clearInterval(tm.current); setReels(res.reels); setBusy(false); game.persist(); if (res.win) game.snd.cash(); if (res.win >= 25000) { game.snd.cash(); setTimeout(() => game.snd.cash(), 350); setTimeout(() => game.snd.cash(), 700) } setMsg(res.win >= 25000 ? `JACKPOT! Pays $${res.win.toLocaleString()}!` : res.win ? `Pays $${res.win}!` : 'Nothing. So close, they will tell you.') } }, 65)
  }
  return <><div className="sce-reels" aria-live="off">{reels.map((s, i) => <span key={i} data-s={s}>{SYMS[s]}</span>)}</div><p className="sce-gmsg" aria-live="polite">{msg}</p>
    <button className="sce-go" disabled={busy || !ok} onClick={go}>{left > 0 ? 'Spin' : `Spin $${spot.price}`}</button>{left > 0 && <p className="sce-gsub">Credits: {left}</p>}{!ok && <p className="sce-gsub">You are out of money. Go deliver something.</p>}</>
}
function BJ({ cash, pay }: P) {
  const g = useRef<Blackjack>(null as any), [bet, setBet] = useState(5), [, up] = useReducer((x: number) => x + 1, 0); if (!g.current) g.current = new Blackjack(pay); const b = g.current; b.pay = pay; const f = (fn: () => void) => () => { fn(); up() }
  return <><p className="sce-gsub">Dealer {b.dl.length > 0 && !b.on ? total(b.dl) : ''}</p><div className="sce-hand">{b.dl.map((c, i) => <C key={i} c={c} hid={b.on && i === 1} />)}</div><p className="sce-gsub">You {b.me.length ? total(b.me) : ''}</p><div className="sce-hand">{b.me.map((c, i) => <C key={i} c={c} />)}</div><p className="sce-gmsg" aria-live="polite">{b.msg}</p>
    {b.on ? <div className="sce-acts"><button className="sce-go" onClick={f(() => b.hit())}>Hit</button><button className="sce-go" onClick={f(() => b.stand())}>Stand</button>{b.me.length === 2 && cash >= b.bet && <button className="sce-alt" onClick={f(() => b.double())}>Double</button>}</div>
      : <><div className="sce-acts">{[5, 25, 100, 500].map(v => <button key={v} className="sce-alt" aria-pressed={bet === v} disabled={cash < v} onClick={() => setBet(v)}>${v}</button>)}</div><div className="sce-acts"><button className="sce-go" disabled={cash < bet} onClick={f(() => b.deal(bet))}>Deal for ${bet}</button></div></>}</>
}
function Pk({ unit, cash, pay }: P & { unit: number }) {
  const g = useRef<Poker>(null as any), [, up] = useReducer((x: number) => x + 1, 0); if (!g.current) g.current = new Poker(unit, pay); const k = g.current; k.pay = pay; const f = (a: 'check' | 'bet' | 'call' | 'fold') => () => { k.act(a); up() }
  return <><div className="sce-seats">{k.seats.filter(s => !s.you).map(s => <div key={s.name} data-out={s.inn ? '' : '1'}><b>{s.name}</b><div className="sce-hand sm">{s.cards.map((c, i) => <C key={i} c={c} hid={!(k.show && s.inn)} />)}</div><small>{s.did}</small></div>)}</div>
    {k.seats.length > 0 && <><p className="sce-gsub">Pot ${k.pot}</p><div className="sce-hand">{k.board.map((c, i) => <C key={i} c={c} />)}</div><p className="sce-gsub">Your hand</p><div className="sce-hand">{k.seats[0].cards.map((c, i) => <C key={i} c={c} />)}</div></>}
    <p className="sce-gmsg" aria-live="polite">{k.msg}</p><div className="sce-acts">
      {k.phase === 'idle' && <button className="sce-go" disabled={cash < k.max} onClick={() => { k.start(); up() }}>Ante ${unit}</button>}
      {k.phase === 'act' && <><button className="sce-go" onClick={f('check')}>Check</button><button className="sce-go" onClick={f('bet')}>Bet ${unit}</button></>}
      {k.phase === 'face' && <button className="sce-go" onClick={f('call')}>Call ${unit}</button>}{k.phase !== 'idle' && <button className="sce-alt" onClick={f('fold')}>Fold</button>}</div>
    {k.phase === 'idle' && cash < k.max && <p className="sce-gsub">You need ${k.max} to sit down here.</p>}</>
}
