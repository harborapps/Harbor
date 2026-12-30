// Dirt Exotic Racing: game loop, camera, controls, timing and menus.
(function (G) {
  'use strict';
  const R = G.Rally, { clamp, CARS, audio } = R, $ = id => document.getElementById(id);
  const KEY = 'loose-surface-v1', coarse = matchMedia('(pointer:coarse)').matches;
  let save = { set: { car: 1, stage: 'forest', manual: false, assist: true, voice: true, mute: false, q: coarse ? 0 : (navigator.hardwareConcurrency || 4) >= 12 ? 2 : 1, cam: 0, ghost: true, pads: 'arrows', tilt: 28 }, best: {} };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { Object.assign(save.set, s.set); save.best = s.best || {}; } } catch (e) { }
  const O = save.set; if (O.seen !== 2) { O.seen = 2; O.car = 3; if (O.pads === 'slide') O.pads = 'arrows'; } if (!CARS[O.car]) O.car = 0;
  let Q = O.q;                                  // working quality: 0 phone, 1 high, 2 workstation. Can fall if frames run slow
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { } };
  const stages = R.STAGES.concat([R.today()]); if (!stages.some(s => s.id === O.stage)) O.stage = 'forest';
  for (const k of Object.keys(save.best)) if (k.startsWith('daily') && k !== 'daily' + stages[2].key) delete save.best[k];
  const bkey = cfg => cfg.id === 'daily' ? 'daily' + cfg.key : cfg.id;
  const fmt = t => { const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); };
  const signed = d => (d < 0 ? '−' : '+') + Math.abs(d).toFixed(1);

  // ---------- renderer
  const cv = $('view');
  let ren; try { ren = new THREE.WebGLRenderer({ canvas: cv, antialias: !coarse || devicePixelRatio < 2, powerPreference: 'high-performance' }); } catch (e) { $('load').textContent = 'This game needs WebGL, which is switched off or missing in this browser.'; return; }
  ren.outputEncoding = THREE.sRGBEncoding; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, .12, 1000), pmrem = new THREE.PMREMGenerator(ren);
  const hemi = new THREE.HemisphereLight(), sun = new THREE.DirectionalLight(); scene.add(hemi, sun, sun.target);
  const sc = sun.shadow.camera; sc.left = sc.bottom = -38; sc.right = sc.top = 38; sc.near = 1; sc.far = 190; sun.shadow.bias = -.0006; sun.shadow.normalBias = .05;
  const lamp = new THREE.SpotLight(0xfff0d0, 0, 170, .5, .75, 1.1), lampT = new THREE.Object3D(); lamp.target = lampT; scene.add(lamp, lampT);
  const dust = R.particles(scene, 420), marks = R.tracks(scene, 1100);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.9).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5, vertexShader: 'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;void main(){float d=max(abs(v.x)*.95,abs(v.y));gl_FragColor=vec4(0.,0.,0.,.62*smoothstep(1.,.45,length(vec2(v.x*v.x,v.y*v.y*v.y))*.5+d*.6));}' })); blob.renderOrder = 3; scene.add(blob);
  let scale = 1;
  function size() {
    const w = innerWidth, h = innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio, [1.2, 1.75, 2][Q]) * scale); ren.setSize(w, h, false);
    cam.aspect = w / h; cam.userData.fov = w < h ? 76 : 60; cam.updateProjectionMatrix(); dust.mesh.material.uniforms.px.value = h * ren.getPixelRatio() * .9;
  }
  addEventListener('resize', size);

  // ---------- state
  let T, W, car, mesh, ghost, env, mode = 'load', time = 0, clock = 0, pen = 0, count = 0, noteI = 0, callI = 0, splitI = 0, splits = [], rec = [], recT = 0, flipT = 0, holdR = 0, busy = false, flying = [], prev = [], shakeV = 0, best = null, doneT = 0;
  const inp = { gas: 0, brake: 0, hand: 0, steer: 0, assist: O.assist, manual: O.manual, up: false, down: false };
  const cfgOf = id => stages.find(s => s.id === id), spec = () => CARS[O.car];
  const nextFrame = () => new Promise(r => { let done = false; const f = () => { if (!done) { done = true; r(); } }; requestAnimationFrame(() => setTimeout(f, 0)); setTimeout(f, 120); });

  async function loadStage() {
    if (busy) return; busy = true; mode = 'load'; $('load').hidden = false; $('go').disabled = true;
    const say = async t => { $('load').textContent = t; await nextFrame(); };
    await say('Surveying the route');
    if (W) { scene.remove(W.group); W.dispose(); }
    T = R.buildTrack(cfgOf(O.stage)); W = await R.buildWorld(T, ren, Q > 0, say); scene.add(W.group);
    const L = W.L; scene.fog = new THREE.Fog(new THREE.Color(L.hor), L.fog[0], L.fog[1] * (Q > 1 ? 1.2 : 1)); ren.setClearColor(new THREE.Color(L.hor)); ren.toneMappingExposure = L.expo;
    hemi.color.copy(R.lin(L.hemi[0])); hemi.groundColor.copy(R.lin(L.hemi[1])); hemi.intensity = L.hemi[2]; sun.color.copy(R.lin(L.sun)); sun.intensity = L.sunI;
    const es = new THREE.Scene(), sk = W.sky.clone(); es.add(sk); if (env) env.dispose(); env = pmrem.fromScene(es, 0, 1, 2000);
    shadows(); await say('Fuelling the car'); setCar(); marks.clear(); dust.clear();
    $('load').hidden = true; $('go').disabled = false; busy = false; mode = 'menu'; menu();
  }
  function shadows() { const on = Q > 0 && !T.cfg.night, lampOn = Q > 1 && T.cfg.night, w = Q > 1 ? 62 : 38; sc.left = sc.bottom = -w; sc.right = sc.top = w; sc.updateProjectionMatrix(); lamp.castShadow = lampOn; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.camera.near = 1.2; lamp.shadow.bias = -.004; sun.castShadow = on; ren.shadowMap.enabled = on || lampOn; const ms = Q > 1 ? Math.min(4096, ren.capabilities.maxTextureSize) : 2048; sun.shadow.mapSize.set(ms, ms); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => m.needsUpdate = true); }); }
  function setCar() {
    if (mesh) { scene.remove(mesh.group); mesh.dispose(); } flying.forEach(f => scene.remove(f.m)); flying = [];
    mesh = R.carMesh(spec(), ren, env && env.texture); scene.add(mesh.group); mesh.pod.visible = T.cfg.night;
    car = R.makeCar(spec()); R.place(car, T, T.start); best = save.best[bkey(T.cfg)] || null;
    if (ghost) { scene.remove(ghost.group); ghost.dispose(); ghost = null; }
    for (let i = 0; i < 40; i++) { R.step(car, T, Object.assign({}, inp, { gas: 0, brake: 0, steer: 0, hand: 1 }), 1 / 240); car.v[0] = car.v[2] = 0; }
    draw(0);
  }
  const targets = () => { const k = { pip: 1.14, k4: 1.02, corvane: 1.09, falce: .97, skarv: 1.0, brisa: 1.0, marlowe: .975 }[spec().id]; return [T.par * k * 1.02, T.par * k * 1.13, T.par * k * 1.32]; };

  // ---------- run control
  function begin() {
    if (busy) return; audio.start(); if (O.pads === 'tilt') { tilt.arm(true).then(() => { tilt.centre(); layout(); }); } setCar(); marks.clear(); dust.clear();
    mode = 'count'; count = 3.6; clock = pen = noteI = callI = splitI = 0; splits = []; rec = []; recT = 0; flipT = holdR = 0; prev = []; camP = null; doneT = 0; msgT = 0;
    if (O.ghost && best && best.g) { const s = CARS.findIndex(c => c.id === best.car); gs = CARS[s < 0 ? 0 : s]; ghost = R.carMesh(gs, ren, null, true); ghost.group.visible = false; scene.add(ghost.group); }
    document.body.dataset.mode = 'run'; $('menu').hidden = $('end').hidden = $('pause').hidden = true; $('hud').hidden = false; $('msg').textContent = ''; $('split').textContent = '';
    drawNotes(true); if (O.voice) audio.say(T.notes[0].text, true);
  }
  function menu() { audio.hush(); mode = 'menu'; document.body.dataset.mode = 'menu'; $('hud').hidden = $('end').hidden = $('pause').hidden = true; $('menu').hidden = false; camP = null; drawMenu(); }
  function pause() { if (mode !== 'run' && mode !== 'count') return; pause.from = mode; mode = 'pause'; $('pause').hidden = false; audio.suspend(); $('resume').focus({ preventScroll: true }); }
  function resume() { if (mode !== 'pause') return; mode = pause.from; $('pause').hidden = true; audio.start(); clearInput(); tilt.centre(); layout(); }
  function recover(free) { R.place(car, T, clamp(car.loc.s, T.start, T.finish - 6)); flipT = 0; prev = []; camP = null; if (!free) { pen += 5; flash('Recovered. 5 seconds added', 2.2); } }
  function finish(dnf) {
    mode = 'done'; doneT = 0; const total = clock + pen, tg = targets(), old = best; audio.hush();
    let medal = dnf ? '' : total <= tg[0] ? 'Gold' : total <= tg[1] ? 'Silver' : total <= tg[2] ? 'Bronze' : '';
    const pb = !dnf && (!old || total < old.t);
    if (pb) { save.best[bkey(T.cfg)] = { t: +total.toFixed(2), car: spec().id, sp: splits.slice(), g: rec, medal, dmg: Math.round(car.dmg.total) }; store(); }
    if (O.voice) audio.say(dnf ? 'We are out.' : pb ? 'Finish. That is our best yet.' : 'And finish.', true);
    $('eTitle').textContent = dnf ? 'Car retired' : fmt(total);
    $('eSub').textContent = dnf ? `The ${spec().name} gave up ${((T.finish - car.loc.s) / 1000).toFixed(1)} km from the finish.` : medal ? `${medal} time${pb ? ' and a new best' : ''} on ${T.cfg.name}.` : pb ? `A new best on ${T.cfg.name}.` : `${signed(total - old.t)} s to your best on ${T.cfg.name}.`;
    const dm = Math.min(99, Math.round(car.dmg.total)), score = dnf ? 0 : R.points(T.par, total, dm);
    R.scores.finished(dnf ? null : { stage: bkey(T.cfg), ms: Math.round(total * 1000), car: spec().id, dmg: dm });
    const rows = dnf ? [] : [['Score', score.toLocaleString('en-US')], ['Driving', fmt(clock)], ['Penalties', pen ? '+' + pen + ' s' : 'None'], ['Car damage', Math.round(car.dmg.total) + '%']];
    rows.push(['Gold', fmt(tg[0])], ['Silver', fmt(tg[1])], ['Bronze', fmt(tg[2])], ['God target', fmt(R.target(T.cfg, T.par) / 1000)]); if (old) rows.push(['Previous best', fmt(old.t)]);
    $('eRows').innerHTML = rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
    setTimeout(() => { if (mode === 'done') { $('end').hidden = false; $('hud').hidden = true; $('again').focus({ preventScroll: true }); } }, dnf ? 900 : 1700);
  }

  // ---------- input
  const keys = {}, touch = { steer: 0, gas: 0, brake: 0, hand: 0, rec: 0 }; let kSteer = 0, padOn = false, padBtn = [];
  const clearInput = () => { kSteer = 0; document.querySelectorAll('.ped.on').forEach(b => b.classList.remove('on')); for (const k in keys) keys[k] = false; for (const k in touch) touch[k] = 0; };
  addEventListener('keydown', e => {
    if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
    document.body.classList.remove('touch');
    if (mode === 'run' || mode === 'count') { if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (!e.repeat) { if (e.code === 'KeyC') cycleCam(); if (e.code === 'KeyE') inp.up = true; if (e.code === 'KeyQ') inp.down = true; if (e.code === 'Escape' || e.code === 'KeyP') pause(); } keys[e.code] = true; }
    else if (mode === 'pause' && (e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) resume();
  });
  addEventListener('keyup', e => { keys[e.code] = false; }); addEventListener('blur', () => { clearInput(); pause(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  function readInput(dt) {
    const L = keys.KeyA || keys.ArrowLeft, Rr = keys.KeyD || keys.ArrowRight, k = (L ? 1 : 0) - (Rr ? 1 : 0), rate = k ? (k * kSteer < 0 ? 9 : 4.2) : 7;
    kSteer += clamp(k - kSteer, -rate * dt, rate * dt);
    let st = kSteer, gas = keys.KeyW || keys.ArrowUp ? 1 : 0, br = keys.KeyS || keys.ArrowDown ? 1 : 0, hd = keys.Space ? 1 : 0, rc = keys.KeyR ? 1 : 0;
    st = Math.abs(touch.steer) > .01 ? touch.steer : O.pads === 'tilt' && tilt.live() && !k ? tilt.steer(dt) : st; gas = Math.max(gas, touch.gas); br = Math.max(br, touch.brake); hd = Math.max(hd, touch.hand); rc = Math.max(rc, touch.rec);
    let gp = null; try { gp = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(Boolean); } catch (e) { }
    if (gp) {
      const a = gp.axes[0] || 0, B = i => gp.buttons[i] ? gp.buttons[i].value : 0, hit = i => { const d = B(i) > .5, o = padBtn[i]; padBtn[i] = d; return d && !o; };
      if (Math.abs(a) > .08) { const v = (Math.abs(a) - .08) / .92; st = -Math.sign(a) * Math.pow(v, 1.4); } if (B(14)) st = 1; if (B(15)) st = -1;
      gas = Math.max(gas, B(7)); br = Math.max(br, B(6)); hd = Math.max(hd, B(0), B(1)); rc = Math.max(rc, B(8)); if (hit(5)) inp.up = true; if (hit(4)) inp.down = true; if (hit(3)) cycleCam(); if (hit(9)) pause();
    }
    if (!Number.isFinite(st)) { st = 0; tilt.out = 0; }
    inp.steer = clamp(st, -1, 1); inp.gas = gas; inp.brake = br; inp.hand = hd; inp.assist = O.assist; inp.manual = O.manual;
    if (rc && mode === 'run') { holdR += dt; if (holdR > .7) { holdR = -9; recover(); } } else holdR = 0;
  }
  // tilt steering. `up` is which way is up in the phone's own axes, from orientation or, failing that, the accelerometer
  const tilt = {
    x: 0, seen: 0, zero: 0, out: 0, on: false, src: '', want: false,
    live() { return this.seen > 0; },
    feed(ux, uy, src) {
      if (!Number.isFinite(ux) || !Number.isFinite(uy)) return;
      if (src === 'acc' && this.src === 'ori' && this.live()) return; this.src = src;
      const a = ((screen.orientation && screen.orientation.angle !== undefined ? screen.orientation.angle : window.orientation) || 0) * Math.PI / 180;
      this.x = clamp(ux * Math.cos(a) - uy * Math.sin(a), -1, 1); if (!this.seen) this.zero = 0; this.seen = performance.now();
    },
    listen() {
      if (this.on) return; this.on = true;
      addEventListener('deviceorientation', e => { if (e.beta === null || e.gamma === null) return; const b = e.beta * Math.PI / 180, g = e.gamma * Math.PI / 180; this.feed(-Math.cos(b) * Math.sin(g), Math.sin(b), 'ori'); });
      const flip = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? -1 : 1;
      addEventListener('devicemotion', e => { const q = e.accelerationIncludingGravity; if (!q || q.x === null) return; const l = Math.hypot(q.x, q.y, q.z); if (l > 4) this.feed(flip * q.x / l, flip * q.y / l, 'acc'); });
    },
    centre() { this.zero = this.live() ? clamp(Math.asin(this.x), -.35, .35) : 0; this.out = 0; },
    steer(dt) {
      const d = Math.asin(this.x) - this.zero, dead = .025, lim = O.tilt * Math.PI / 180, v = clamp((Math.abs(d) - dead) / (lim - dead), 0, 1);
      this.out += (Math.sign(d) * Math.pow(v, 1.25) - this.out) * Math.min(1, dt * 16); return this.out;
    },
    // must be called from a tap: phones only hand over motion after one
    async arm(quiet) {
      if (this.live()) return true; const tell = t => { $('tiltMsg').textContent = t; }; tell('Checking the motion sensor');
      try { if (!quiet && window.claude && claude.use) { const p = await Promise.race([claude.use('permissions'), new Promise(r => setTimeout(() => r(null), 4000))]); if (p) { let s = ''; try { s = await p.state('motion'); s = s && s.state || s; } catch (e) { } if (s !== 'unavailable' && s !== 'granted') await p.request(['motion']); } } } catch (e) { }
      try { for (const E of [window.DeviceOrientationEvent, window.DeviceMotionEvent]) if (E && E.requestPermission) await E.requestPermission(); } catch (e) { }
      this.listen(); for (let i = 0; i < 12 && !this.live(); i++) await new Promise(r => setTimeout(r, 100));
      const ok = this.live(); tell(ok ? 'Tilt is working. Hold the phone how you like: Start sets the centre.' : 'No motion signal here, so the buttons will steer. Check that motion sensors are allowed for this site in your browser settings, then tap Tilt phone again.');
      layout(); return ok;
    }
  };
  function layout() { const k = O.pads === 'tilt' && !tilt.live() ? 'arrows' : O.pads; $('steer').dataset.kind = k; document.body.classList.toggle('tilt', k === 'tilt'); touch.steer = 0; }
  function cycleCam() { O.cam = (O.cam + 1) % 3; camP = null; store(); }
  // touch: slide anywhere on the left pad to steer
  {
    const S = $('steer'), knob = $('knob'); let id = null, x0 = 0;
    const move = e => { const slide = S.dataset.kind === 'slide', w = slide ? Math.min(92, S.clientWidth * .42) : 1; let v; if (slide) { const d = (e.clientX - x0) / w; if (Math.abs(d) > 1) x0 = e.clientX - Math.sign(d) * w; v = clamp(d, -1, 1); knob.style.transform = `translateX(${v * S.clientWidth * .34}px)`; v = Math.sign(v) * Math.pow(Math.abs(v), 1.25); } else { const r = S.getBoundingClientRect(); v = e.clientX < r.left + r.width / 2 ? -1 : 1; S.dataset.v = v; } touch.steer = -v; };
    S.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; try { S.setPointerCapture(id); } catch (q) { } x0 = e.clientX; move(e); });
    S.addEventListener('pointermove', e => { if (e.pointerId === id) move(e); });
    const up = e => { if (e.pointerId === id) { id = null; touch.steer = 0; knob.style.transform = ''; S.dataset.v = 0; } }; S.addEventListener('pointerup', up); S.addEventListener('pointercancel', up); S.addEventListener('lostpointercapture', up);
    for (const [el, k] of [['tGas', 'gas'], ['tBrake', 'brake'], ['tHand', 'hand'], ['tRec', 'rec']]) { const b = $(el), off = () => { touch[k] = 0; b.classList.remove('on'); }; b.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (q) { } touch[k] = 1; b.classList.add('on'); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, e => { if (e.pointerType !== 'touch') off(); }); }
    // fingers: work the pedals out afresh from every finger on the glass, so none can be missed or stick
    const PED = [['tHand', 'hand'], ['tRec', 'rec'], ['tGas', 'gas'], ['tBrake', 'brake']];
    const fingers = e => {
      if (mode !== 'run' && mode !== 'count') return; document.body.classList.add('touch');
      const t = e.target; if (e.cancelable && !(t.closest && t.closest('.tr'))) e.preventDefault();
      const down = { gas: 0, brake: 0, hand: 0, rec: 0 }, tl = document.body.classList.contains('tilt'), hit = (id, f, m) => { const r = $(id).getBoundingClientRect(); return r.width > 0 && f.clientX > r.left - m && f.clientX < r.right + m && f.clientY > r.top - m && f.clientY < r.bottom + m; };
      for (const f of e.touches) {
        if (f.target.closest && f.target.closest('.tr,#steer')) continue;
        if (O.manual && (hit('tUp', f, 0) || hit('tDown', f, 0))) continue;
        const p = PED.find(q => hit(q[0], f, 0)) || PED.find(q => hit(q[0], f, 14));
        if (p) down[p[1]] = 1; else if (tl && f.clientY > innerHeight * .4) down[f.clientX > innerWidth / 2 ? 'gas' : 'brake'] = 1;   // tilting: either half of the screen is a pedal
      }
      for (const [id, k] of PED) { touch[k] = down[k]; $(id).classList.toggle('on', !!down[k]); } touch.n = e.touches.length;
    };
    for (const n of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) addEventListener(n, fingers, { passive: false });
    for (const [el, k] of [['tUp', 'up'], ['tDown', 'down']]) $(el).addEventListener('pointerdown', e => { e.preventDefault(); inp[k] = true; });
    addEventListener('contextmenu', e => { if (mode === 'run') e.preventDefault(); });
    addEventListener('pointerdown', e => { if (e.pointerType === 'touch') document.body.classList.add('touch'); }); if (coarse) document.body.classList.add('touch');
  }

  // ---------- pace notes
  const BEND = [168, 122, 98, 74, 52, 33, 16];
  function icon(n) {
    if (n.jump) return `<svg viewBox="0 0 60 60"><path d="M6 46Q30 ${n.jump > 1 ? 4 : 20} 54 46" fill="none" stroke="currentColor" stroke-width="7"/>${n.jump > 1 ? '<path d="M30 16V2M23 9l7-7 7 7" fill="none" stroke="#e4311d" stroke-width="5"/>' : ''}</svg>`;
    const a = BEND[n.sev] * Math.PI / 180, r = n.sev === 0 ? 11 : 13; let x = 0, y = -16, P = `M0 0V-16`; const N = 10;
    for (let i = 1; i <= N; i++) { const q = a * i / N; P += `L${(r * (1 - Math.cos(q))).toFixed(1)} ${(-16 - r * Math.sin(q)).toFixed(1)}`; x = r * (1 - Math.cos(q)); y = -16 - r * Math.sin(q); }
    const dx = Math.sin(a), dy = -Math.cos(a), ex = x + dx * 12, ey = y + dy * 12; P += `L${ex.toFixed(1)} ${ey.toFixed(1)}`;
    const w = 7, h = `M${(ex + dx * 7).toFixed(1)} ${(ey + dy * 7).toFixed(1)}L${(ex - dy * w).toFixed(1)} ${(ey + dx * w).toFixed(1)}L${(ex + dy * w).toFixed(1)} ${(ey - dx * w).toFixed(1)}Z`;
    const ox = n.sev === 0 ? 18 : n.sev < 3 ? 16 : 20;
    return `<svg viewBox="0 0 60 60"><g transform="${n.dir > 0 ? 'translate(60 0) scale(-1 1) ' : ''}translate(${ox} 56)"><path d="${P}" fill="none" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"/><path d="${h}" fill="currentColor"/></g></svg>`;
  }
  let shown = -1;
  function drawNotes(force) {
    if (noteI === shown && !force) return; shown = noteI;
    $('notes').innerHTML = T.notes.slice(noteI, noteI + 3).map((n, i) => `<li class="${n.jump ? '' : n.sev < 2 ? 'hot' : ''}">${icon(n)}<b>${n.jump ? (n.jump > 1 ? 'Jump' : 'Crest') : n.sev ? n.sev : 'Hairpin'}</b>${n.long || n.tight ? `<small>${n.tight ? 'tightens' : 'long'}</small>` : ''}</li>`).join('');
  }
  function callNotes() {
    const s = car.loc.s, N = T.notes;
    while (noteI < N.length && N[noteI].e - 4 < s) noteI++;
    if (callI < noteI) callI = noteI;
    const n = N[callI]; if (n && s > n.s - (28 + car.speed * 3.3)) {
      let t = n.text; const m = N[callI + 1]; if (n.link === 'into' || n.link === 'and') { t += ', ' + n.link + ' ' + m.text; callI++; } const e = N[callI]; if (/^\d/.test(e.link)) t += ', ' + e.link; if (O.voice) audio.say(t); callI++;
    }
    drawNotes(); const c = N[noteI]; $('dist').textContent = c ? (c.s - s > 5 ? Math.round((c.s - s) / 10) * 10 + ' m' : 'Now') : 'Finish'; $('notes').classList.toggle('near', !!c && c.s - s < car.speed * 1.4);
  }
  let msgT = 0; function flash(t, d) { $('msg').textContent = t; msgT = d || 2; }

  // ---------- simulation
  let acc = 0; const H = 1 / 240;
  function sim(dt) {
    acc = Math.min(acc + dt, .1);
    while (acc >= H) {
      acc -= H; const g0 = car.gear;
      if (mode === 'count') { const j = { gas: 0, brake: 0, steer: inp.steer, hand: 1 }; R.step(car, T, j, H); car.v[0] = car.v[2] = 0; car.w[1] = 0; car.wheels.forEach(w => w.w = 0); car.rpm += (1200 + inp.gas * 4200 - car.rpm) * .02; }
      else if (mode === 'done') { R.step(car, T, { gas: 0, brake: .5, steer: inp.steer * .5, hand: 0, assist: true, manual: true }, H); }
      else R.step(car, T, inp, H);
      if (car.gear !== g0 && mode === 'run') { audio.shift(); if (car.spec.turbo && car.gear > g0) audio.pop(); }
    }
    for (const h of car.hits) {
      h.dv *= 1; if (h.dv > 2.2) { audio.thump(h.dv); mesh.dent(h); shakeV = Math.min(1, shakeV + h.dv * .06); if (navigator.vibrate && coarse) try { navigator.vibrate(Math.min(120, h.dv * 14)); } catch (e) { } const m = car.m; for (let i = 0; i < Math.min(16, h.dv * 2); i++) dust.add(car.p[0] + m[0] * h.x + m[2] * h.z, car.p[1] + .1, car.p[2] + m[6] * h.x + m[8] * h.z, car.v[0] * .4 + (Math.random() - .5) * 7, 2 + Math.random() * 4, car.v[2] * .4 + (Math.random() - .5) * 7, .07, 0, 1, .9, [.12, .12, .12], 9.8); }
    }
    car.hits.length = 0;
    for (const b of mesh.bits) if (b.visible && b.userData.at < car.dmg.total && !b.userData.off) { b.userData.off = true; const p = new THREE.Vector3(), q = new THREE.Quaternion(); b.getWorldPosition(p); b.getWorldQuaternion(q); const c = b.clone(); b.visible = false; c.position.copy(p); c.quaternion.copy(q); scene.add(c); flying.push({ m: c, v: [car.v[0] * .6 + (Math.random() - .5) * 3, 3, car.v[2] * .6 + (Math.random() - .5) * 3], w: 6 }); }
  }
  function rules(dt) {
    const s = car.loc.s;
    if (mode === 'count') { const a = Math.ceil(count); count -= dt; const b = Math.ceil(count); if (b !== a && b > 0 && b < 4) audio.tone(620, .16, .16); $('msg').textContent = count > 3 ? '' : count > 0 ? b : ''; if (count <= 0) { mode = 'run'; audio.tone(1240, .5, .18); flash('Go', .8); } return; }
    if (mode !== 'run') return;
    clock += dt; recT -= dt; if (recT <= 0) { recT += .125; const q = car.q; rec.push(+car.p[0].toFixed(2), +car.p[1].toFixed(2), +car.p[2].toFixed(2), +q[0].toFixed(3), +q[1].toFixed(3), +q[2].toFixed(3), +q[3].toFixed(3)); }
    // off the ribbon: look further along the road, so cutting across a hairpin is noticed
    if (car.loc.far > T.hw + 5) {
      let bi = car.idx, bd = car.loc.far * .8; for (let i = Math.max(0, car.idx - 130); i < Math.min(T.n, car.idx + 130); i++) { const d = Math.hypot(T.X[i] - car.p[0], T.Z[i] - car.p[2]); if (d < bd) { bd = d; bi = i; } }
      if (Math.abs(bi - car.idx) > 13) { const cut = bi - car.idx > 40; car.idx = bi; if (cut) { pen += 10; flash('Corner cut. 10 seconds added', 2.4); } }
      if (car.loc.far > 60) { recover(); }
    }
    const f = [1 / 3, 2 / 3][splitI]; if (f && s > T.start + (T.finish - T.start) * f) { splits.push(clock + pen); const d = best && best.sp && best.sp[splitI]; const el = $('split'); el.textContent = d ? signed(clock + pen - d) : fmt(clock + pen); el.className = d ? (clock + pen < d ? 'up' : 'down') : ''; splitI++; audio.tone(980, .09, .1); }
    callNotes();
    const down = car.m[4] < .25 || (car.speed < 1 && car.loc.far > T.hw + 1.5); flipT = down ? flipT + dt : 0; $('hud').classList.toggle('stuck', flipT > 1.2); if (car.m[4] < .1 && car.speed < 2 && flipT > 3.5) recover();
    if (car.dmg.total >= 100) { finish(true); return; }
    if (s >= T.finish) finish(false);
  }

  // ---------- drawing
  let camP = null, gs = CARS[0]; const camL = new THREE.Vector3(), tv = new THREE.Vector3(), tq = new THREE.Quaternion(), UPV = new THREE.Vector3(0, 1, 0);
  function placeCar(ms, p, q) { ms.group.position.set(p[0], p[1], p[2]); ms.group.quaternion.set(q[0], q[1], q[2], q[3]); }
  function draw(dt) {
    const m = car.m, snow = T.cfg.snow; placeCar(mesh, car.p, car.q); R.mat(car);
    car.wheels.forEach((w, i) => { const e = mesh.wheels[i], c = w.on ? w.comp : Math.max(0, w.comp); w.y += (-(car.spec.rest - c) + R.ATT_Y + car.spec.rw - w.y) * (dt ? Math.min(1, dt * 40) : 1); e.position.set(w.x * 1.02, w.y, w.z); e.rotation.y = w.steer; e.rotation.z = car.dmg.susp[i] * (w.x > 0 ? -.16 : .16); e.userData.sp.rotation.x = w.spin; });
    mesh.tail.color.copy(R.lin(car.brake > .1 ? '#ff2a14' : T.cfg.night ? '#8a130a' : '#5a0a06')); mesh.rev.color.setScalar(car.gear < 0 ? 1 : .2);
    const lit = 1 - car.dmg.lights * .72; mesh.head.color.copy(R.lin('#fff2cf')).multiplyScalar(lit);
    if (T.cfg.night) { lamp.intensity = 6.5 * lit; lamp.position.set(car.p[0] + m[2] * 1.7 + m[1] * .45, car.p[1] + m[5] * 1.7 + m[4] * .45, car.p[2] + m[8] * 1.7 + m[7] * .45); lampT.position.set(car.p[0] + m[2] * 30 + m[0] * car.steer * 9, car.p[1] + m[5] * 30 - 1.2, car.p[2] + m[8] * 30 + m[6] * car.steer * 9); } else lamp.intensity = 0;
    blob.visible = car.contacts > 0; if (blob.visible) { const n = car.wheels; const gy = (n[0].gy + n[1].gy + n[2].gy + n[3].gy) / 4; blob.position.set(car.p[0], gy + .035, car.p[2]); blob.quaternion.copy(mesh.group.quaternion); blob.material.opacity = 1; }
    const L = W.L, sd = tv.set(...L.sunDir).normalize(); sun.position.set(car.p[0] + sd.x * 90, car.p[1] + sd.y * 90, car.p[2] + sd.z * 90); sun.target.position.set(car.p[0], car.p[1], car.p[2]);
    // wheel marks and spray
    if (dt && (mode === 'run' || mode === 'done')) car.wheels.forEach((w, i) => {
      const key = prev[i]; if (!w.on) { prev[i] = null; return; }
      const al = clamp((snow ? .16 : .13) + w.slip * .3, 0, snow ? .45 : .5), dx = car.v[0], dz = car.v[2], l = Math.hypot(dx, dz) || 1, tw = car.spec.rw > .36 ? .165 : .11, nx = -dz / l * tw, nz = dx / l * tw, y = w.gy + .03, now = { l: [w.gx + nx, y, w.gz + nz], r: [w.gx - nx, y, w.gz - nz], al, x: w.gx, z: w.gz };
      if (!key) prev[i] = now; else { const d = Math.hypot(w.gx - key.x, w.gz - key.z); if (d > 4) prev[i] = now; else if (d > .45) { if (!car.off || snow) marks.add(key, now, snow ? [.36, .44, .58] : [.2, .15, .1], al); prev[i] = now; } }
      const rate = clamp(car.speed / 26, 0, 1) * (i > 1 ? .5 : .16) + clamp(w.slip * .4, 0, .8);
      if (Math.random() < rate * dt * [38, 62, 90][Q]) { const q = snow ? (T.cfg.night ? .42 : .8) : 1, c = snow ? [.8 * q, .88 * q, q] : [.72, .62, .48]; dust.add(w.gx, w.gy + .15, w.gz, car.v[0] * .28 + (Math.random() - .5) * 2, .6 + Math.random() * 1.6, car.v[2] * .28 + (Math.random() - .5) * 2, .5, snow ? 1.7 : 2.8, (snow ? .36 : .34) * (.55 + rate), snow ? .9 : 1.7, c, 0); }
      if (w.slip > .4 && Math.random() < dt * 30) dust.add(w.gx, w.gy + .1, w.gz, car.v[0] * .4 + (Math.random() - .5) * 4 - m[2] * w.slip * 3, 1.5 + Math.random() * 3, car.v[2] * .4 + (Math.random() - .5) * 4 - m[8] * w.slip * 3, .06, 0, 1, .7, snow ? [.6, .66, .75] : [.3, .25, .19], 9.8);
    });
    if (dt && car.dmg.engine > .45 && Math.random() < dt * 22 * car.dmg.engine) dust.add(car.p[0] + m[2] * 1.5, car.p[1] + .4, car.p[2] + m[8] * 1.5, car.v[0] * .6, 1.4, car.v[2] * .6, .35, 1.6, .35, 1.3, [.55, .55, .56], 0);
    for (const f of flying) { if (f.w <= 0) continue; f.v[1] -= 9.8 * dt; const p = f.m.position; p.x += f.v[0] * dt; p.y += f.v[1] * dt; p.z += f.v[2] * dt; f.m.rotation.x += f.w * dt; f.m.rotation.z += f.w * .6 * dt; const g = R.ground(T, p.x, p.z, car.idx) + .08; if (p.y < g) { p.y = g; f.v[1] *= -.3; f.v[0] *= .6; f.v[2] *= .6; f.w *= .5; if (f.w < .3) f.w = 0; } }
    // ghost
    if (ghost && best && best.g) { const q = (clock) / .125, i = Math.floor(q) * 7, g = best.g, on = mode === 'run' && i + 13 < g.length; ghost.group.visible = on && Math.hypot(g[i] - car.p[0], g[i + 2] - car.p[2]) > 3; if (on) { const t = q - Math.floor(q), a = j => g[i + j] + (g[i + 7 + j] - g[i + j]) * t; ghost.group.position.set(a(0), a(1), a(2)); ghost.group.quaternion.set(g[i + 3], g[i + 4], g[i + 5], g[i + 6]).normalize().slerp(tq.set(g[i + 10], g[i + 11], g[i + 12], g[i + 13]).normalize(), t); ghost.wheels.forEach((w, k) => w.position.set((k % 2 ? -1 : 1) * gs.track, gs.rw + .16 - gs.rest, gs.wb[k >> 1])); } }
    camera(dt);
  }
  function camera(dt) {
    const m = car.m, p = car.p; let fov = cam.userData.fov; mesh.body.visible = true;
    if (mode === 'menu' || mode === 'load') {
      const a = time * .16 + 2.5, port = innerWidth < innerHeight, r = (port ? 8.6 : 6.2) + (car.spec.rw > .36 ? .5 : 0); cam.position.set(p[0] + Math.sin(a) * r, p[1] + 1.15, p[2] + Math.cos(a) * r); const g = R.ground(T, cam.position.x, cam.position.z, car.idx) + .5; if (cam.position.y < g) cam.position.y = g;
      tv.set(p[0], p[1], p[2]); if (port) tv.y -= 2.9; else { const rx = Math.cos(a), rz = -Math.sin(a); const k = Math.min(1.7, innerWidth / innerHeight * .8); tv.x -= rx * k; tv.z -= rz * k; } cam.up.copy(UPV); cam.lookAt(tv); fov = port ? 58 : 46;
    } else if (O.cam === 2 && mode !== 'done') {
      cam.position.set(p[0] + m[1] * .62 + m[2] * .72, p[1] + m[4] * .62 + m[5] * .72, p[2] + m[7] * .62 + m[8] * .72); cam.up.set(m[1], m[4], m[7]).lerp(UPV, .4).normalize(); tv.set(p[0] + m[2] * 20 + m[0] * car.steer * 3, p[1] + m[5] * 20 + .5, p[2] + m[8] * 20 + m[6] * car.steer * 3); cam.lookAt(tv); fov += 8 + car.speed * .12;
    } else {
      const far = O.cam === 1, up = car.spec.rw > .36 ? .45 : 0, D = (far ? 7.6 : 5.3) + up, Hh = (far ? 2.7 : 1.75) + up * .3, v = car.speed; let hx = m[2], hz = m[8]; const l0 = Math.hypot(hx, hz) || 1; hx /= l0; hz /= l0;
      if (v > 4 && car.fwd > 0) { const k = clamp((v - 4) / 10, 0, 1) * .52; hx += (car.v[0] / v - hx) * k; hz += (car.v[2] / v - hz) * k; const l = Math.hypot(hx, hz) || 1; hx /= l; hz /= l; }
      const tx = p[0] - hx * D, tz = p[2] - hz * D, ty = p[1] + Hh;
      if (!camP) camP = { x: tx, y: ty, z: tz, hx, hz }; const k = 1 - Math.exp(-dt * 7.5); camP.hx += (hx - camP.hx) * k; camP.hz += (hz - camP.hz) * k; const l = Math.hypot(camP.hx, camP.hz) || 1; camP.y += (ty - camP.y) * (1 - Math.exp(-dt * 9)); const dd = D + v * .022;
      cam.position.set(p[0] - camP.hx / l * dd, camP.y, p[2] - camP.hz / l * dd); const g = R.ground(T, cam.position.x, cam.position.z, car.idx) + .55; if (cam.position.y < g) cam.position.y = g;
      camL.set(p[0] + camP.hx / l * 4, p[1] + .75, p[2] + camP.hz / l * 4); cam.up.copy(UPV); cam.lookAt(camL); fov += car.speed * .24;
    }
    shakeV *= Math.exp(-dt * 5); const sh = shakeV * .22 + (car.contacts && mode === 'run' ? clamp(car.speed / 50, 0, 1) * .012 : 0); if (sh > .001 && !matchMedia('(prefers-reduced-motion:reduce)').matches) { cam.position.x += (Math.random() - .5) * sh; cam.position.y += (Math.random() - .5) * sh; cam.rotation.z += (Math.random() - .5) * sh * .1; }
    if (Math.abs(cam.fov - fov) > .05) { cam.fov += (fov - cam.fov) * (dt ? Math.min(1, dt * 6) : 1); cam.updateProjectionMatrix(); }
  }
  const last = {}; const put = (id, v) => { if (last[id] !== v) { last[id] = v; $(id).textContent = v; } };
  function hud(dt) {
    put('clock', fmt(clock + pen)); put('kmh', Math.round(car.speed * 3.6)); put('gear', car.gear < 0 ? 'R' : mode === 'count' ? 'N' : car.gear);
    const r = clamp(car.rpm / car.spec.red, 0, 1), rk = Math.round(r * 60) / 60; if (last.rpm !== rk) { last.rpm = rk; $('rev').style.transform = `scaleX(${rk})`; $('rev').classList.toggle('red', rk > .92); }
    const pr = clamp((car.loc.s - T.start) / (T.finish - T.start), 0, 1); $('here').style.left = pr * 100 + '%'; const d = Math.round(car.dmg.total); if (last.dmg !== d) { last.dmg = d; $('dmg').textContent = d ? 'Damage ' + d + '%' : 'No damage'; $('dmg').className = d > 60 ? 'bad' : d > 20 ? 'warn' : ''; }
    if (O.probe) $('probe').textContent = `Fingers ${touch.n || 0}  Gas ${inp.gas.toFixed(1)}  Brake ${inp.brake.toFixed(1)}  Steer ${inp.steer.toFixed(2)}  Sensor ${tilt.live() ? tilt.src : 'none'}  Speed ${car.speed.toFixed(1)}  ${mode}`;
    if (O.pads === 'tilt') { if (document.body.classList.contains('tilt') !== tilt.live()) layout(); $('tdot').style.left = 50 - inp.steer * 50 + '%'; }
    if (msgT > 0) { msgT -= dt; if (msgT <= 0) $('msg').textContent = ''; }
  }

  let tPrev = 0, slow = 0, frames = 0, manual = false;
  function frame(now) {
    if (!manual) requestAnimationFrame(frame); const raw = (now - tPrev) / 1000; tPrev = now; if (mode === 'load' || !W || !car) return; const dt = clamp(raw, 0, .05); tick(dt);
    // hold the frame rate by easing off the resolution
    if ((mode === 'run') && raw < .2) { slow += raw; if (++frames === 50) { const a = slow / 50; if (a > .0235 && scale > .55) { scale *= .86; size(); } else if (a > .034 && scale <= .55 && sun.castShadow) { Q = 0; shadows(); } slow = frames = 0; } }
  }
  function tick(dt, noRender) {
    if (mode !== 'pause') { time += dt; readInput(dt); if (mode !== 'menu') { sim(dt); rules(dt); if (mode === 'run' || mode === 'count') hud(dt); } draw(dt); dust.step(dt); audio.update(car, T.cfg.snow, mode === 'run' || mode === 'count' || mode === 'done'); W.update(cam, time, ren.getPixelRatio()); }
    if (!noRender) ren.render(scene, cam);
  }

  // ---------- menu
  function mapPath(t) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < t.n; i++) { a = Math.min(a, t.X[i]); b = Math.max(b, t.X[i]); c = Math.min(c, t.Z[i]); d = Math.max(d, t.Z[i]); } const k = 1 / Math.max((d - c) / 300, (b - a) / 60); let P = ''; for (let i = 0; i < t.n; i += 4) P += (i ? 'L' : 'M') + (10 + (t.Z[i] - c) * k).toFixed(1) + ' ' + (35 - (t.X[i] - (a + b) / 2) * -k).toFixed(1); return [P, 20 + (d - c) * k]; }
  function drawMenu() {
    const c = cfgOf(O.stage), b = save.best[bkey(c)], [P, w] = mapPath(T), tg = targets();
    $('stages').innerHTML = stages.map(s => `<button type="button" data-s="${s.id}" aria-pressed="${s.id === O.stage}">${s.name}</button>`).join('');
    $('map').setAttribute('viewBox', `0 0 ${w.toFixed(0)} 70`); $('map').innerHTML = `<path d="${P}"/>`;
    $('sInfo').textContent = `${c.where}. ${((T.finish - T.start) / 1000).toFixed(1)} km, ${T.corners.length} corners.`;
    $('sBest').innerHTML = `<div><dt>Your best</dt><dd>${b ? fmt(b.t) : 'Not set'}</dd></div><div><dt>Gold</dt><dd>${fmt(tg[0])}</dd></div><div><dt>Bronze</dt><dd>${fmt(tg[2])}</dd></div><div><dt>God target</dt><dd>${fmt(R.target(c, T.par) / 1000)}</dd></div>`;
    const s = spec(); $('cName').textContent = s.name; $('cInfo').textContent = `${s.tag}, ${s.hp} hp, ${s.mass} kg. ${s.blurb}`;
    document.querySelectorAll('[data-o]').forEach(e => { const k = e.dataset.o; e.checked = !!O[k]; }); document.querySelectorAll('[data-pads]').forEach(e => e.setAttribute('aria-pressed', e.dataset.pads === O.pads)); document.querySelectorAll('[data-cls]').forEach(e => e.setAttribute('aria-pressed', e.dataset.cls === s.cls)); $('probe').hidden = !O.probe; $('oQ').value = O.q; $('oTilt').value = 60 - O.tilt; layout(); document.body.classList.toggle('manual', O.manual);
  }
  $('stages').addEventListener('click', e => { const s = e.target.dataset.s; if (!s || s === O.stage || busy) return; O.stage = s; store(); $('stages').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s)); loadStage(); });
  const turn = d => { if (busy) return; const set = CARS.map((c, i) => i).filter(i => CARS[i].cls === spec().cls), n = set.length; O.car = set[(set.indexOf(O.car) + d + n) % n]; store(); setCar(); drawMenu(); }; $('cPrev').onclick = () => turn(-1); $('cNext').onclick = () => turn(1);
  document.querySelectorAll('[data-cls]').forEach(e => e.onclick = () => { if (busy || spec().cls === e.dataset.cls) return; O.car = CARS.findIndex(c => c.cls === e.dataset.cls); store(); setCar(); drawMenu(); });
  document.querySelectorAll('[data-pads]').forEach(e => e.onclick = () => { O.pads = e.dataset.pads; store(); $('tiltMsg').textContent = ''; drawMenu(); if (O.pads === 'tilt') tilt.arm(); });
  $('oQ').onchange = e => { O.q = +e.target.value; store(); Q = O.q; scale = 1; size(); $('opts').hidden = true; loadStage(); };
  $('oTilt').oninput = e => { O.tilt = 60 - e.target.value; store(); };
  $('go').onclick = begin; $('again').onclick = begin; $('retry').onclick = begin; $('toMenu').onclick = $('quit').onclick = () => { setCar(); menu(); }; $('resume').onclick = resume; $('bPause').onclick = pause; $('bCam').onclick = cycleCam;
  const opt = $('opts'); $('bOpts').onclick = () => { opt.hidden = false; $('closeOpts').focus(); }; $('closeOpts').onclick = () => { opt.hidden = true; $('bOpts').focus(); };
  document.querySelectorAll('[data-o]').forEach(e => e.addEventListener('change', () => { const k = e.dataset.o; O[k] = e.checked; if (k === 'mute') audio.mute(O.mute); store(); drawMenu(); }));
  $('bFull').onclick = () => { const d = document.documentElement; try { const p = document.fullscreenElement ? document.exitFullscreen() : d.requestFullscreen && d.requestFullscreen(); if (p && p.then) p.then(() => { if (document.fullscreenElement && coarse && screen.orientation && screen.orientation.lock) return screen.orientation.lock('landscape'); }).catch(() => { }); } catch (e) { } };
  audio.mute(O.mute); size();
  R.scores.init({
    fmt: t => { const c = Math.round(t * 100), m = Math.floor(c / 6000), q = c - m * 6000; return m + ':' + String(Math.floor(q / 100)).padStart(2, '0') + '.' + String(q % 100).padStart(2, '0'); },
    stages: () => stages.map(s => ({ key: bkey(s), name: s.name })), current: () => bkey(T.cfg), target: k => { const s = stages.find(q => bkey(q) === k); return s && R.target(s, R.parOnly(s)); }, label: k => (stages.find(s => bkey(s) === k) || { name: 'this stage' }).name,
    bests: () => stages.map(bkey).filter(k => save.best[k]).map(k => { const b = save.best[k]; return { stage: k, ms: Math.round(b.t * 1000), car: b.car, dmg: Math.min(99, b.dmg || 0) }; })
  });
  // after the permission reload, pick the sensor straight back up
  if (O.pads === 'tilt') tilt.listen();

  // Test hook: a simple driver and manual stepping
  G.Rally.debug = {
    scene, tilt, get s() { return { Q, scene, mode, car, T, clock, pen, cam, ren, scale, inp, rec, O }; }, tick, stop() { manual = true; }, begin, menu, setCar, loadStage, finish,
    pilot(skill) { const V = this.V && this.V.T === T ? this.V : (this.V = Object.assign(R.speedProfile(T, T.cfg.mu * skill, 6, 50), { T })), v = car.speed, i = car.idx, j = Math.min(T.n - 1, i + Math.round((5 + v * .42) / 2)); let e = Math.atan2(T.X[j] - car.p[0], T.Z[j] - car.p[2]) - Math.atan2(car.m[2], car.m[8]); e = Math.atan2(Math.sin(e), Math.cos(e)); touch.steer = clamp(e * 2.6 - car.w[1] * .12, -1, 1); const q = V[Math.min(T.n - 1, i + Math.round(v * .12) + 1)]; touch.gas = v < q ? clamp((q - v) * .6, .1, 1) : 0; touch.brake = v > q + .8 ? clamp((v - q) * .3, 0, 1) : 0; }
  };
  const fonts = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('800 40px "Saira Condensed"'), new Promise(r => setTimeout(r, 1500))]) : Promise.resolve();
  fonts.catch(() => { }).then(loadStage).catch(e => { $('load').textContent = 'The stage could not be built: ' + e.message; }); requestAnimationFrame(frame);
})(window);
