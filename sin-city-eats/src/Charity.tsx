import { useState } from 'react'
import type { Game } from './game'
const THANKS = ['“Bless you. We will not ask where this came from.”', '“You are a wonderful person, as of right now.”', '“The orphans, the puppies and our landlord thank you.”', '“Your conscience has been professionally steam cleaned.”']
/** Donations buy karma instantly at $100 a point, up to +100. */
export function Charity({ game, cash }: { game: Game; cash: number }) {
  const [msg, setMsg] = useState('“Every $100 makes you a slightly better person. Instantly.”'), k = game.save.karma, room = 100 - k, can = Math.min(room, Math.floor(cash / 100)), opts = [1, 10, 50].filter(n => n < room)
  const give = (n: number) => { const got = game.donate(n); if (got) setMsg(`${THANKS[Math.floor(Math.random() * THANKS.length)]} +${got} karma.`) }
  return <><p className="sce-gmsg" aria-live="polite">{msg}</p><p className="sce-gsub">Your karma: {k > 0 ? '+' : ''}{k}. {room > 0 ? 'Good karma gets you bigger tips.' : 'That is as good as a person can get.'}</p><div className="sce-pets">
    {opts.map(n => <div key={n} className="sce-pet"><div><b>+{n} karma</b></div><div className="sce-pb"><button className="sce-alt buy" disabled={can < n} onClick={() => give(n)}>Give ${(n * 100).toLocaleString()}</button></div></div>)}
    {room > 0 && <div className="sce-pet"><div><b>+{room} karma</b><span>All the way to +100</span></div><div className="sce-pb"><button className="sce-alt buy" disabled={can < room} onClick={() => give(room)}>Give ${(room * 100).toLocaleString()}</button></div></div>}</div>{room > 0 && can < 1 && <p className="sce-gsub">You need at least $100 to donate.</p>}</>
}
