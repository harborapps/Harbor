import { useEffect, useRef, useState } from 'react'
import '@fontsource/bungee/400.css'
import '@fontsource/barlow-condensed/500.css'
import '@fontsource/barlow-condensed/600.css'
import './game.css'
import { MAPS, UPGRADES } from './data'
import type { Game, Save } from './game'

type Phase = 'loading' | 'menu' | 'play' | 'pause'
export function SinCityEats() {
  const root = useRef<HTMLDivElement>(null), game = useRef<Game | null>(null)
  const [phase, setPhase] = useState<Phase>('loading'), [map, setMap] = useState('strip'), [err, setErr] = useState(''), [muted, setMuted] = useState(false)
  const [save, setSave] = useState<Save>({ cash: 0, done: 0, stars: 0, best: 0, up: {}, karma: 0, loot: [] }), [shop, setShop] = useState(false)
  useEffect(() => {
    let dead = false
    import('./game').then(({ Game }) => {
      if (dead || !root.current) return
      try { const g = new Game(root.current, { state: setPhase, save: s => setSave({ ...s }) }); game.current = g; setSave(g.save); if (location.search.includes('debug')) (window as any).__sce = g; return g.load('strip') } catch (e) { console.error(e); setErr('This browser could not start 3D graphics. Try an up-to-date Chrome, Edge, Firefox or Safari.') }
    }).catch(e => { console.error(e); setErr('The game failed to load. Check your connection and refresh.') })
    return () => { dead = true; game.current?.dispose(); game.current = null }
  }, [])
  const choose = (id: string) => { if (id === map && phase === 'menu') return; setMap(id); void game.current?.load(id) }
  const hud = phase === 'play' || phase === 'pause'
  const Shop = (
    <div className="sce-shop">
      {UPGRADES.map(u => { const l = save.up[u.id] || 0, c = u.cost[l]; return (
        <button key={u.id} className="sce-up" disabled={l > 2 || save.cash < c} onClick={() => game.current?.buy(u.id)}><b>{u.name} {l > 0 ? `Lv ${l}` : ''}<em>{l > 2 ? 'MAXED' : `$${c}`}</em></b><span>{u.desc}</span></button>
      ) })}
    </div>
  )
  const Keys = <><p className="sce-keys sce-tk">Left stick moves and steers. Drag anywhere else to look around. Push the stick all the way to sprint. <b>Take</b> steals the nearest ride, <b>Rob</b> takes cash and jewelry. Purple dots are pawn shops. Tap the round map to see the whole city.</p><p className="sce-keys sce-kk"><b>WASD</b> move and drive · <b>Mouse</b> look · <b>Shift</b> sprint · <b>E</b> steal, get in or out · <b>F</b> or click to punch · <b>G</b> rob · <b>X</b> or right-click to shoot · <b>Space</b> jump or handbrake · <b>H</b> horn · <b>R</b> radio · <b>M</b> map · <b>Y / N</b> take or skip an order · Helicopter: <b>Space</b> up, <b>Shift</b> down</p></>
  return (
    <main ref={root} className="sce">
      <div data-h="view" className="sce-view" />
      <div className="sce-vig" /><div data-h="hurt" className="sce-hurt" />
      <div className="sce-hud" hidden={!hud}>
        <div data-h="bubs" />
        <section data-h="order" className="sce-order" aria-live="polite">
          <div className="sce-row"><span data-h="oHead" className="sce-head" /><span data-h="time" className="sce-time" /></div>
          <div data-h="oFood" className="sce-foodn" /><div data-h="oFrom" className="sce-from" /><div data-h="oNote" className="sce-note" /><div data-h="oPay" className="sce-pay" />
          <div className="sce-yn"><button data-h="yes">Take it<span className="sce-kk"> (Y)</span></button><button data-h="no">Skip<span className="sce-kk"> (N)</span></button></div>
          <div data-h="food" className="sce-food">
            <div className="sce-bar"><span data-h="tempT">Hot</span><div className="sce-trk"><i data-h="tempF" /></div></div>
            <div className="sce-bar"><span data-h="qT">Perfect</span><div className="sce-trk q"><i data-h="qF" /></div></div>
          </div>
        </section>
        <div className="sce-tr"><div data-h="cash" className="sce-cash" /><div data-h="rate" className="sce-rate" /><div className="sce-kar"><span data-h="karT">Karma 0</span><div className="sce-trk k"><i data-h="karF" /></div></div><div data-h="loot" className="sce-loot" /><div data-h="want" className="sce-want" /><button className="sce-pbtn" onClick={() => game.current?.pause()}>Pause</button></div>
        <div data-h="toast" className="sce-toast" role="status" /><div data-h="pop" className="sce-pop" /><div data-h="prompt" className="sce-prompt" />
        <div data-h="bust" className="sce-bust">GETTING BUSTED<div className="sce-trk r"><i data-h="bustF" /></div></div>
        <div className="sce-mini"><canvas data-h="mini" width={176} height={176} /><div data-h="dist" className="sce-dist" />
          <div className="sce-hp"><div>You<div className="sce-trk r"><i data-h="hpF" /></div></div><div data-h="carHp">Ride<div className="sce-trk"><i data-h="carF" /></div></div></div>
        </div>
        <div data-h="spdW" className="sce-spd"><b data-h="spd">0</b><span data-h="alt">MPH</span></div>
        <div data-h="pad" className="sce-pad" data-mode="foot">
          <div data-h="stick" className="sce-stick"><i data-h="nub" /></div>
          <button data-h="bGas" className="sce-b gas">GAS</button><button data-h="bBrake" className="sce-b brk">BRAKE</button><button data-h="bUse" className="sce-b use">TAKE</button><button data-h="bA" className="sce-b dr">DRIFT</button><button data-h="bHorn" className="sce-b hn">HORN</button>
        </div>
        <div data-h="review" className="sce-review"><div data-h="rStars" className="sce-stars" /><p data-h="rText" /><small data-h="rWho" /><p data-h="rPay" /></div>
        <div data-h="big" className="sce-big"><canvas data-h="bigC" /></div>
        <div data-h="cut" className="sce-cut"><b data-h="cutT" /></div>
      </div>
      {(phase === 'menu' || phase === 'loading') && (
        <div className="sce-menu">
          {shop ? <div><h2 className="sce-h2">Gear up</h2><p className="sce-lede">You have ${save.cash.toLocaleString()}. None of it is taxed.</p>{Shop}<div className="sce-acts"><button className="sce-alt" onClick={() => setShop(false)}>Back</button></div></div> : <>
            <div><h1 className="sce-title">Sin City <span>Eats</span></h1><p className="sce-lede">{err || 'Deliver the food hot. Steal whatever gets you there. Do not let anybody touch the bag.'}</p></div>
            <div>
              <div className="sce-maps">{MAPS.map(m => <button key={m.id} className="sce-map" aria-pressed={map === m.id} disabled={phase === 'loading'} onClick={() => choose(m.id)}><b>{m.name}</b><span>{m.blurb}</span></button>)}</div>
              <div className="sce-acts"><button className="sce-go" disabled={phase === 'loading'} onClick={() => game.current?.play()}>{phase === 'loading' ? (err ? 'Unavailable' : 'Building Vegas...') : 'Start shift'}</button><button className="sce-alt" onClick={() => setShop(true)}>Gear, ${save.cash.toLocaleString()}</button></div>
              {Keys}
            </div></>}
        </div>
      )}
      {phase === 'pause' && (
        <div className="sce-menu"><div><h2 className="sce-h2">On break</h2><p className="sce-lede">{save.done} delivered{save.done > 0 ? `, ${(save.stars / save.done).toFixed(1)} star average, best single payout $${save.best}` : ''}. ${save.cash.toLocaleString()} in the bank. Karma {save.karma > 0 ? '+' : ''}{save.karma}: deliver hot and on time to raise it. Good karma means better tips.</p>{Shop}</div>
          <div><div className="sce-acts"><button className="sce-go" onClick={() => game.current?.play()}>Back to work</button><button className="sce-alt" onClick={() => { const m = !muted; setMuted(m); game.current?.snd.mute(m) }}>{muted ? 'Sound off' : 'Sound on'}</button><button className="sce-alt" onClick={() => { void game.current?.load(map) }}>Change map</button></div>{Keys}</div></div>
      )}
    </main>
  )
}
