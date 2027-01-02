import { useEffect, useRef, useState } from 'react'
import '@fontsource/bungee/400.css'
import '@fontsource/barlow-condensed/500.css'
import '@fontsource/barlow-condensed/600.css'
import './game.css'
import { MAPS, UPGRADES } from './data'
import { blankSave } from './extra'
import type { Spot } from './casino'
import { Gamble } from './Gamble'
import type { Game, Save } from './game'
import { SLOTS, erase, readAll, restore, write, type SaveFile, type SlotId } from './saves'

type Phase = 'loading' | 'menu' | 'play' | 'pause'
export function SinCityEats() {
  const root = useRef<HTMLDivElement>(null), game = useRef<Game | null>(null)
  const [phase, setPhase] = useState<Phase>('loading'), [map, setMap] = useState('strip'), [err, setErr] = useState(''), [muted, setMuted] = useState(false)
  const [save, setSave] = useState<Save>(blankSave()), [view, setView] = useState<'main' | 'gear' | 'saves' | 'who'>('main'), [spot, setSpot] = useState<Spot | null>(null)
  const [slots, setSlots] = useState<Record<SlotId, SaveFile | null>>({ auto: null, 1: null, 2: null, 3: null }), [note, setNote] = useState(''), [sure, setSure] = useState(false), [adult, setAdult] = useState(() => { try { return localStorage.getItem('sin-city-eats-18') === 'yes' } catch { return false } }), [minor, setMinor] = useState(false)
  useEffect(() => { if (phase === 'menu' || phase === 'pause') { setSlots(readAll()); setNote(''); setSure(false) } if (phase === 'play') setView('main') }, [phase, view])
  useEffect(() => {
    let dead = false
    import('./game').then(({ Game }) => {
      if (dead || !root.current) return
      try { const g = new Game(root.current, { state: setPhase, save: s => setSave({ ...s }), panel: setSpot }); game.current = g; setSave(g.save); if (location.search.includes('debug')) Object.assign(window, { __sce: g, __load: (f: SaveFile) => restore(g, f) }); return g.load('strip') } catch (e) { console.error(e); setErr('This browser could not start 3D graphics. Try an up-to-date Chrome, Edge, Firefox or Safari.') }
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
  const load = (f: SaveFile) => { setMap(f.map); setView('main'); void restore(game.current!, f) }
  const start = () => { if (!save.gender) setView('who'); else game.current?.play() }
  const Who = <div className="sce-acts" role="group" aria-label="Play as">{([['m', 'Play as Joe'], ['f', 'Play as Samantha']] as const).map(([g, t]) => <button key={g} className="sce-alt" aria-pressed={save.gender === g} onClick={() => { game.current?.setGender(g); if (view === 'who') { setView('main'); game.current?.play() } }}>{t}</button>)}</div>
  const when = (f: SaveFile) => new Date(f.when).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
  const Saves = <div className="sce-slots">{SLOTS.map(s => { const f = slots[s]; return <div key={s} className="sce-slot"><div><b>{s === 'auto' ? 'Autosave' : `Slot ${s}`}</b><span>{f ? `${MAPS.find(m => m.id === f.map)?.name} · $${f.save.cash.toLocaleString()} · ${f.save.done} delivered${(f.partners || (f.partner ? [f.partner] : [])).length ? ` · with ${(f.partners || [f.partner!]).map(q => q.who).join(', ')}` : ''} · ${when(f)}` : 'Empty'}</span></div><div className="sce-acts">
    {phase === 'pause' && s !== 'auto' && <button className="sce-alt" onClick={() => { const ok = write(game.current!, s); setNote(ok ? `Saved to slot ${s}.` : 'This browser is blocking saves (private mode?).'); setSlots(readAll()) }}>Save here</button>}{f && <button className="sce-alt" onClick={() => load(f)}>Load</button>}{f && s !== 'auto' && <button className="sce-alt" onClick={() => { erase(s); setSlots(readAll()) }}>Delete</button>}</div></div> })}<p className="sce-keys" aria-live="polite">{note || 'Saves live in this browser on this device. The game also autosaves every 15 seconds.'}</p></div>
  const Keys = <><p className="sce-keys sce-tk">Left stick moves and steers. Drag anywhere else to look around. Push the stick all the way to sprint. <b>Take</b> steals the nearest ride, <b>Rob</b> takes cash and jewelry. <b>Chat</b> asks someone out. Purple squares are pawn shops, gold dots are casinos, the green dot is the pet store, the mustard dot is Sour Morty. Blue is the car dealer, pink is the night club, white is the cat charity. The light blue dot is home. Glowing rings are doors you can walk through. People like you, tiger and all, once your karma reaches 50. Brown paper bags on the sidewalk are a gamble. <b>Phone</b> has jobs, property and your cars. In a forklift or the skid steer: slide the forks or bucket under something, then hold <b>RAISE</b>. Pull the skid steer up to an attachment to release the one you have or connect the new one. The mulcher eats palm trees. In a plane: <b>GAS</b> for speed, stick up to climb. Tap the round map to see the whole city, then pinch to zoom, drag to scroll, and tap a place for directions.</p><p className="sce-keys sce-kk"><b>WASD</b> move and drive · <b>Mouse</b> look · <b>Shift</b> sprint · <b>E</b> steal, get in or out · <b>F</b> or click to punch · <b>G</b> rob · <b>T</b> chat someone up · <b>X</b> or right-click to shoot · <b>Space</b> jump or handbrake · <b>Shift</b> nitrous in a car · <b>H</b> horn · <b>R</b> radio · <b>M</b> map · <b>J</b> or <b>Tab</b> phone · <b>Y / N</b> take or skip an order · Forklift and skid steer: <b>Q</b> raise, <b>Z</b> lower, <b>B</b> connect or release an attachment · Helicopter: <b>Space</b> up, <b>Shift</b> down · Plane: <b>Space</b> faster, <b>Shift</b> slower, <b>W / S</b> climb and dive</p></>
  return (
    <main ref={root} className="sce">
      <div data-h="view" className="sce-view" />
      <div className="sce-vig" /><div data-h="hurt" className="sce-hurt" />
      <div className="sce-hud" hidden={!hud || phase === 'pause'}>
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
        <section data-h="mis" className="sce-order sce-mis" aria-live="polite"><div className="sce-row"><span data-h="mHead" className="sce-head" /><span data-h="mTime" className="sce-time" /></div><div data-h="mObj" className="sce-foodn" /><div data-h="mSub" className="sce-note" /><div data-h="mBar" className="sce-mbar"><div className="sce-bar"><span data-h="mBarT" /><div className="sce-trk"><i data-h="mBarF" /></div></div></div></section>
        <div className="sce-tr"><div data-h="cash" className="sce-cash" /><div data-h="rate" className="sce-rate" /><div className="sce-kar"><span data-h="karT">Karma 0</span><div className="sce-trk k"><i data-h="karF" /></div></div><div data-h="loot" className="sce-loot" /><div data-h="want" className="sce-want" /><div data-h="tig" className="sce-tig" /><div data-h="job" className="sce-tig" /><div className="sce-tb"><button data-h="bPhone" className="sce-pbtn">Phone<i data-h="phoneN" /></button><button className="sce-pbtn" onClick={() => game.current?.pause()}>Pause</button></div></div>
        <div data-h="toast" className="sce-toast" role="status" /><div data-h="pop" className="sce-pop" /><div data-h="prompt" className="sce-prompt" />
        <div data-h="bust" className="sce-bust">GETTING BUSTED<div className="sce-trk r"><i data-h="bustF" /></div></div>
        <div className="sce-mini"><canvas data-h="mini" width={176} height={176} /><div data-h="dist" className="sce-dist" />
          <div className="sce-hp"><div>You<div className="sce-trk r"><i data-h="hpF" /></div></div><div data-h="carHp">Ride<div className="sce-trk"><i data-h="carF" /></div></div></div>
        </div>
        <div data-h="spdW" className="sce-spd"><b data-h="spd">0</b><span data-h="alt">MPH</span></div>
        <div data-h="pad" className="sce-pad" data-mode="foot">
          <div data-h="stick" className="sce-stick"><i data-h="nub" /></div>
          <button data-h="bGas" className="sce-b gas">GAS</button><button data-h="bBrake" className="sce-b brk">BRAKE</button><button data-h="bUse" className="sce-b use">TAKE</button><button data-h="bA" className="sce-b dr">DRIFT</button><button data-h="bHorn" className="sce-b hn">HORN</button><button data-h="bNos" className="sce-b nos" style={{ display: 'none' }}>NOS</button><button data-h="bUp" className="sce-b up" style={{ display: 'none' }}>RAISE</button><button data-h="bDown" className="sce-b dn" style={{ display: 'none' }}>LOWER</button><button data-h="bTool" className="sce-tl" style={{ display: 'none' }}>Connect attachment</button>
        </div>
        <div data-h="review" className="sce-review"><div data-h="rStars" className="sce-stars" /><p data-h="rText" /><small data-h="rWho" /><p data-h="rPay" /></div>
        <div data-h="big" className="sce-big"><canvas data-h="bigC" /><p className="sce-bigt">Drag to move. Pinch or use the buttons to zoom. Tap a place to get directions.</p><div className="sce-bigb"><button data-h="zIn" aria-label="Zoom in">+</button><button data-h="zOut" aria-label="Zoom out">−</button><button data-h="zMe">Me</button><button data-h="zX">Close</button></div></div>
        <div data-h="cut" className="sce-cut"><b data-h="cutT" /></div>
      </div>
      {spot && phase === 'play' && game.current && <Gamble key={spot.name + spot.x + spot.z} game={game.current} spot={spot} cash={save.cash} onClose={() => game.current?.closePanel()} />}
      {(phase === 'menu' || phase === 'loading') && (
        <div className="sce-menu">
          {!adult ? <div><h1 className="sce-title">Sin City <span>Eats</span></h1><h2 className="sce-h2">This game is for adults</h2><p className="sce-lede">{minor ? 'Then this one is not for you. It will still be here when you are 18.' : 'Crime, crude jokes, gambling and adult themes. You have to be 18 or older to play.'}</p><div className="sce-acts">{minor ? <button className="sce-alt" onClick={() => setMinor(false)}>Go back</button> : <><button className="sce-go" onClick={() => { try { localStorage.setItem('sin-city-eats-18', 'yes') } catch { /* private mode */ } setAdult(true) }}>I am 18 or older</button><button className="sce-alt" onClick={() => setMinor(true)}>I am under 18</button></>}</div></div> : view === 'saves' ? <div><h2 className="sce-h2">Saved games</h2>{Saves}<div className="sce-acts"><button className="sce-alt" onClick={() => setView('main')}>Back</button><button className="sce-alt" onClick={() => { if (!sure) setSure(true); else { setSure(false); setView('main'); void game.current?.startOver() } }}>{sure ? 'Tap again to erase your money and progress' : 'Start over from zero'}</button></div></div> : view === 'who' ? <div><h2 className="sce-h2">Who are you?</h2><p className="sce-lede">You can change this any time from the pause menu.</p>{Who}</div> : view === 'gear' ? <div><h2 className="sce-h2">Gear up</h2><p className="sce-lede">You have ${save.cash.toLocaleString()}. None of it is taxed.</p>{Shop}<div className="sce-acts"><button className="sce-alt" onClick={() => setView('main')}>Back</button></div></div> : <>
            <div><h1 className="sce-title">Sin City <span>Eats</span></h1><p className="sce-lede">{err || 'Deliver the food hot. Steal whatever gets you there. Do not let anybody touch the bag.'}</p><p className="sce-keys">Adults only. Ages 18 and up.</p></div>
            <div>
              <div className="sce-maps">{MAPS.map(m => <button key={m.id} className="sce-map" aria-pressed={map === m.id} disabled={phase === 'loading'} onClick={() => choose(m.id)}><b>{m.name}</b><span>{m.blurb}</span></button>)}</div>
              <div className="sce-acts"><button className="sce-go" disabled={phase === 'loading'} onClick={start}>{phase === 'loading' ? (err ? 'Unavailable' : 'Building Vegas...') : 'Start shift'}</button>{slots.auto && phase === 'menu' && <button className="sce-go" onClick={() => load(slots.auto!)}>Continue</button>}<button className="sce-alt" onClick={() => setView('saves')}>Saved games</button><button className="sce-alt" onClick={() => setView('gear')}>Gear, ${save.cash.toLocaleString()}</button></div>
              {Keys}
            </div></>}
        </div>
      )}
      {phase === 'pause' && (
        <div className="sce-menu"><div><h2 className="sce-h2">On break</h2><p className="sce-lede">{save.done} delivered{save.done > 0 ? `, ${(save.stars / save.done).toFixed(1)} star average, best single payout $${save.best}` : ''}. ${save.cash.toLocaleString()} in the bank. Karma {save.karma > 0 ? '+' : ''}{save.karma}: deliver hot and on time to raise it. Good karma means better tips.</p>{view === 'saves' ? Saves : <>{Shop}{save.cars.length > 0 && <><p className="sce-keys">Your cars. The valet brings one to the nearest curb, unless you are wanted.</p><div className="sce-acts">{save.cars.map((o, i) => <span key={i} className="sce-own"><button className="sce-alt" onClick={() => { game.current?.play(); game.current?.dealer.call(o) }}>Bring the {o.n}</button><button className="sce-alt" onClick={() => game.current?.sellCar(o)}>Sell ${({ oro: '125,000', kessler: '75,000', jackal: '60,000' } as Record<string, string>)[o.t] || '500'}</button></span>)}</div></>}{Who}{!!game.current?.partners.length && <><p className="sce-keys">Partners. {game.current.partners.length > 1 ? 'Each one takes 3 to 10% of your wallet when they go' : 'A breakup costs 10% of your wallet'}, but you can mug them for most of it.</p><div className="sce-acts">{game.current.partners.map(h => <button key={h.id} className="sce-alt" onClick={() => { game.current?.play(); game.current?.breakUp(h) }}>Break up with {h.who}</button>)}{game.current.partners.length > 1 && <button className="sce-alt" onClick={() => { game.current?.play(); game.current?.breakUp() }}>Break up with everyone</button>}</div></>}</>}</div>
          <div><div className="sce-acts"><button className="sce-go" onClick={() => game.current?.play()}>Back to work</button><button className="sce-alt" onClick={() => setView(view === 'saves' ? 'main' : 'saves')}>{view === 'saves' ? 'Gear and settings' : 'Save or load'}</button><button className="sce-alt" onClick={() => { const m = !muted; setMuted(m); game.current?.snd.mute(m) }}>{muted ? 'Sound off' : 'Sound on'}</button><button className="sce-alt" onClick={() => { void game.current?.load(map) }}>Change map</button></div>{Keys}</div></div>
      )}
    </main>
  )
}
