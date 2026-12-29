import { clamp } from './util'
/** Small synthesised sound kit: no audio files needed. */
export class Sound {
  ctx: AudioContext | null = null; out!: GainNode; muted = false; radio = true
  private eng!: OscillatorNode; private eng2!: OscillatorNode; private eg!: GainNode; private ef!: BiquadFilterNode
  private sir!: OscillatorNode; private sg!: GainNode; private rg!: GainNode; private sk!: GainNode; private nb!: AudioBuffer; private mg!: GainNode; private next = 0; private step = 0
  start() {
    if (this.ctx) { this.ctx.resume(); return }
    const C = (window as any).AudioContext || (window as any).webkitAudioContext; if (!C) return
    const c: AudioContext = (this.ctx = new C()); this.out = c.createGain(); this.out.gain.value = this.muted ? 0 : 0.5; const cp = c.createDynamicsCompressor(); this.out.connect(cp).connect(c.destination)
    this.nb = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = this.nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    this.eg = c.createGain(); this.eg.gain.value = 0; this.ef = c.createBiquadFilter(); this.ef.type = 'lowpass'; this.ef.frequency.value = 400; this.eng = c.createOscillator(); this.eng.type = 'sawtooth'; this.eng2 = c.createOscillator(); this.eng2.type = 'square'; this.eng.connect(this.ef); this.eng2.connect(this.ef); this.ef.connect(this.eg).connect(this.out); this.eng.start(); this.eng2.start()
    this.sir = c.createOscillator(); this.sir.type = 'triangle'; this.sg = c.createGain(); this.sg.gain.value = 0; this.sir.connect(this.sg).connect(this.out); this.sir.start()
    const loop = (f: number, type: BiquadFilterType) => { const s = c.createBufferSource(); s.buffer = this.nb; s.loop = true; const q = c.createBiquadFilter(); q.type = type; q.frequency.value = f; const g = c.createGain(); g.gain.value = 0; s.connect(q).connect(g).connect(this.out); s.start(); return g }
    this.rg = loop(2600, 'lowpass'); this.sk = loop(1900, 'bandpass'); this.mg = c.createGain(); this.mg.gain.value = 0; this.mg.connect(this.out)
  }
  mute(m: boolean) { this.muted = m; if (this.ctx) this.out.gain.setTargetAtTime(m ? 0 : 0.5, this.ctx.currentTime, 0.05) }
  update(o: { rpm: number; on: boolean; heli: boolean; siren: number; rain: number; skid: number; inCar: boolean; t: number }) {
    const c = this.ctx; if (!c) return; const T = c.currentTime, s = (p: AudioParam, v: number, k = 0.06) => p.setTargetAtTime(v, T, k)
    const f = o.heli ? 24 : 42 + o.rpm * 120; s(this.eng.frequency, f); s(this.eng2.frequency, f * (o.heli ? 2.02 : 0.503)); s(this.ef.frequency, 240 + o.rpm * 1100); s(this.eg.gain, o.on ? (o.heli ? 0.2 : 0.07 + o.rpm * 0.07) : 0)
    s(this.sir.frequency, 700 + 330 * Math.sin(o.t * 4.2)); s(this.sg.gain, o.siren * 0.07); s(this.rg.gain, o.rain * 0.09); s(this.sk.gain, clamp(o.skid, 0, 1) * 0.12); s(this.mg.gain, o.inCar && this.radio ? 0.22 : 0, 0.2); if (o.inCar && this.radio) this.beat()
  }
  /** Four-on-the-floor for the club. */
  club() { if (!this.ctx) return; const c = this.ctx, sp = 60 / 124 / 4; if (this.next < c.currentTime) this.next = c.currentTime + 0.05; while (this.next < c.currentTime + 0.15) { const i = this.step++, T = this.next, b = i % 16, r = [45, 45, 48, 43][Math.floor(i / 32) % 4], hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12); if (b % 4 === 0) this.tone(135, 0.18, 'sine', 0.5, T, 42); if (b % 4 === 2) this.hiss(0.05, 7500, 0.12, T, undefined, 'highpass'); if (b % 4 !== 0) this.tone(hz(r - 12), 0.1, 'sawtooth', 0.1, T); if (b % 8 === 4) this.hiss(0.1, 2200, 0.16, T); if (b % 8 === 3) for (const n of [12, 15, 19]) this.tone(hz(r + n), 0.14, 'triangle', 0.05, T); this.next += sp } }
  private beat() {
    const c = this.ctx!, sp = 60 / 104 / 4; if (this.next < c.currentTime) this.next = c.currentTime + 0.05
    while (this.next < c.currentTime + 0.15) {
      const i = this.step++, T = this.next, b = i % 16, root = [45, 41, 48, 43][Math.floor(i / 32) % 4], hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12)
      if (b % 8 === 0) this.tone(120, 0.16, 'sine', 0.9, T, 40, this.mg); if (b % 8 === 4) this.hiss(0.13, 1800, 0.35, T, this.mg); if (b % 2 === 0) this.hiss(0.03, 8000, 0.16, T, this.mg, 'highpass')
      if ([0, 3, 6, 8, 11, 14].includes(b)) this.tone(hz(root), 0.14, 'sawtooth', 0.22, T, 0, this.mg); if (b % 4 === 2) for (const n of [12, 15, 19]) this.tone(hz(root + n + (root === 41 || root === 48 || root === 43 ? (n === 15 ? 1 : 0) : 0)), 0.18, 'triangle', 0.13, T, 0, this.mg)
      if ((i * 7) % 11 < 4) this.tone(hz(69 + [0, 3, 5, 7, 10][(i * 5) % 5]), 0.1, 'square', 0.035, T, 0, this.mg); this.next += sp
    }
  }
  tone(f: number, d: number, type: OscillatorType = 'sine', v = 0.3, at = 0, to = 0, dest?: AudioNode) { const c = this.ctx; if (!c) return; const T = at || c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, T); if (to) o.frequency.exponentialRampToValueAtTime(to, T + d); g.gain.setValueAtTime(v, T); g.gain.exponentialRampToValueAtTime(0.001, T + d); o.connect(g).connect(dest || this.out); o.start(T); o.stop(T + d + 0.02) }
  hiss(d: number, f: number, v: number, at = 0, dest?: AudioNode, type: BiquadFilterType = 'lowpass') { const c = this.ctx; if (!c) return; const T = at || c.currentTime, s = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nb; q.type = type; q.frequency.value = f; g.gain.setValueAtTime(v, T); g.gain.exponentialRampToValueAtTime(0.001, T + d); s.connect(q).connect(g).connect(dest || this.out); s.start(T, Math.random() * 0.7); s.stop(T + d) }
  crash(k: number) { this.hiss(0.15 + k * 0.4, 700 + k * 1500, 0.2 + k * 0.6); this.tone(90, 0.2, 'square', 0.2 * k, 0, 35) }
  punch() { this.hiss(0.09, 900, 0.5); this.tone(140, 0.1, 'sine', 0.5, 0, 50) }
  horn(v = 0.12) { this.tone(392, 0.35, 'sawtooth', v); this.tone(494, 0.35, 'sawtooth', v) }
  cash() { [660, 880, 1320].forEach((f, i) => this.ctx && this.tone(f, 0.25, 'triangle', 0.25, this.ctx.currentTime + i * 0.08)) }
  phone() { [988, 1319].forEach((f, i) => this.ctx && this.tone(f, 0.14, 'sine', 0.25, this.ctx.currentTime + i * 0.12)) }
  bad() { [330, 247, 165].forEach((f, i) => this.ctx && this.tone(f, 0.3, 'sawtooth', 0.12, this.ctx.currentTime + i * 0.16)) }
}
