import { useState } from 'react'
import type { Game } from './game'
const THANKS = ['“Mittens thanks you. Mittens has never thanked anyone.”', '“That is a lot of tuna. Bless you.”', '“One of them blinked slowly at you. That is huge.”', '“We will name the next one after you. It will probably bite.”']
const GIFTS: [number, string][] = [[1, 'A can of tuna'], [10, 'A scratching post'], [50, 'A vet visit'], [100, 'A cat castle']]
/** Each $100 is worth a point of karma, up to +100. The screen does not say so: players find out by giving. */
export function Charity({ game, cash }: { game: Game; cash: number }) {
  const [msg, setMsg] = useState('“Every little bit helps the cats. They will not say so.”'), room = 100 - game.save.karma, list = GIFTS.filter(([n]) => n <= room); if (room > 0 && !list.some(([n]) => n === room)) list.push([room, 'Everything on the wish list'])
  const give = (n: number) => { if (game.donate(n)) setMsg(THANKS[Math.floor(Math.random() * THANKS.length)]) }
  return <><p className="sce-gmsg" aria-live="polite">{msg}</p>{room <= 0 && <p className="sce-gsub">The cats have everything they need for now.</p>}<div className="sce-pets">{list.map(([n, what]) => <div key={n} className="sce-pet"><div><b>{what}</b></div><div className="sce-pb"><button className="sce-alt buy" disabled={cash < n * 100} onClick={() => give(n)}>Give ${(n * 100).toLocaleString()}</button></div></div>)}</div>{room > 0 && cash < 100 && <p className="sce-gsub">You need at least $100 to donate.</p>}</>
}
