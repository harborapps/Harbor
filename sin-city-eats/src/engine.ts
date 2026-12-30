import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { radial } from './textures'
import { clamp, damp, lerp } from './util'
import type { City } from './city'

/** Renderer, sky, lights, weather visuals and particles. */
export class Engine {
  r: THREE.WebGLRenderer; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(62, 1, 0.25, 2600); comp: EffectComposer; bloom: UnrealBloomPass
  hemi = new THREE.HemisphereLight(); sun = new THREE.DirectionalLight(); spot = new THREE.SpotLight(0xfff0d0, 0, 70, 0.55, 0.6, 1.1); pl: THREE.PointLight[] = []; sky: THREE.Mesh; skyU: any; rain = 0; dust = 0; city!: City
  private rainL: THREE.LineSegments; private rp: Float32Array; private P: { x: number; y: number; z: number; vx: number; vy: number; vz: number; l: number; m: number; s: number; g: number; c: THREE.Color }[] = []; private pg = new THREE.BufferGeometry(); private pm: THREE.Points; pr = 1; private ft = 16; private slow = 0; room: { lamps: THREE.Vector3[]; group: THREE.Group; amb: number; anim(t: number, dt: number): void } | null = null; private hemiI = 1; private sunI = 1; private baseFog = 0.001; private env: THREE.Texture | null = null; private fogC = new THREE.Color(); private flash = 0
  constructor(public el: HTMLElement, public hi: boolean) {
    this.r = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.shadowMap.enabled = hi; this.r.shadowMap.type = THREE.PCFSoftShadowMap; el.appendChild(this.r.domElement)
    this.pr = Math.min(devicePixelRatio || 1, hi ? 1.5 : 1.2)
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: hi ? 4 : 2 }); this.comp = new EffectComposer(this.r, rt); this.comp.addPass(new RenderPass(this.scene, this.cam)); this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.55, 0.92); this.comp.addPass(this.bloom); this.comp.addPass(new OutputPass())
    this.scene.add(this.hemi, this.sun, this.sun.target, this.spot, this.spot.target); this.sun.castShadow = hi; const s = this.sun.shadow; s.mapSize.set(2048, 2048); s.camera.left = s.camera.bottom = -65; s.camera.right = s.camera.top = 65; s.camera.near = 1; s.camera.far = 420; s.bias = -0.0006; s.normalBias = 0.06
    for (let i = 0; i < (hi ? 7 : 3); i++) { const p = new THREE.PointLight(0xffb870, 0, 26, 1.6); this.pl.push(p); this.scene.add(p) }
    this.skyU = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, stars: { value: 1 }, cloud: { value: 0 }, flash: { value: 0 }, sun: { value: 0 } }
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(2200, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.skyU, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform vec3 top,mid,bot;uniform float stars,cloud,flash,sun;
float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(bot,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.15,.75,y));
if(sun>.5){vec3 s=normalize(vec3(-.8,.12,-.55));float k=max(dot(v,s),0.);c+=vec3(1.3,.55,.2)*pow(k,14.)*.6+vec3(3.,1.7,.8)*smoothstep(.9985,.9993,k);float b=sin(v.y*46.+sin(v.x*7.)*1.4+v.z*3.);c+=vec3(.5,.13,.16)*smoothstep(.45,1.,b)*smoothstep(.02,.12,y)*smoothstep(.5,.15,y)*.55;}
vec3 q=floor(v*430.);float s=step(.9988,h(q));c+=vec3(s)*h(q+1.)*stars*(1.-cloud)*smoothstep(.08,.4,y);c=mix(c,c*.55+vec3(.035,.03,.045),cloud);c+=flash*vec3(.5,.55,.8);gl_FragColor=vec4(c,1.);}` })); this.sky.frustumCulled = false; this.sky.renderOrder = -5; this.scene.add(this.sky)
    const N = hi ? 1100 : 500; this.rp = new Float32Array(N * 6); for (let i = 0; i < N; i++) { const x = (Math.random() - 0.5) * 50, y = Math.random() * 26, z = (Math.random() - 0.5) * 50; this.rp.set([x, y, z, x + 0.04, y + 0.75, z], i * 6) } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.rp, 3)); this.rainL = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xaabfe0, transparent: true, opacity: 0.3, fog: false })); this.rainL.frustumCulled = false; this.scene.add(this.rainL)
    const M = 420; this.pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(M * 3), 3)); this.pg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(M * 4), 4)); this.pg.setAttribute('size', new THREE.BufferAttribute(new Float32Array(M), 1)); this.pm = new THREE.Points(this.pg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: radial() }, k: { value: 600 } }, vertexShader: 'attribute float size;attribute vec4 color;varying vec4 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(260.,size*k/max(.3,-m.z));}', fragmentShader: 'uniform sampler2D t;varying vec4 c;void main(){gl_FragColor=vec4(c.rgb,c.a*texture2D(t,gl_PointCoord).r*texture2D(t,gl_PointCoord).a);}' })); this.pm.frustumCulled = false; this.scene.add(this.pm)
    this.resize()
  }
  setCity(c: City) {
    if (this.city) { this.scene.remove(this.city.group); this.city.dispose() } this.city = c; this.scene.add(c.group); const d = false, U = this.skyU
    void U; void d; this.scene.fog = new THREE.FogExp2(0x1d1328, 0.0017); this.r.toneMappingExposure = 1.12; this.setTime(0); 
    const e = new THREE.Scene(); const sk = this.sky.clone(); sk.scale.setScalar(0.02); e.add(sk); const cols = [0xff3d8b, 0x33d0ff, 0xffb040, 0xffe0b0, 0x9a5aff, 0xffc070], bx = new THREE.BoxGeometry(1, 1, 1); for (let i = 0; i < 26; i++) { const a = i * 0.243, m = new THREE.Mesh(bx, new THREE.MeshBasicMaterial({ color: new THREE.Color(cols[i % 6]).multiplyScalar(d ? 1 : 3.4) })); m.position.set(Math.cos(a) * 20, 1 + (i * 7 % 5) * 1.6, Math.sin(a) * 20); m.scale.set(1.6, 1 + (i % 4) * 1.6, 1.6); e.add(m) } const gr = new THREE.Mesh(new THREE.CircleGeometry(40, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: d ? 0x6a4030 : 0x15101a })); gr.position.y = -2; e.add(gr)
    const pm = new THREE.PMREMGenerator(this.r); this.env?.dispose(); this.env = pm.fromScene(e, 0.02, 0.1, 100).texture; pm.dispose(); this.scene.environment = this.env; this.scene.environmentIntensity = 0.85; this.setTime(this.clock)
  }
  clock = 21 * 60; night = 1
  /** Paints the sky, sun, fog and city lights for a minute of the day. */
  setTime(min: number) {
    this.clock = min; const h = (min / 60) % 24, ss = THREE.MathUtils.smoothstep, day = ss(h, 6.1, 8) * (1 - ss(h, 17.4, 19.2)), warm = Math.max(ss(h, 5.2, 6.4) * (1 - ss(h, 6.8, 8.4)), ss(h, 16.8, 18.4) * (1 - ss(h, 18.9, 20.2))), U = this.skyU, mix = (o: THREE.Color, n: number, d: number, w: number) => o.setHex(n).lerp(TMP.setHex(d), day).lerp(TMP.setHex(w), warm * 0.85)
    this.night = 1 - day; mix(U.top.value, 0x03040c, 0x1f5fb8, 0x1c2450); mix(U.mid.value, 0x10102c, 0x6fa8dc, 0xa8506a); mix(U.bot.value, 0x4a2748, 0xe2cfae, 0xff9a55); U.stars.value = 0.9 * (1 - Math.max(day, warm * 0.8)); U.sun.value = h > 12 && warm > 0.25 ? 1 : 0
    mix(this.hemiC, 0x7a80c8, 0xbcd2f4, 0xc08aa8); mix(this.gndC, 0x8a5a4a, 0xa88a68, 0x7a4c38); this.hemiI = lerp(2.3, 1.75, day); mix(this.sun.color, 0x9db4ff, 0xfff0d6, 0xffb98a); this.sunI = lerp(lerp(0.75, 2.7, day), 2.3, warm * 0.8); mix(this.fogC, 0x1d1328, 0xb9b2a6, 0xb0705c); this.baseFog = lerp(0.0017, 0.0008, day); this.r.toneMappingExposure = lerp(1.12, 0.8, day); this.bloom.strength = lerp(0.46, 0.14, day)
    const a = clamp((h - 6) / 12, 0, 1) * Math.PI; this.sunV.set(60, 130, 45).lerp(TV.set(Math.cos(a) * 110, 30 + Math.sin(a) * 105, h > 12 ? -60 * warm + 45 * (1 - warm) : 45), Math.max(day, warm)); this.city.setNight(this.night)
    if (!this.room) { this.tint(); this.hemi.intensity = this.hemiI; this.sun.intensity = this.sunI }
  }
  private hemiC = new THREE.Color(); private gndC = new THREE.Color(); private sunV = new THREE.Vector3(60, 130, 45)
  setRoom(r: Engine['room']) { if (this.room) this.scene.remove(this.room.group); this.room = r; if (r) this.scene.add(r.group); this.city.group.visible = !r; this.sky.visible = !r; this.hemi.intensity = r ? r.amb : this.hemiI; this.sun.intensity = r ? 0 : this.sunI; if (r) { this.hemi.color.set(0xffdfc0); this.hemi.groundColor.set(0x9a6a58) } else this.tint() }
  private tint() { this.hemi.color.copy(this.hemiC); this.hemi.groundColor.copy(this.gndC) }
  resize() { const w = this.el.clientWidth || innerWidth, h = this.el.clientHeight || innerHeight; this.r.setPixelRatio(this.pr); this.r.setSize(w, h); this.comp.setPixelRatio(this.pr); this.comp.setSize(w, h); if (!this.hi) this.bloom.setSize(w * this.pr / 2, h * this.pr / 2); this.cam.aspect = w / h; this.cam.fov = w / h < 0.8 ? 74 : 60; this.cam.updateProjectionMatrix(); (this.pm.material as THREE.ShaderMaterial).uniforms.k.value = h * this.pr * 0.9 }
  puff(x: number, y: number, z: number, o: { n?: number; v?: number; up?: number; l?: number; s?: number; g?: number; c?: number; k?: number }) { for (let i = 0; i < (o.n || 1); i++) { if (this.P.length >= 420) this.P.shift(); const v = o.v ?? 1, l = (o.l ?? 1) * (0.6 + Math.random() * 0.7); this.P.push({ x, y, z, vx: (Math.random() - 0.5) * v * 2, vy: (o.up ?? 1) * (0.5 + Math.random()), vz: (Math.random() - 0.5) * v * 2, l, m: l, s: o.s ?? 1, g: o.g ?? 0, c: new THREE.Color(o.c ?? 0x999999).multiplyScalar(o.k ?? 1) }) } }
  update(dt: number, t: number, fx: number, fy: number, fz: number, raining: boolean, dusty: boolean) {
    this.rain = damp(this.rain, raining ? 1 : 0, 0.45, dt); this.dust = damp(this.dust, dusty ? 1 : 0, 0.35, dt); const c = this.cam.position, R = this.rain, D = this.dust
    this.sky.position.copy(c); this.skyU.cloud.value = Math.max(R, D * 0.6); this.flash = Math.max(0, this.flash - dt * 4); if (R > 0.8 && Math.random() < dt * 0.05) this.flash = 1; this.skyU.flash.value = this.flash * (Math.random() * 0.5 + 0.5)
    const f = this.scene.fog as THREE.FogExp2; f.density = this.baseFog * (1 + R * 1.5) + D * 0.011; f.color.copy(this.fogC).lerp(TMP.setHex(0xb27a4c), D * 0.8)
    if (this.room) { f.density = 0.004; f.color.setRGB(0.05, 0.03, 0.04) }
    const off = this.sunV; this.sun.position.set(fx, fy, fz).add(off); this.sun.target.position.set(fx, fy, fz)
    const g = this.city.groundMats; g[0].roughness = lerp(0.82, 0.16, R); g[0].color.setScalar(lerp(1, 0.5, R)); g[1].roughness = lerp(0.88, 0.28, R); g[1].color.setScalar(lerp(1, 0.68, R)); g[0].envMapIntensity = lerp(1, 2.2, R)
    this.rainL.visible = R > 0.03 && !this.room; if (this.rainL.visible) { const a = this.rp; (this.rainL.material as any).opacity = 0.32 * R; for (let i = 0; i < a.length; i += 6) { let y = a[i + 1] - 30 * dt; if (y < 0) y += 26; a[i + 1] = y; a[i + 4] = y + 0.75 } this.rainL.geometry.attributes.position.needsUpdate = true; this.rainL.position.set(c.x, c.y - 11, c.z) }
    // nearest street lamps become real lights
    const L = this.room ? this.room.lamps : this.city.lamps, near: { d: number; l: THREE.Vector3 }[] = []; for (const l of L) { const d = (l.x - fx) ** 2 + (l.z - fz) ** 2; if (d < 4900) near.push({ d, l }) } near.sort((a, b) => a.d - b.d); this.pl.forEach((p, i) => { const n = near[i]; if (n) { p.position.copy(n.l); p.intensity = (this.room ? 22 : 42 * this.night) * clamp(1.6 - Math.sqrt(n.d) / 42, 0, 1) } else p.intensity = 0 })
    const P = this.P, pa = this.pg.attributes.position as THREE.BufferAttribute, ca = this.pg.attributes.color as THREE.BufferAttribute, sa = this.pg.attributes.size as THREE.BufferAttribute; for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.l -= dt; if (p.l <= 0) { P.splice(i, 1); continue } p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.g && p.vy < 0 && p.y < 0.1) { p.y = 0.1; p.vx *= 0.8; p.vz *= 0.8 } } for (let i = 0; i < P.length; i++) { const p = P[i], k = p.l / p.m; pa.setXYZ(i, p.x, p.y, p.z); ca.setXYZW(i, p.c.r, p.c.g, p.c.b, p.g ? 1 : k * 0.5); sa.setX(i, p.g ? p.s : p.s * (1.7 - k)) } this.pg.setDrawRange(0, P.length); pa.needsUpdate = ca.needsUpdate = sa.needsUpdate = true
    if (this.room) this.room.anim(t, dt); else { for (const a of this.city.anim) a(t, dt); this.city.setSignals(t) }
  }
  render(dt: number) { this.comp.render(dt); this.ft = lerp(this.ft, Math.min(dt, 0.2) * 1000, 0.03); if (this.ft > 27) this.slow += dt; else this.slow = Math.max(0, this.slow - dt); if (this.slow > 4 && this.pr > 0.65) { this.slow = 0; this.ft = 16; this.pr *= 0.82; if (this.pr < 1 && this.r.shadowMap.enabled) { this.r.shadowMap.enabled = false; this.sun.castShadow = false } this.resize() } }
}
const TMP = new THREE.Color(), TV = new THREE.Vector3()
