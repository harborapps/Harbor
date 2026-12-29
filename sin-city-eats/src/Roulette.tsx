import { useEffect, useRef, useState } from 'react'
import { OUTSIDE, WHEEL, colorOf, label, roulette } from './cards'
import type { Spot } from './casino'
import type { Game } from './game'
const CHIPS = [5, 25, 50, 100, 500, 5000], MAX = 50000, A = 360 / 38
const wedge = (i: number) => { const p = (r: number, a: number) => `${(100 + r * Math.sin(a * Math.PI / 180)).toFixed(2)} ${(100 - r * Math.cos(a * Math.PI / 180)).toFixed(2)}`; return `M${p(94, (i - 0.5) * A)}A94 94 0 0 1 ${p(94, (i + 0.5) * A)}L${p(56, (i + 0.5) * A)}A56 56 0 0 0 ${p(56, (i - 0.5) * A)}Z` }
export function RouletteTable({ game, spot, cash }: { game: Game; spot: Spot; cash: number }) {
  const [chip, setChip] = useState(25), [bets, setBets] = useState<Record<string, number>>({}), [prev, setPrev] = useState<Record<string, number>>({}), [turn, setTurn] = useState(0), [busy, setBusy] = useState(false), [msg, setMsg] = useState('Place your bets.'), [last, setLast] = useState<number[]>([]), tm = useRef(0), tick = useRef(0)
  useEffect(() => () => { clearTimeout(tm.current); clearInterval(tick.current) }, [])
  const sum = Object.values(bets).reduce((a, b) => a + b, 0), can = (n: number) => sum + n <= Math.min(cash, MAX)
  const put = (k: string) => { if (busy) return; if (!can(chip)) { setMsg(sum + chip > MAX ? 'Table limit is $50,000 a spin.' : 'You do not have that much left.'); return } setBets(b => ({ ...b, [k]: (b[k] || 0) + chip })); game.snd.tone(900, 0.04, 'square', 0.05) }
  const go = () => {
    if (busy || !sum || sum > cash) return; const r = roulette(bets, !!spot.gold), stake = sum; game.save.cash -= stake; game.persist()
    // the result is banked now, so walking away mid-spin never loses a win
    if (r.win) { game.save.cash += r.win; try { game.store() } catch { /* private mode */ } }
    setPrev(bets); setBusy(true); setMsg('No more bets.'); const stop = -WHEEL.indexOf(r.n) * A; setTurn(t => { const base = Math.ceil(t / 360) * 360 + 360 * 5; return base + ((stop % 360) + 360) % 360 }); let k = 0; tick.current = window.setInterval(() => { if (++k % (k < 22 ? 1 : k < 34 ? 2 : 4) === 0) game.snd.tone(1500 + Math.random() * 500, 0.02, 'square', 0.03) }, 75)
    tm.current = window.setTimeout(() => { clearInterval(tick.current); setBusy(false); setBets({}); setLast(l => [r.n, ...l].slice(0, 8)); game.persist(); const net = r.win - stake, at = `${label(r.n)} ${colorOf(r.n)}. `; if (r.win) game.snd.cash(); else game.snd.tone(180, 0.25, 'sawtooth', 0.08); if (r.big) for (const d of [300, 600, 900]) setTimeout(() => game.snd.cash(), d); setMsg(at + (r.big ? `The house pays you $${r.win.toLocaleString()}!` : net > 0 ? `You win $${net.toLocaleString()}.` : r.win ? net === 0 ? 'You break even.' : `You get back $${r.win.toLocaleString()} of $${stake.toLocaleString()}.` : `You lose $${stake.toLocaleString()}.`)) }, 3700)
  }
  const cell = (k: string, t: string, c: string) => <button key={k} className="sce-rn" data-c={c} disabled={busy} aria-label={`${t}${bets[k] ? `, $${bets[k]} bet` : ''}`} onClick={() => put(k)}>{t}{bets[k] > 0 && <i>{bets[k] >= 1000 ? `${+(bets[k] / 1000).toFixed(1)}K` : bets[k]}</i>}</button>
  return <div className="sce-rou">
    <div className="sce-rtop"><div className="sce-wheel" role="img" aria-label="Roulette wheel"><svg viewBox="0 0 200 200" style={{ transform: `rotate(${turn}deg)` }}><circle cx="100" cy="100" r="99" className="rim" />{WHEEL.map((n, i) => <g key={n}><path d={wedge(i)} className={colorOf(n)} /><text x="100" y="19" transform={`rotate(${i * A} 100 100)`}>{label(n)}</text></g>)}<circle cx="100" cy="100" r="54" className="hub" /><path d="M100 60v80M60 100h80" className="arm" /></svg><b /></div>
      <div><p className="sce-gmsg" aria-live="polite">{msg}</p><div className="sce-last">{last.map((n, i) => <span key={i} data-c={colorOf(n)}>{label(n)}</span>)}</div></div></div>
    <div className="sce-chips" role="group" aria-label="Chip size">{CHIPS.map(c => <button key={c} aria-pressed={chip === c} disabled={busy} onClick={() => setChip(c)}>${c >= 1000 ? `${c / 1000}K` : c}</button>)}</div>
    <div className="sce-rgrid">{cell('n0', '0', 'green')}{cell('n37', '00', 'green')}{Array.from({ length: 36 }, (_, i) => cell(`n${i + 1}`, String(i + 1), colorOf(i + 1)))}</div>
    <div className="sce-rout">{Object.entries(OUTSIDE).map(([k, o]) => cell(k, o.t, k === 'red' || k === 'black' ? k : 'felt'))}</div>
    <div className="sce-acts"><button className="sce-go" disabled={busy || !sum || sum > cash} onClick={go}>{sum ? `Spin, $${sum.toLocaleString()} down` : 'Spin'}</button><button className="sce-alt" disabled={busy || !sum} onClick={() => setBets({})}>Clear</button>{!sum && Object.keys(prev).length > 0 && <button className="sce-alt" disabled={busy || Object.values(prev).reduce((a, b) => a + b, 0) > cash} onClick={() => setBets(prev)}>Same bet</button>}</div>
  </div>
}
