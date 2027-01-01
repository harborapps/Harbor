import { useState } from 'react'
import type { Game } from './game'
import type { Talk } from './folk'
/** Anybody who has something to say, and what you can say back. */
export function TalkBox({ game, first, onClose }: { game: Game; first: Talk; onClose: () => void }) {
  const [t, setT] = useState(first), [s, setS] = useState(''), go = (f: () => Talk | void) => { const was = game.panel, n = f(); if (n) { setT(n); setS('') } else if (was && game.panel === was) onClose() }
  return <><p className="sce-talkn">{t.name}</p><p className="sce-talk" aria-live="polite">{t.text}</p>
    {t.ask && <form className="sce-ask" onSubmit={e => { e.preventDefault(); if (s.trim()) go(() => t.ask!.f(s.trim())) }}><input value={s} onChange={e => setS(e.target.value)} placeholder={t.ask.hint} aria-label={t.ask.hint} maxLength={120} autoComplete="off" enterKeyHint="send" /><button className="sce-alt buy" type="submit" disabled={!s.trim()}>Say it</button></form>}
    <div className="sce-says">{t.opts.map((o, i) => <button key={o.t + i} className={'sce-alt' + (o.buy ? ' buy' : '')} disabled={o.off} onClick={() => (o.f ? go(o.f) : onClose())}>{o.t}</button>)}<button className="sce-alt" onClick={onClose}>{t.bye || 'Goodbye'}</button></div></>
}
