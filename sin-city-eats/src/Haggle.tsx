import { useState } from 'react'
import { NECKLACE, OFFERS } from './bags'
import type { Game } from './game'
const LINES = ['“Costume jewelry. Pretty, though. I will do you a favor.”', '“Okay, okay. It might be real. My wife would kill me for this.”', '“You are killing me. This is my final offer. I mean it this time.”'], $ = (n: number) => '$' + n.toLocaleString()
/** Three lowball offers. Stay firm through all of them and the shop pays in full. */
export function Haggle({ game }: { game: Game }) {
  const [n, setN] = useState(0), [paid, setPaid] = useState(0), sell = (p: number) => { game.bags.sellNecklace(p); setPaid(p) }
  if (paid) return <><p className="sce-gmsg" aria-live="polite">{paid === NECKLACE ? '“FINE. The full price. Do not tell my wife.”' : '“Deal! No take-backs!” He is smiling far too much.'}</p><p className="sce-gsub">You got {$(paid)} for the necklace.{paid < NECKLACE ? ` It was worth ${$(NECKLACE)}.` : ''}</p></>
  return <><p className="sce-gmsg" aria-live="polite">{LINES[n]}</p><p className="sce-gsub">His offer: {$(OFFERS[n])}. You want {$(NECKLACE)}.</p><div className="sce-acts"><button className="sce-go" onClick={() => (n < 2 ? (setN(n + 1), game.snd.tone(420, 0.1, 'square', 0.06)) : sell(NECKLACE))}>Stay firm</button><button className="sce-alt" onClick={() => sell(OFFERS[n])}>Take {$(OFFERS[n])}</button></div></>
}
