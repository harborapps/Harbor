import { useState } from 'react'
import type { Game } from './game'
import { AGREED, BILLED, DOWN } from './mob'
const $ = (n: number) => '$' + n.toLocaleString()
/** The other counter at the pawn shop. */
export function HitOrder({ game, cash }: { game: Game; cash: number }) {
  const [ok, setOk] = useState(false)
  if (ok) return <><p className="sce-gmsg" aria-live="polite">“We never met. Buy a guitar on your way out, it looks better.”</p><p className="sce-gsub">You paid {$(DOWN)}. The other {$(AGREED)} is due when it is done.</p></>
  return <><p className="sce-gmsg">He flips the sign to CLOSED. “I know a guy. The guy knows a guy. Mr. Valentine could have an accident.”</p><p className="sce-gsub">{$(DOWN + AGREED)} total. {$(DOWN)} now, and {$(AGREED)} when it is done.</p><div className="sce-acts"><button className="sce-go" disabled={cash < DOWN} onClick={() => { if (game.mob.order()) setOk(true) }}>Pay {$(DOWN)}</button></div>{cash < DOWN && <p className="sce-gsub">“Come back when you are serious.” You need {$(DOWN)}.</p>}</>
}
/** Frankie comes to collect. */
export function MobBill({ game, cash }: { game: Game; cash: number }) {
  const [r, setR] = useState(''), owed = game.save.hit.owed, rows: [string, number][] = [['Balance, as agreed', AGREED], ['Soup', 40000], ['Fuel, parking and valet', 85000], ['Emotional wear and tear', 175000]]
  if (r === 'paid') return <p className="sce-gmsg" aria-live="polite">He counts it. All of it. Out loud. “Pleasure doing business.”</p>
  if (r === 'work') return <><p className="sce-gmsg" aria-live="polite">“A worker. I like that.”</p><p className="sce-gsub">Frankie's three jobs are on your phone. Each one takes $100,000 off, down to the {$(AGREED)} you agreed on. You can also pay the bill from your phone any time.</p></>
  return <><p className="sce-gmsg">“Two hundred? No, no. That was the ESTIMATE.”</p><div className="sce-bill">{rows.map(([n, v]) => <div key={n}><span>{n}</span><span>{$(v)}</span></div>)}<div><b>You owe</b><b>{$(BILLED)}</b></div></div><div className="sce-acts"><button className="sce-go" disabled={cash < owed} onClick={() => { if (game.mob.pay()) setR('paid') }}>Pay {$(owed)}</button><button className="sce-alt" onClick={() => setR('work')}>Work it off</button></div></>
}
