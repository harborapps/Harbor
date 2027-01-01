import { useState } from 'react'
import type { Club } from './club'
import { SERVICES } from './club'
import type { Spot } from './casino'
import type { Game } from './game'
import { MAX_PARTNERS } from './partner'
export function CarLot({ game, spot, cash }: { game: Game; spot: Spot; cash: number }) {
  const [sold, setSold] = useState(false), l = game.dealer.lots.find(q => q.x === spot.x && q.z === spot.z), full = game.save.cars.length >= game.world.spaces; if (sold) return <p className="sce-gmsg">Sold! It is waiting at the curb. No returns, no eye contact.</p>; if (!l) return null
  return <><p className="sce-gmsg">{l.desc}</p><p className="sce-gsub">{l.gold ? 'While you are driving it, police leave you alone and you take no damage. Step out and all of that stops.' : `${l.slow ? 'Odometer: eleven miles. All of them fast.' : 'Odometer: broken. Rust: included.'} Top speed: ${Math.round(l.v.vmax * 2.237)} mph, probably.`}</p><button className="sce-go" disabled={cash < l.price || full} onClick={() => { if (game.dealer.buy(l)) setSold(true) }}>Buy for ${l.price.toLocaleString()}</button>{cash < l.price && <p className="sce-gsub">You are ${(l.price - cash).toLocaleString()} short.</p>}{full && <p className="sce-gsub">Your garage is full. Sell a car from the pause menu first.</p>}</>
}
export function Dancer({ game, spot, cash, onClose }: { game: Game; spot: Spot; cash: number; onClose: () => void }) {
  const club = game.room as unknown as Club, d = club?.dancers?.[spot.i ?? 0], full = game.partners.length >= MAX_PARTNERS; if (!d) return null
  return <><p className="sce-gmsg">“Hi, gorgeous. Is that chowder?”</p><div className="sce-pets">{SERVICES.map(s => <div key={s.id} className="sce-pet"><div><b>{s.name}</b><span>{s.desc} {s.perk}</span></div><div className="sce-pb"><button className="sce-alt buy" disabled={cash < s.price} onClick={() => { onClose(); game.service(s.id) }}>${s.price}</button></div></div>)}
    <div className="sce-pet"><div><b>Hire {spot.name}</b><span>{full ? 'You already have 5 partners. That is plenty.' : `Quits the club and joins your crew full time. ${d.fem ? 'She' : 'He'} fights cops and thieves.`}</span></div><div className="sce-pb"><button className="sce-alt buy" disabled={cash < spot.price || full} onClick={() => { onClose(); game.hire(spot) }}>${spot.price.toLocaleString()}</button></div></div></div></>
}
