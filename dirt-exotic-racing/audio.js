// Dirt Exotic Racing: synthesised sound and the co-driver's voice. No audio files.
(function (G) {
  'use strict';
  const { clamp } = G.Rally;
  let ac = null, out, N = {}, muted = false;
  function noiseBuf() { const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
  const gain = (v, to) => { const g = ac.createGain(); g.gain.value = v; g.connect(to); return g; };
  function start() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try {
      ac = new AC(); out = ac.createDynamicsCompressor(); const master = gain(muted ? 0 : .8, ac.destination); out.connect(master); N.master = master; N.buf = noiseBuf();
      // engine: firing-order saw stack through a soft clipper and a throttle-driven filter
      const eg = gain(0, out), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.2; lp.connect(eg);
      const sh = ac.createWaveShaper(), cv = new Float32Array(257); for (let i = 0; i < 257; i++) { const x = i / 128 - 1; cv[i] = Math.tanh(x * 3.2); } sh.curve = cv; sh.connect(lp);
      N.osc = [[1, .5, 'sawtooth'], [.5, .55, 'square'], [2.01, .2, 'sawtooth'], [.25, .3, 'triangle']].map(([m, v, t]) => { const o = ac.createOscillator(); o.type = t; o.connect(gain(v, sh)); o.start(); return [o, m]; });
      N.eg = eg; N.lp = lp;
      const band = (f, q, type) => { const s = ac.createBufferSource(); s.buffer = N.buf; s.loop = true; const b = ac.createBiquadFilter(); b.type = type || 'bandpass'; b.frequency.value = f; b.Q.value = q; const g = gain(0, out); s.connect(b); b.connect(g); s.start(0, Math.random()); return { b, g }; };
      N.road = band(420, .5); N.slip = band(1500, .8); N.wind = band(700, .3); N.turbo = band(5200, 9); N.breath = band(260, 1.2);
    } catch (e) { ac = null; }
  }
  const set = (p, v, t) => p.setTargetAtTime(v, ac.currentTime, t || .03);
  function update(c, snow, active) {
    if (!ac) return;
    const r = c.rpm / 60 * c.spec.cyl / 2 * (c.spec.cyl > 8 ? .8 : c.spec.cyl > 4 ? .7 : 1), load = c.throttle, v = c.speed;
    for (const [o, m] of N.osc) set(o.frequency, Math.max(20, r * m * (1 + (c.dmg.engine > .3 ? (Math.random() - .5) * .08 * c.dmg.engine : 0))), .018);
    set(N.lp.frequency, 380 + 2600 * load + c.rpm * .22); set(N.eg.gain, active ? .055 + .1 * load + .03 * c.rpm / 8000 : 0, .04);
    set(N.breath.g.gain, active ? .1 * load : 0);
    const on = c.contacts / 4;
    set(N.road.g.gain, active ? on * clamp(v / 32, 0, 1) * (snow ? .2 : .42) * (c.off ? 1.4 : 1) : 0); set(N.road.b.frequency, (snow ? 240 : 380) + v * 14);
    set(N.slip.g.gain, active ? on * clamp((c.slide * .5 + c.spin * .4) * v / 14, 0, 1) * (snow ? .14 : .3) : 0); set(N.slip.b.frequency, snow ? 2600 : 1300 + v * 20);
    set(N.wind.g.gain, active ? clamp(v / 50, 0, 1) ** 2 * .16 : 0); set(N.turbo.g.gain, active && c.spec.turbo ? c.boost * .05 : 0); set(N.turbo.b.frequency, 3200 + c.boost * 3600);
  }
  function burst(dur, f, vol, type) { if (!ac) return; const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = gain(vol, out); s.buffer = N.buf; b.type = type || 'lowpass'; b.frequency.value = f; s.connect(b); b.connect(g); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + dur); s.start(0, Math.random()); s.stop(ac.currentTime + dur); }
  function tone(f, dur, vol) { if (!ac) return; const o = ac.createOscillator(), g = gain(vol, out); o.type = 'square'; o.frequency.value = f; o.connect(g); g.gain.setValueAtTime(vol, ac.currentTime + dur * .7); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + dur); o.start(); o.stop(ac.currentTime + dur); }
  function thump(dv) { const v = clamp(dv / 12, .15, 1); burst(.35 + v * .4, 500 + 900 * v, v * 1.1); if (dv > 4) burst(.5, 3800, v * .35, 'highpass'); if (ac) { const o = ac.createOscillator(), g = gain(v * .7, out); o.frequency.setValueAtTime(110, ac.currentTime); o.frequency.exponentialRampToValueAtTime(34, ac.currentTime + .22); o.connect(g); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .26); o.start(); o.stop(ac.currentTime + .28); } }
  let voice = null;
  function say(text, urgent) {
    const s = window.speechSynthesis; if (!s || muted) return;
    try {
      if (urgent) s.cancel(); if (!voice) { const v = s.getVoices(); voice = v.find(q => /en[-_]GB/i.test(q.lang)) || v.find(q => /^en/i.test(q.lang)) || null; }
      const u = new SpeechSynthesisUtterance(text); if (voice) u.voice = voice; u.lang = 'en-GB'; u.rate = 1.28; u.volume = 1; s.speak(u);
    } catch (e) { /* no speech on this device: the cards still show */ }
  }
  G.Rally.audio = { start, update, thump, tone, say, shift: () => burst(.09, 1500, .16), pop: () => burst(.07, 900, .3, 'bandpass'), hush() { try { speechSynthesis.cancel(); } catch (e) { } }, mute(m) { muted = m; if (ac) N.master.gain.value = m ? 0 : .8; if (m) this.hush(); }, suspend() { if (ac) ac.suspend(); this.hush(); } };
})(window);
