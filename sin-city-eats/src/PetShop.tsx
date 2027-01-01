import { useState } from 'react'
import type { Game } from './game'
import { PETS, petRoom } from './pets'
export function PetShop({ game, cash }: { game: Game; cash: number }) {
  const MAX_PETS = petRoom(game), own = game.save.pets, [msg, setMsg] = useState('Everything here is friendly. Mostly.')
  return <><p className="sce-gmsg" aria-live="polite">{msg}</p><div className="sce-pets">{PETS.map(p => { const n = own.filter(o => o === p.id).length; return (
    <div key={p.id} className="sce-pet"><div><b>{p.name}{n > 0 ? ` x${n}` : ''}</b><span>{p.desc}</span></div><div className="sce-pb">{n > 0 && <button className="sce-alt" onClick={() => { game.pets.release(p.id); setMsg(`One ${p.name.toLowerCase()} went to live on a farm. A real one.`) }}>Release</button>}
      <button className="sce-alt buy" disabled={cash < p.price || own.length >= MAX_PETS} onClick={() => { if (game.pets.buy(p.id)) setMsg(p.id === 'tiger' ? 'One tiger. No refunds, no questions.' : `One ${p.name.toLowerCase()}, all yours.`) }}>Buy ${p.price}</button></div></div>) })}
    {game.life.crew.tunaRows().map(([n, d, k, a, b]) => <div key={k} className="sce-pet"><div><b>{n}{game.save.lf[k] ? ` x${game.save.lf[k]}` : ''}</b><span>{d}</span></div><div className="sce-pb"><button className="sce-alt buy" disabled={cash < a} onClick={() => { if (game.life.crew.buyCans(k, 1, a)) setMsg('“Is it for your cat?” “Somebody else\'s.” “Hm. Depends on the cat.”') }}>Can ${a}</button><button className="sce-alt buy" disabled={cash < b} onClick={() => { if (game.life.crew.buyCans(k, 10, b)) setMsg('“Which one is better?” “Depends on the cat.”') }}>Ten ${b}</button></div></div>)}</div>
    {own.length >= MAX_PETS && <p className="sce-gsub">{MAX_PETS} animals is the most you can walk at once.</p>}</>
}
