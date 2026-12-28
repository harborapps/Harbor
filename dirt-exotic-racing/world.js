// Dirt Exotic Racing: everything you see. Textures are painted on canvases at load, so there are no image files.
(function (G) {
  'use strict';
  const R = G.Rally, { clamp, smooth, noise, DS, CELL, TILE } = R;
  const lin = h => new THREE.Color(h).convertSRGBToLinear();

  const LOOK = {
    forest: { top: '#5d93bd', hor: '#f0d3a4', ridge: ['#c9b48f', '#8f9478'], sun: '#ffd79a', sunDir: [-.62, .34, .5], sunI: 2.5, hemi: ['#cfe0ee', '#8a744f', 1.25], fog: [70, 430], expo: .92 },
    pass: { top: '#050b1c', hor: '#1d2f4a', ridge: ['#22385a', '#152640'], sun: '#a9c4ff', sunDir: [.5, .55, -.4], sunI: .3, hemi: ['#6f8fc4', '#2a3a58', .27], fog: [30, 290], expo: 1.15, stars: 1 }
  };
  const look = cfg => cfg.snow ? LOOK.pass : LOOK.forest;

  // ---------- textures
  function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function wrapNoise(x, y, p, s) {            // tileable value noise, period p
    const ix = Math.floor(x), iy = Math.floor(y); let fx = x - ix, fy = y - iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const m = v => ((v % p) + p) % p, h = (a, b) => { const q = Math.sin(m(a) * 127.1 + m(b) * 311.7 + s * 74.7) * 43758.5453; return q - Math.floor(q); };
    const a = h(ix, iy), b = h(ix + 1, iy), c = h(ix, iy + 1), d = h(ix + 1, iy + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  function tex(c, rep, ren) {
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
    if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = ren ? Math.min(8, ren.capabilities.getMaxAnisotropy()) : 1; return t;
  }
  function pixels(w, h, fn) {
    const c = canvas(w, h), x = c.getContext('2d'), d = x.createImageData(w, h), o = [0, 0, 0, 255];
    for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i += 4) { o[3] = 255; fn(k / w, j / h, o); d.data[i] = o[0]; d.data[i + 1] = o[1]; d.data[i + 2] = o[2]; d.data[i + 3] = o[3]; }
    x.putImageData(d, 0, 0); return c;
  }
  function roadTex(snow, hw) {
    return pixels(256, 512, (u, v, o) => {
      const e = (u - .5) * 2, g = wrapNoise(u * 64, v * 128, 128, 1), g2 = wrapNoise(u * 24, v * 48, 48, 2), b = wrapNoise(u * 4, v * 8, 8, 3), str = wrapNoise(u * 40, v * 4, 40, 4);
      const rut = Math.exp(-Math.pow((Math.abs(e) - .42) / .15, 2)), mid = Math.exp(-Math.pow(e / .14, 2));
      let l;
      if (snow) {
        l = .8 + .1 * g2 + .07 * g + .1 * b - rut * (.2 + .13 * str) + mid * .05;
        o[0] = 214 * l; o[1] = 226 * l; o[2] = 243 * l;
      } else {
        l = .62 + .28 * g * g + .16 * g2 + .2 * b - rut * (.13 + .1 * str) + mid * .1 + (g > .93 ? .3 : 0);
        o[0] = 176 * l; o[1] = 151 * l; o[2] = 121 * l;
      }
      const edge = 1 - Math.abs(e); o[3] = 255 * smooth(.02, .16, edge + (g2 - .5) * .12 + (b - .5) * .1);
    });
  }
  function groundTex(snow) {
    return pixels(256, 256, (u, v, o) => {
      const a = wrapNoise(u * 6, v * 6, 6, 5), b = wrapNoise(u * 28, v * 28, 28, 6), c = wrapNoise(u * 96, v * 96, 96, 7);
      const l = snow ? 220 + 22 * a + 10 * b + 6 * c - 8 : 120 + 60 * a + 55 * b + 50 * (c - .3);
      o[0] = o[1] = o[2] = l; if (snow) o[2] = Math.min(255, l + 4);
    });
  }
  function treeAtlas(snow) {
    const W = 256, H = 512, c = canvas(W * 4, H), x = c.getContext('2d'), r = R.rng(7); x.lineCap = 'round';
    const line = (x0, y0, x1, y1, w, col) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); };
    // spruce
    line(128, 60, 128, 511, 9, '#3a2c20');
    for (let y = 16; y < 486; y += 2.1) {
      const t = (y - 12) / 474, half = 6 + 108 * Math.pow(t, .86) * (.78 + .3 * Math.abs(Math.sin(y * .115)));
      for (let k = 0; k < 7; k++) {
        const s = r() < .5 ? -1 : 1, len = half * (.35 + .65 * r()), x0 = 128 + s * len * .25 * r(), sh = r(), dr = len * (.22 + .2 * r());
        const g = 30 + sh * 58 + (s < 0 ? 18 : 0);
        line(x0, y, 128 + s * len, y + dr, 1.6 + r() * 2.2, `rgb(${g * .52 | 0},${g * .86 | 0},${g * .42 | 0})`);
        if (snow && r() < .42) line(128 + s * len * .45, y + dr * .4 - 2, 128 + s * len * .97, y + dr - 2, 2.4 + r() * 2.2, `rgba(${215 + r() * 35 | 0},${226 + r() * 25 | 0},244,.95)`);
      }
    }
    // pine
    for (let i = 0; i < 30; i++) line(384 + r() * 8 - 4, 500 - i * 14, 384 + r() * 8 - 4, 482 - i * 14, 11 - i * .16, i > 15 ? '#8a5634' : '#54402f');
    for (let i = 0; i < 26; i++) {
      const cy = 40 + i * 9.4, s = i % 2 ? 1 : -1, len = 22 + Math.min(i, 17) * 4.2 * (.6 + r() * .5), cx = 384 + s * len * .8;
      line(384, cy + 24, cx, cy + 6, 3, '#5a4030');
      for (let k = 0; k < 95; k++) { const a = r() * 6.28, q = Math.sqrt(r()), px = cx + Math.cos(a) * q * 34, py = cy + Math.sin(a) * q * 17, g = 38 + r() * 55 - Math.sin(a) * q * 22; line(px, py, px + r() * 12 - 6, py - 5, 1.8, `rgb(${g * .6 | 0},${g * .88 | 0},${g * .46 | 0})`); if (snow && py < cy - 3 && r() < .7) line(px, py - 3, px + 8, py - 4, 3.4, '#dde7f5'); }
    }
    // birch, turning
    x.lineCap = 'butt'; line(640, 500, 638, 60, 8, '#ddd6c8'); line(637, 511, 637, 230, 11, '#d5cdbd');
    for (let i = 0; i < 40; i++) { const y = 90 + r() * 415; line(633 + r() * 5, y, 640 + r() * 4, y + r() * 3, 2 + r() * 3, '#3d3630'); }
    x.lineCap = 'round';
    for (let i = 0; i < 22; i++) { const y = 80 + r() * 250, s = r() < .5 ? -1 : 1; line(638, y + 30, 638 + s * (30 + r() * 60), y - 16, 2, '#8d8274'); }
    for (let i = 0; i < 2600; i++) { const a = r() * 6.28, q = Math.pow(r(), .6), py = 196 + Math.sin(a) * q * 186, w = 98 * Math.sqrt(Math.max(.08, 1 - Math.pow((py - 215) / 200, 2))), px = 640 + Math.cos(a) * q * w, l = .55 + r() * .5 - Math.sin(a) * q * .16; x.fillStyle = `rgb(${236 * l | 0},${(168 + r() * 32) * l | 0},${46 * l | 0})`; x.beginPath(); x.ellipse(px, py, 3.2, 2.3, r() * 3, 0, 7); x.fill(); }
    // undergrowth
    for (let i = 0; i < 620; i++) { const px = 896 + (r() + r() - 1) * 112, h = 120 + r() * 330 * (1 - Math.abs(px - 896) / 150), g = 60 + r() * 90; const col = snow ? `rgb(${g + 40 | 0},${g + 34 | 0},${g + 30 | 0})` : r() < .3 ? `rgb(${g * 1.3 | 0},${g * .8 | 0},${g * .32 | 0})` : `rgb(${g * .95 | 0},${g | 0},${g * .45 | 0})`; x.strokeStyle = col; x.lineWidth = 2.6; x.beginPath(); x.moveTo(px, 511); x.quadraticCurveTo(px + r() * 14 - 7, 511 - h * .6, px + (px - 896) * .3 + r() * 30 - 15, 511 - h); x.stroke(); }
    return c;
  }
  function banner(text, bg, fg, w, h) {
    const c = canvas(w || 1024, h || 160), x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = fg; x.font = `800 ${c.height * .74}px "Saira Condensed", "Arial Narrow", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, c.width / 2, c.height * .54, c.width * .94);
    return c;
  }

  // ---------- sky, with two ridgelines painted straight into the dome
  function sky(L) {
    const col = h => new THREE.Color(h);
    return new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false,
      uniforms: { top: { value: col(L.top) }, hor: { value: col(L.hor) }, r1: { value: col(L.ridge[0]) }, r2: { value: col(L.ridge[1]) }, sun: { value: col(L.sun) }, sd: { value: new THREE.Vector3(...L.sunDir).normalize() }, st: { value: L.stars || 0 } },
      vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 d;uniform vec3 top,hor,r1,r2,sun,sd;uniform float st;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5);}
      void main(){vec3 n=normalize(d);float y=n.y,a=atan(n.x,n.z);
      vec3 c=mix(hor,top,smoothstep(-.02,.5,y));float s=max(dot(n,sd),0.);
      c+=sun*(pow(s,6.)*.16+pow(s,60.)*.3+smoothstep(.9993,.9997,s)*.9)*(st>.5?.35:1.);
      float cl=sin(a*3.+y*9.)*sin(a*7.-y*21.)*.5+sin(a*13.+y*40.)*.25;c=mix(c,mix(hor,vec3(1.),.35-st*.33),smoothstep(.1,.9,cl)*.35*smoothstep(.03,.2,y)*(1.-smoothstep(.3,.7,y)));
      if(st>.5){vec3 q=floor(n*170.);float k=h(q);c+=vec3(.8,.88,1.)*step(.9968,k)*smoothstep(.06,.4,y)*fract(k*911.)*.9;}
      float m1=.075+.035*sin(a*3.+1.)+.02*sin(a*8.)+.011*sin(a*19.+2.)+.005*sin(a*47.);
      float m2=.03+.02*sin(a*4.+4.)+.013*sin(a*11.+1.)+.006*sin(a*29.);
      c=mix(c,mix(hor,r1,smoothstep(-.03,.09,y)),smoothstep(.0025,-.0025,y-m1));
      c=mix(c,mix(hor,r2,smoothstep(-.03,.06,y)),smoothstep(.0025,-.0025,y-m2));
      gl_FragColor=vec4(c,1.);}`
    }));
  }

  // ---------- geometry buckets merged by map cell
  class Bucket {
    constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
    quad(a, b, c, d, n, uv, col) {
      const k = this.p.length / 3; this.p.push(...a, ...b, ...c, ...d); for (let q = 0; q < 4; q++) { this.n.push(...n); this.c.push(...col); }
      this.u.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]); this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    geo() {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); g.computeBoundingSphere(); return g;
    }
  }

  async function buildWorld(T, ren, hq, tick) {
    const cfg = T.cfg, L = look(cfg), g = new THREE.Group(), cull = [], snow = cfg.snow, hw = T.hw;
    const W = { group: g, L, cull, dispose() { g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) for (const m of [].concat(o.material)) { for (const k of ['map', 'bumpMap']) if (m[k]) m[k].dispose(); m.dispose(); } }); } };
    W.sky = sky(L); W.sky.renderOrder = -10; W.sky.frustumCulled = false; g.add(W.sky);

    // terrain colour, shared by grid and verge
    const A = lin(snow ? '#dfe9f7' : '#4d5a2a'), B = lin(snow ? '#b9cae2' : '#7d6a35'), C = lin(snow ? '#eaf1fb' : '#8b765a'), D2 = lin(snow ? '#7c8798' : '#2f3a20');
    const out = [0, 0, 0];
    function tint(x, z, d, slope) {
      const a = noise(x / 23, z / 23, 61) * .5 + .5, b = noise(x / 6, z / 6, 62) * .5 + .5, near = 1 - smooth(hw + .2, hw + 4.5 + b * 3, d), st = smooth(.42, .8, slope), k = smooth(.3, .8, a * .7 + b * .3), dk = snow ? st : Math.max(st * .6, smooth(12, 40, d) * .55);
      for (let i = 0; i < 3; i++) { const q = i ? i === 1 ? 'g' : 'b' : 'r'; let v = A[q] + (B[q] - A[q]) * k; v += (D2[q] - v) * dk; v += (C[q] - v) * near; out[i] = v; }
      return out;
    }
    await tick('Painting the ground');
    const gt = tex(groundTex(snow), true, ren);
    const gm = new THREE.MeshLambertMaterial({ map: gt, vertexColors: true });
    if (hq) { gm.bumpMap = gt; gm.bumpScale = snow ? .02 : .05; }
    const N1 = TILE + 1, idx = [];
    for (let b = 0; b < TILE; b++) for (let a = 0; a < TILE; a++) { const q = b * N1 + a; idx.push(q, q + N1 + 1, q + 1, q, q + N1, q + N1 + 1); }
    const S = CELL * TILE, H = T.HG, WW = T.W;
    for (let v = 0; v < T.tz; v++) for (let u = 0; u < T.tx; u++) {
      if (!T.act[v * T.tx + u]) continue;
      const P = new Float32Array(N1 * N1 * 3), N = new Float32Array(N1 * N1 * 3), U = new Float32Array(N1 * N1 * 2), K = new Float32Array(N1 * N1 * 3), ox = T.x0 + u * S, oz = T.z0 + v * S;
      for (let b = 0, i = 0; b < N1; b++) for (let a = 0; a < N1; a++, i++) {
        const gx = u * TILE + a, gz = v * TILE + b, q = gz * WW + gx, x = a * CELL, z = b * CELL;
        const has = (p) => H[p] === undefined || (H[p] === 0 && T.Dist[p] > 900) ? H[q] : H[p];
        const dx = (has(gx > 0 ? q - 1 : q) - has(gx < WW - 1 ? q + 1 : q)) / (2 * CELL), dz = (has(gz > 0 ? q - WW : q) - has(gz < T.D - 1 ? q + WW : q)) / (2 * CELL), l = 1 / Math.hypot(dx, 1, dz);
        P[i * 3] = x; P[i * 3 + 1] = H[q]; P[i * 3 + 2] = z; N[i * 3] = dx * l; N[i * 3 + 1] = l; N[i * 3 + 2] = dz * l;
        U[i * 2] = (ox + x) / 5; U[i * 2 + 1] = (oz + z) / 5; const c = tint(ox + x, oz + z, T.Dist[q], Math.hypot(dx, dz)); K[i * 3] = c[0]; K[i * 3 + 1] = c[1]; K[i * 3 + 2] = c[2];
      }
      const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.BufferAttribute(P, 3)); e.setAttribute('normal', new THREE.BufferAttribute(N, 3)); e.setAttribute('uv', new THREE.BufferAttribute(U, 2)); e.setAttribute('color', new THREE.BufferAttribute(K, 3)); e.setIndex(idx); e.computeBoundingSphere();
      const m = new THREE.Mesh(e, gm); m.position.set(ox, 0, oz); m.receiveShadow = true; g.add(m); cull.push([m, ox + S / 2, oz + S / 2, 75]);
    }

    await tick('Grading the road');
    const rt = tex(roadTex(snow, hw), true, ren), rm = new THREE.MeshLambertMaterial({ map: rt, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    if (hq) { rm.bumpMap = rt; rm.bumpScale = snow ? .025 : .06; }
    const off = [hw + R.VERGE2, hw + R.VERGE1, hw, hw * .5, 0, -hw * .5, -hw, -hw - R.VERGE1, -hw - R.VERGE2], M = off.length, CH = 50;
    const rough = cfg.rough; cfg.rough = 0;
    for (let s = 0; s < T.n - 1; s += CH) {
      const e = Math.min(T.n - 1, s + CH), P = [], N = [], U = [], K = [], I = [], RP = [], RN = [], RU = [], RI = [], ry = [];
      for (let i = s; i <= e; i++) {
        const row = off.map((o, j) => { const x = T.X[i] + T.LX[i] * o, z = T.Z[i] + T.LZ[i] * o, a = Math.abs(o); return [x, a > hw + 3 ? T.edge[o > 0 ? 0 : 1][i] - .03 : a > hw + 1 ? T.Y[i] + cfg.verge : T.Y[i] - .05 * (a / hw) * (a / hw), z]; });
        const i2 = Math.min(T.n - 1, i + 1), i1 = Math.max(0, i - 1), gy = (T.Y[i2] - T.Y[i1]) / ((i2 - i1) * DS), fx = Math.sin(T.H[i]), fz = Math.cos(T.H[i]);
        for (let j = 0; j < M; j++) {
          const p = row[j], l = row[Math.max(0, j - 1)], r = row[Math.min(M - 1, j + 1)], sl = (l[1] - r[1]) / (off[Math.max(0, j - 1)] - off[Math.min(M - 1, j + 1)]);
          let nx = -sl * T.LX[i] - gy * fx, nz = -sl * T.LZ[i] - gy * fz; const q = 1 / Math.hypot(nx, 1, nz);
          P.push(...p); N.push(nx * q, q, nz * q); U.push(p[0] / 5, p[2] / 5); K.push(...tint(p[0], p[2], Math.abs(off[j]), Math.abs(sl) * (snow ? .6 : .5)));
        }
        for (const o of [hw + .55, hw * .5, 0, -hw * .5, -hw - .55]) {
          const a = Math.min(Math.abs(o), hw + 1.6), y = a <= hw ? T.Y[i] - .05 * (a / hw) * (a / hw) : T.Y[i] - .05 + (cfg.verge + .05) * (a - hw) / R.VERGE1;
          RP.push(T.X[i] + T.LX[i] * o, y + .012, T.Z[i] + T.LZ[i] * o); RN.push(-gy * fx, 1, -gy * fz); RU.push((o + hw + .55) / (2 * hw + 1.1), i * DS / 9);
        }
        if (i < e) {
          for (let j = 0; j < M - 1; j++) { const q = (i - s) * M + j; I.push(q, q + 1, q + M, q + 1, q + M + 1, q + M); }
          for (let j = 0; j < 4; j++) { const q = (i - s) * 5 + j; RI.push(q, q + 1, q + 5, q + 1, q + 6, q + 5); }
        }
      }
      const mk = (p, n, u, c, ii, mat) => { const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); b.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); if (c) b.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); b.setIndex(ii); b.computeBoundingSphere(); const m = new THREE.Mesh(b, mat); m.receiveShadow = true; g.add(m); const k = (s + e) >> 1; cull.push([m, T.X[k], T.Z[k], 60]); return m; };
      mk(P, N, U, K, I, gm); mk(RP, RN, RU, null, RI, rm).renderOrder = 1;
    }
    cfg.rough = rough;

    await tick('Planting trees');
    const at = tex(treeAtlas(snow), false, ren);
    const tm = new THREE.MeshLambertMaterial({ map: at, alphaTest: .42, side: THREE.DoubleSide, vertexColors: true });
    tm.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(normalize(vNormal)+vec3(0.,.1,.65));vec3 geometryNormal=normal;'); };
    const cells = new Map(), CS = 110, bucket = (x, z, k) => { const key = k + Math.floor(x / CS) + ',' + Math.floor(z / CS); let b = cells.get(key); if (!b) { b = new Bucket(); b.k = k; b.x = (Math.floor(x / CS) + .5) * CS; b.z = (Math.floor(z / CS) + .5) * CS; cells.set(key, b); } return b; };
    const rr = R.rng(5);
    for (const t of T.trees) {
      const b = bucket(t.x, t.z, 't'), w = t.s * (t.k === 0 ? .27 : t.k === 1 ? .29 : .31), planes = t.d < 45 ? 3 : 2, a0 = rr() * 3.14, l = .72 + rr() * .5, cl = [l * (.95 + rr() * .1), l, l * .95], u0 = t.k * .25;
      for (let k = 0; k < planes; k++) { const a = a0 + k * Math.PI / planes, dx = Math.cos(a) * w, dz = Math.sin(a) * w, n = [-Math.sin(a) * .55, .83, Math.cos(a) * .55]; b.quad([t.x - dx, t.y, t.z - dz], [t.x + dx, t.y, t.z + dz], [t.x + dx, t.y + t.s, t.z + dz], [t.x - dx, t.y + t.s, t.z - dz], n, [u0 + .002, 0, u0 + .248, 1], cl); }
    }
    for (let i = 4; i < T.n - 4; i++) for (let q = 0; q < (snow ? 1 : 4); q++) {
      if (rr() < (snow ? .8 : .25)) continue;
      const s = rr() < .5 ? 1 : -1, o = s * (hw + 1.5 + rr() * rr() * 13), x = T.X[i] + T.LX[i] * o, z = T.Z[i] + T.LZ[i] * o, y = R.ground(T, x, z, i) - .06, h = .35 + rr() * .75, a = rr() * 3.14, l = .75 + rr() * .5, b = bucket(x, z, 't');
      for (let k = 0; k < 2; k++) { const an = a + k * 1.57, dx = Math.cos(an) * h * .8, dz = Math.sin(an) * h * .8; b.quad([x - dx, y, z - dz], [x + dx, y, z + dz], [x + dx, y + h, z + dz], [x - dx, y + h, z - dz], [0, 1, 0], [.752, 0, .998, .92], [l, l, l]); }
    }
    // rocks
    const ico = new THREE.IcosahedronGeometry(1, 1).attributes.position, rc = [lin(snow ? '#59637a' : '#6d675c'), lin(snow ? '#e8f0fb' : '#6c7044')];
    for (const o of T.rocks) {
      const b = bucket(o.x, o.z, 'r'), ca = Math.cos(o.a), sa = Math.sin(o.a);
      for (let i = 0; i < ico.count; i += 3) {
        const v = []; for (let k = 0; k < 3; k++) { const x = ico.getX(i + k), y = ico.getY(i + k), z = ico.getZ(i + k), f = 1 + .3 * noise(x * 1.7 + o.x, y * 1.7 + z * 1.3 + o.z, 3); v.push([o.x + (x * ca - z * sa) * f * o.s, o.y + y * f * o.s * .72 + o.s * .1, o.z + (x * sa + z * ca) * f * o.s * .85]); }
        const e1 = v[1].map((q, k) => q - v[0][k]), e2 = v[2].map((q, k) => q - v[0][k]); let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n) || 1; n = n.map(q => q / l);
        const c = n[1] > .55 ? rc[1] : rc[0], k = b.p.length / 3; for (const p of v) { b.p.push(...p); b.n.push(...n); b.u.push(p[0] / 3, p[2] / 3); b.c.push(c.r, c.g, c.b); } b.i.push(k, k + 1, k + 2);
      }
    }
    const rkm = new THREE.MeshLambertMaterial({ vertexColors: true });
    for (const b of cells.values()) { const m = new THREE.Mesh(b.geo(), b.k === 't' ? tm : rkm); m.castShadow = true; m.receiveShadow = b.k === 'r'; g.add(m); cull.push([m, b.x, b.z, 80]); }

    await tick('Setting out the stage');
    // barriers
    if (cfg.barriers) {
      const bm = new THREE.MeshStandardMaterial({ color: lin('#9aa4ad'), roughness: .5, metalness: .6, side: THREE.DoubleSide });
      const P = [], I = [], posts = [];
      for (let s = 0; s < 2; s++) for (let i = 0; i < T.n - 1; i++) if (T.bar[s][i]) {
        if (i % 2 === 0) posts.push([i, s]); if (!T.bar[s][i + 1]) continue;
        const o = (s ? -1 : 1) * T.barOff, k = P.length / 3;
        for (const j of [i, i + 1]) for (const q of [[.5, 0], [.62, .07], [.74, 0], [.86, .07], [.98, 0]]) { const w = o - Math.sign(o) * q[1]; P.push(T.X[j] + T.LX[j] * w, T.Y[j] + q[0], T.Z[j] + T.LZ[j] * w); }
        for (let q = 0; q < 4; q++) I.push(k + q, k + q + 1, k + q + 5, k + q + 1, k + q + 6, k + q + 5);
      }
      const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); b.setIndex(I); b.computeVertexNormals(); g.add(new THREE.Mesh(b, bm));
      const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(.12, 1.1, .12), new THREE.MeshLambertMaterial({ color: lin('#5c4a38') }), posts.length), mt = new THREE.Matrix4();
      posts.forEach(([i, s], k) => { const o = (s ? -1 : 1) * (T.barOff + .1); pm.setMatrixAt(k, mt.makeTranslation(T.X[i] + T.LX[i] * o, T.Y[i] + .42, T.Z[i] + T.LZ[i] * o)); }); pm.frustumCulled = false; g.add(pm);
    }
    // marker posts with reflectors
    {
      const list = []; for (let i = 12; i < T.n - 10; i += 14) for (const s of [1, -1]) if (!T.bar[s > 0 ? 0 : 1][i]) list.push([i, s]);
      const bg = new THREE.BoxGeometry(.09, 1.25, .09), a = new THREE.InstancedMesh(bg, new THREE.MeshLambertMaterial({ color: lin(snow ? '#d8431f' : '#e9e4d8') }), list.length), b = new THREE.InstancedMesh(new THREE.BoxGeometry(.1, .16, .1), new THREE.MeshBasicMaterial({ color: lin(snow ? '#fff3c4' : '#e4311d') }), list.length), m = new THREE.Matrix4();
      list.forEach(([i, s], k) => { const o = s * (hw + 1.15), x = T.X[i] + T.LX[i] * o, z = T.Z[i] + T.LZ[i] * o, y = T.Y[i] + cfg.verge * .7; a.setMatrixAt(k, m.makeTranslation(x, y + .5, z)); b.setMatrixAt(k, m.makeTranslation(x, y + .98, z)); });
      a.frustumCulled = b.frustumCulled = false; g.add(a, b);
    }
    // arrow boards on the slow corners
    {
      const c = canvas(256, 128), x = c.getContext('2d'); x.fillStyle = '#e4311d'; x.fillRect(0, 0, 256, 128); x.strokeStyle = '#fff'; x.lineWidth = 26; x.lineJoin = 'miter';
      for (const q of [50, 130, 210]) { x.beginPath(); x.moveTo(q + 22, 10); x.lineTo(q - 24, 64); x.lineTo(q + 22, 118); x.stroke(); }
      const tl = tex(c, false, ren), geo = new THREE.PlaneGeometry(1.7, .85), geoR = geo.clone(); const uv = geoR.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, 1 - uv.getX(i));
      const m = new THREE.MeshLambertMaterial({ map: tl, side: THREE.DoubleSide, emissive: lin('#ffffff'), emissiveMap: tl, emissiveIntensity: snow ? .35 : .06 });
      for (const q of T.corners) if (q.sev <= 2) for (const f of [.3, .55, .8]) {
        const i = Math.round(q.i0 + (q.i1 - q.i0) * f), o = -q.dir * (hw + 2.4), b = new THREE.Mesh(q.dir > 0 ? geo : geoR, m);
        b.position.set(T.X[i] + T.LX[i] * o, T.Y[i] + 1.35, T.Z[i] + T.LZ[i] * o); const j = Math.max(0, i - 9); b.lookAt(T.X[j], b.position.y, T.Z[j]); g.add(b); cull.push([b, b.position.x, b.position.z, 2]);
      }
    }
    // start and finish arches
    const arch = (s, text, bg) => {
      const i = Math.round(s / DS), q = new THREE.Group(), pm = new THREE.MeshLambertMaterial({ color: lin('#20262a') });
      for (const o of [hw + 1.2, -hw - 1.2]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.45, 5.6, .45), pm); p.position.set(o, 2.2, 0); p.castShadow = true; q.add(p); }
      const t = tex(banner(text, bg, '#ffffff'), false, ren), bm = new THREE.MeshLambertMaterial({ map: t, emissive: lin('#ffffff'), emissiveMap: t, emissiveIntensity: snow ? .7 : .12 });
      const b = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 2.9, 1.15, .3), [pm, pm, pm, pm, bm, bm]); b.position.set(0, 4.6, 0); b.castShadow = true; q.add(b);
      q.position.set(T.X[i], T.Y[i], T.Z[i]); q.rotation.y = T.H[i]; g.add(q);
    };
    arch(T.start + 4, 'DIRT EXOTIC RACING', '#e4311d'); arch(T.finish, 'FLYING FINISH', '#e4311d');
    for (const f of [1 / 3, 2 / 3]) { const i = Math.round((T.start + (T.finish - T.start) * f) / DS); for (const o of [hw + 1.4, -hw - 1.4]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.7, 1, .08), new THREE.MeshBasicMaterial({ color: lin('#f6c915') })); p.position.set(T.X[i] + T.LX[i] * o, T.Y[i] + 1.4, T.Z[i] + T.LZ[i] * o); p.rotation.y = T.H[i]; g.add(p); } }
    // Weather
    if (snow) {
      const n = hq ? 2600 : 1300, P = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) P[i] = Math.random();
      const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(P, 3));
      W.flakes = new THREE.Points(b, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, c: { value: new THREE.Vector3() }, px: { value: 1 } },
        vertexShader: 'uniform float t,px;uniform vec3 c;varying float a;void main(){vec3 b=vec3(44.,24.,44.);vec3 p=position*b+vec3(sin(t*.7+position.y*40.)*.8+t*1.6,-t*(2.2+position.x*1.6),t*.7);p=mod(p-c,b)-b*.5+c;vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(px*52./-v.z,1.,px*9.);a=smoothstep(24.,12.,-v.z)*smoothstep(.6,2.5,-v.z);}',
        fragmentShader: 'varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.86,.92,1.,a*.62*smoothstep(.5,.15,d));}' }));
      W.flakes.frustumCulled = false; W.flakes.renderOrder = 6; g.add(W.flakes);
    }
    W.update = (cam, t, px) => {
      W.sky.position.copy(cam.position); const far = L.fog[1] + 10;
      for (const c of cull) { const dx = c[1] - cam.position.x, dz = c[2] - cam.position.z, r = far + c[3]; c[0].visible = dx * dx + dz * dz < r * r; }
      if (W.flakes) { const u = W.flakes.material.uniforms; u.t.value = t; u.c.value.copy(cam.position); u.px.value = px; }
    };
    return W;
  }

  // ---------- cars
  const SHAPE = {
    pip: {
      paint: ['#f4f1e8', '#1657c4', '#f6c915'], num: '27',
      body: [[-1.88, .7, -.2, .26], [-1.8, .81, -.3, .42], [-1.2, .86, -.32, .45], [0, .86, -.32, .41], [.8, .86, -.32, .38], [1.35, .84, -.32, .28], [1.78, .78, -.29, .15], [1.93, .66, -.24, .0]],
      cab: [[-1.84, .74, .4, 1], [-1.52, .62, .84, 0], [-.3, .64, .93, 0], [.12, .62, .89, 1], [.98, .74, .38, 0]], win: [[-1.5, .5, -1.36, .78, -.86, .82, -.8, .48], [-.72, .47, -.76, .83, .02, .82, .66, .45]], wing: 'roof'
    },
    k4: {
      paint: ['#1b3f3a', '#f2efe6', '#e4311d'], num: '4',
      body: [[-1.96, .72, -.18, .3], [-1.88, .82, -.3, .44], [-1.2, .89, -.33, .46], [0, .87, -.33, .41], [.8, .88, -.33, .38], [1.35, .88, -.33, .29], [1.8, .8, -.31, .17], [1.98, .68, -.27, .02]],
      cab: [[-1.55, .74, .44, 1], [-.95, .62, .82, 0], [-.35, .64, .9, 0], [.1, .62, .86, 1], [.95, .75, .38, 0]], win: [[-1.18, .49, -.92, .74, -.6, .8, -.58, .47], [-.5, .46, -.52, .81, 0, .8, .64, .44]], wing: 'big'
    },
    corvane: {
      paint: ['#d8571c', '#f3e7cf', '#2b1c14'], num: '18',
      body: [[-2.0, .74, -.16, .26], [-1.95, .79, -.24, .34], [-1.2, .82, -.31, .37], [0, .82, -.31, .36], [.75, .82, -.31, .35], [1.4, .81, -.31, .3], [1.88, .78, -.26, .24], [1.97, .74, -.2, .16]],
      cab: [[-1.36, .7, .35, 1], [-.98, .6, .8, 0], [-.35, .61, .86, 0], [.08, .6, .82, 1], [.72, .71, .35, 0]], win: [[-1.02, .4, -.92, .73, -.58, .77, -.56, .39], [-.48, .39, -.5, .78, 0, .76, .46, .38]], wing: 'lip'
    },
    // Lifted supercars. body rows: z, half width, sill, shoulder. cab rows: z, half width, height, glass from here on
    falce: {
      sup: 1, flat: 1, paint: ['#5b2be0', '#17141f', '#c8ff2e'], num: '63', base: .8, lampY: -.03,
      body: [[-2.0, .84, .0, .4], [-1.9, .95, -.16, .5], [-1.3, .99, -.22, .52], [-.6, .93, -.26, .44], [.2, .9, -.26, .4], [.9, .94, -.25, .4], [1.4, .95, -.2, .33], [1.85, .86, -.12, .14], [2.07, .62, -.08, .0]],
      cab: [[-1.72, .7, .5, 0], [-.62, .62, .74, 0], [-.05, .56, .84, 1], [1.12, .74, .37, 0]], win: [[-.52, .46, -.4, .68, .02, .74, .8, .45]], wing: 'blade'
    },
    skarv: {
      sup: 1, paint: ['#e9ecee', '#1c2226', '#ff5a1f'], num: '71', base: .76, lampY: .02,
      body: [[-2.04, .78, .06, .36], [-1.9, .92, -.12, .45], [-1.3, .98, -.22, .5], [-.65, .9, -.26, .43], [.1, .88, -.26, .39], [.8, .93, -.25, .41], [1.35, .96, -.2, .4], [1.8, .86, -.14, .24], [2.05, .62, -.08, .04]],
      cab: [[-1.55, .52, .47, 0], [-.85, .58, .68, 0], [-.3, .58, .81, 0], [.18, .56, .82, 1], [.7, .62, .64, 1], [1.12, .72, .38, 0]], win: [[-.62, .46, -.5, .64, -.1, .75, .3, .74, .74, .56, .92, .44]], wing: 'swan'
    },
    brisa: {
      sup: 1, paint: ['#0f8f8a', '#f4efe2', '#f4efe2'], num: '09', base: .74, lampY: .06,
      body: [[-1.98, .74, .02, .37], [-1.85, .88, -.14, .47], [-1.25, .97, -.22, .52], [-.6, .88, -.26, .4], [.1, .86, -.26, .37], [.75, .92, -.25, .41], [1.3, .95, -.2, .42], [1.75, .85, -.14, .28], [1.99, .62, -.06, .08]],
      cab: [[-1.45, .56, .48, 0], [-.75, .58, .72, 0], [-.2, .59, .83, 0], [.12, .57, .82, 1], [1.02, .72, .37, 0]], win: [[-.75, .47, -.55, .67, -.05, .76, .16, .74, .74, .45]], wing: 'duck'
    },
    marlowe: {
      sup: 1, paint: ['#b3121d', '#15181a', '#e8e2d2'], num: '55', base: .78, lampY: .04,
      body: [[-2.02, .8, .04, .4], [-1.88, .93, -.14, .5], [-1.3, .98, -.22, .53], [-.6, .9, -.26, .45], [.2, .89, -.26, .44], [.8, .93, -.25, .46], [1.4, .96, -.2, .45], [1.85, .9, -.14, .33], [2.06, .74, -.08, .14]],
      cab: [[-1.78, .6, .49, 1], [-.95, .59, .8, 0], [-.45, .6, .87, 0], [-.12, .58, .84, 1], [.62, .72, .43, 0]], win: [[-1.28, .52, -.92, .74, -.5, .8, -.16, .77, .34, .5]], wing: 'duck'
    }
  };
  const UV = (z, y, side) => [(z + 2.1) / 4.2, ((y + .55) / 1.6) * .5 + (side > 0 ? .5 : 0)];

  function livery(spec, S) {
    const W = 1024, H = 1024, c = canvas(W, H), x = c.getContext('2d'), [a, b, d] = S.paint;
    for (const side of [1, -1]) {
      const oy = side > 0 ? 0 : 512, X = z => (z + 2.1) / 4.2 * W, Y = y => oy + 512 - (y + .55) / 1.6 * 512, px = W / 4.2;
      x.save(); x.beginPath(); x.rect(0, oy, W, 512); x.clip();
      x.fillStyle = a; x.fillRect(0, oy, W, 512);
      const poly = (pts, col) => { x.fillStyle = col; x.beginPath(); for (let i = 0; i < pts.length; i += 2) x.lineTo(X(pts[i]), Y(pts[i + 1])); x.closePath(); x.fill(); };
      if (S.sup) {
        poly([-2.1, -.55, -2.1, .0, -.95, -.02, .95, -.12, 2.1, -.06, 2.1, -.55], b);
        if (S.flat) { poly([-2.1, .3, -.2, .12, 1.0, .02, 2.1, -.02, 2.1, .01, 1.0, .06, -.2, .19, -2.1, .4], d); poly([-.98, .36, -.62, .3, -.5, -.02, -1.0, -.02], '#0c0d10'); }
        else if (spec.id === 'skarv') { poly([-2.1, .16, -.9, .1, 2.1, .1, 2.1, .14, -.9, .16, -2.1, .24], d); x.fillStyle = '#0c0f11'; x.beginPath(); x.ellipse(X(-.76), Y(.16), .2 * px, .2 * 320, 0, 0, 7); x.fill(); }
        else if (spec.id === 'brisa') { poly([.92, -.1, .92, .6, 1.14, .6, 1.14, -.1], d); poly([-.95, .3, -.6, .26, -.66, .05, -.95, .0], '#0b1f1f'); }
        else { poly([-2.1, .02, -2.1, .09, 2.1, .02, 2.1, -.04], d); poly([.78, .3, .98, .3, .9, .06, .7, .06], '#0c0d0e'); }
        x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 3; x.beginPath(); x.moveTo(X(.86), Y(.4)); x.lineTo(X(.8), Y(-.18)); x.lineTo(X(-.42), Y(-.18)); x.lineTo(X(-.54), Y(.42)); x.stroke();
      } else {
      poly([-2.1, -.55, -2.1, .02, -.2, -.02, 2.1, -.24, 2.1, -.55], b);
      poly([-2.1, .02, -2.1, .1, -.2, .06, 2.1, -.15, 2.1, -.24, -.2, -.02], d);
      if (spec.id === 'corvane') { poly([1.05, .1, 1.05, .6, .62, .6, .62, .1], b); }
      else poly([-1.75, 1.05, -1.2, .1, -.95, .1, -1.5, 1.05], b);
      x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 2.5; x.strokeRect(X(-.66), Y(.42), 1.3 * px, .62 * px * (512 / 1.6) / px);
      }
      x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(X(-.55), Y(.3), 36, 7);
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(X(.12), Y(.13), .235 * px, .235 * 320, 0, 0, 7); x.fill();
      x.fillStyle = '#15191b'; x.font = '800 108px "Saira Condensed","Arial Narrow",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.save(); x.translate(X(.12), Y(.115)); x.scale(side > 0 ? -.8 : .8, 1.05); x.fillText(S.num, 0, 0); x.restore();
      x.fillStyle = d; x.font = '700 38px "Saira Condensed","Arial Narrow",sans-serif'; x.save(); x.translate(X(S.sup ? -1.42 : -1.5), Y(S.sup ? .42 : .33)); if (S.sup) x.scale(.62, .62); x.scale(side > 0 ? -.8 : .8, 1.05); x.fillText('KOLDA OIL', 0, 0); x.restore();
      for (const w of S.win) { poly(w, '#0b1116'); x.strokeStyle = 'rgba(0,0,0,.7)'; x.lineWidth = 5; x.stroke(); }
      const gr = x.createLinearGradient(0, Y(-.05), 0, Y(-.36)); gr.addColorStop(0, 'rgba(96,74,50,0)'); gr.addColorStop(1, 'rgba(96,74,50,.75)'); x.fillStyle = gr; x.fillRect(0, oy, W, 512);
      x.fillStyle = '#14181a'; x.fillRect(0, Y(-.26), W, 60);
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000';
      for (const z of spec.wb) { x.beginPath(); const ar = S.sup ? spec.rw + .09 : .41; x.ellipse(X(z), Y(S.sup ? -.21 : -.2), ar * px, ar * 320, 0, 0, 7); x.fill(); }
      x.restore();
    }
    return c;
  }

  function carMesh(spec, ren, env, ghost) {
    const S = SHAPE[spec.id], g = new THREE.Group(), body = new THREE.Group(); g.add(body);
    const std = (c, r, m, x) => new THREE.MeshStandardMaterial(Object.assign({ color: lin(c), roughness: r, metalness: m || 0, envMap: env, envMapIntensity: .9 }, x));
    const lt = tex(livery(spec, S), false, ren);
    const paint = std('#ffffff', .32, .08, { map: lt, alphaTest: .5, side: THREE.DoubleSide, envMapIntensity: S.sup ? .75 : 1, flatShading: !!S.flat }), glass = std('#0a0f13', .06, .3, { envMapIntensity: 1.8 }), dark = std('#14181a', .75), rub = std('#17191a', .95), rim = std('#e8e6df', .4, .3);
    const soft = [];
    function loft(rings, isGlass) {
      const P = [], U = [], I = [], Ig = [], n = rings[0].length;
      for (const side of [1, -1]) {
        const base = P.length / 3;
        for (const r of rings) for (const p of r) { P.push(p[0] * side, p[1], p[2]); U.push(...UV(p[2], p[1], side)); }
        for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n - 1; j++) {
          const a = base + i * n + j, q = [a, a + n, a + 1, a + 1, a + n, a + n + 1], t = isGlass && isGlass(i, j) ? Ig : I;
          side > 0 ? t.push(...q) : t.push(q[0], q[2], q[1], q[3], q[5], q[4]);
        }
      }
      const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); b.setIndex(I.concat(Ig)); b.addGroup(0, I.length, 0); b.addGroup(I.length, Ig.length, 1); b.computeVertexNormals();
      const m = new THREE.Mesh(b, [paint, glass]); m.castShadow = !ghost; body.add(m); m.userData.p0 = new Float32Array(P); soft.push(m); return m;
    }
    // subdivide stations so dents have something to bend
    const lerpRows = (rows, k) => { const o = []; for (let i = 0; i < rows.length - 1; i++) for (let q = 0; q < k; q++) o.push(rows[i].map((v, j) => v + (rows[i + 1][j] - v) * q / k)); o.push(rows[rows.length - 1]); return o; };
    loft(lerpRows(S.body, 3).map(([z, w, b, t]) => [[0, b, z], [w * .84, b, z], [w * .96, b + .07, z], [w, b + (t - b) * .45, z], [w * .985, t - .12, z], [w * .92, t - .035, z], [w * .72, t + .005, z], [w * .4, t + .025, z], [0, t + .03, z]]));
    const last = S.body[S.body.length - 1], first = S.body[0];
    for (const [q, d] of [[last, 1], [first, -1]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(q[1] * 1.96, q[3] - q[2], .05), d > 0 ? dark : std(S.paint[0], .4)); m.position.set(0, (q[2] + q[3]) / 2, q[0] - d * .02); body.add(m); }
    loft(S.cab.map(([z, w, h]) => { const lo = .34; const f = clamp((h - .4) / .45, 0, 1), wb = S.base || (spec.id === 'corvane' ? .74 : .79); return [[wb, lo, z], [wb + (w - wb) * .92 * f, lo + (h - lo) * .82, z], [w * .88, h - .012, z], [w * .45, h + .012, z], [0, h + .016, z]]; }), (i, j) => S.cab[i][3] === 1 && j >= 1);
    // inside: blocks the view through the wheel arches
    const core = new THREE.Mesh(new THREE.BoxGeometry(1.12, S.sup ? .38 : .5, S.sup ? 3.2 : 3.6), dark); core.position.set(0, S.sup ? -.03 : -.02, S.sup ? -.14 : 0); body.add(core);
    function superTrim() {
      const col = q => std(S.paint[q], .35, .1), box = (w, h, d) => new THREE.BoxGeometry(w, h, d), top = z => { for (let i = 0; i < S.body.length - 1; i++) { const a = S.body[i], b = S.body[i + 1]; if (z <= b[0]) { const t = clamp((z - a[0]) / (b[0] - a[0]), 0, 1); return [a[1] + (b[1] - a[1]) * t, a[3] + (b[3] - a[3]) * t]; } } return [last[1], last[3]]; };
      const roof = S.cab.reduce((a, q) => q[2] > a[2] ? q : a), metal = std('#aab2b8', .45, .7), spring = std(S.paint[2], .5);
      for (const s of [1, -1]) {
        // lamps: each car gets its own shape
        const lz = spec.id === 'marlowe' ? 1.98 : 1.84, t = top(lz);
        if (spec.id === 'falce') { for (const k of [0, 1]) { const m = part(box(.34, .035, .05), head, s * (.6 - k * .05), S.lampY + .1 - k * .075, 1.99 + k * .03); m.rotation.y = s * .5; m.rotation.z = -s * .22; } }
        else if (spec.id === 'skarv') { const m = part(new THREE.CapsuleGeometry(.055, .26, 4, 10), head, s * .7, t[1] - .02, lz); m.rotation.set(1.15, 0, s * .35); }
        else if (spec.id === 'brisa') for (const k of [0, 1]) part(new THREE.SphereGeometry(.085 - k * .02, 14, 10), head, s * (.68 - k * .19), S.lampY + .16 - k * .03, 1.87 + k * .06);
        else { part(box(.3, .075, .06), head, s * .58, .2, 2.02); part(box(.05, .2, .06), head, s * .75, .14, 1.98); }
        // tail lamps
        if (spec.id === 'falce') { const m = part(box(.42, .04, .05), tail, s * .52, .33, rz - .03); m.rotation.z = s * .16; } else if (spec.id === 'brisa') part(new THREE.CylinderGeometry(.09, .09, .05, 16).rotateX(Math.PI / 2), tail, s * .54, .25, rz - .03); else part(box(.46, .05, .05), tail, s * .42, .28, rz - .03);
        part(box(.1, .06, .05), rev, s * .3, .13, rz - .03);
        // flares, springs and arms at each wheel
        for (const wz of spec.wb) {
          const f = new THREE.Mesh(new THREE.TorusGeometry(spec.rw + .1, .055, 6, 18, Math.PI * 1.06), dark); f.rotation.y = Math.PI / 2; f.scale.z = 2.1; f.rotation.order = 'YXZ'; f.position.set(s * (top(wz)[0] + .0), -.21, wz); f.castShadow = !ghost; body.add(f);
          for (let k = 0; k < 5; k++) { const c = part(new THREE.TorusGeometry(.065, .014, 5, 12).rotateX(Math.PI / 2), spring, s * .62, -.22 + k * .055, wz - .16); c.castShadow = false; }
          const arm = part(box(.5, .045, .08), metal, s * .55, -.27, wz); arm.rotation.z = -s * .08;
        }
        const step = part(box(.12, .06, 1.35), dark, s * .93, -.3, .02); step.castShadow = false;
        part(new THREE.CylinderGeometry(.065, .075, .16, 12).rotateX(Math.PI / 2), metal, s * (spec.id === 'skarv' ? .1 : .24), .08, rz - .05);
        const it = part(box(.1, .2, .34), dark, s * (top(-.78)[0] - .01), .23, -.8); it.rotation.y = -s * .16;   // side intake
      }
      // skid plate, tow hooks
      const sk = part(box(1.05, .03, .5), metal, 0, -.17, 1.88); sk.rotation.x = -.42; for (const s of [1, -1]) part(new THREE.TorusGeometry(.05, .016, 6, 12), std('#e4311d', .5), s * .34, -.02, fz + .04);
      // engine cover slats, or bonnet vents on the front-engined car
      const front = spec.id === 'marlowe'; for (let k = 0; k < 5; k++) { const z = front ? .95 + k * .13 : -1.5 + k * .17; const y = front ? top(z)[1] + .035 : S.cab.reduce((a, q, i) => { const n = S.cab[i + 1]; return n && z >= q[0] && z <= n[0] ? q[2] + (n[2] - q[2]) * (z - q[0]) / (n[0] - q[0]) : a; }, .5) + .025; const m = part(box(front ? .5 : .62, .02, .085), dark, 0, y, z); m.rotation.x = front ? .1 : -.14; m.castShadow = false; }
      // roof rack with scoop; the lamp pod sits on it at night
      const ry = roof[2] + .05; for (const s of [1, -1]) part(box(.035, .035, .8), dark, s * .4, ry + .03, -.2); for (const z of [-.55, .1]) part(box(.86, .03, .035), dark, 0, ry + .03, z);
      if (!front) { const sc = part(box(.3, .12, .42), col(0), 0, ry + .03, -.38); sc.rotation.x = -.08; part(box(.24, .08, .02), dark, 0, ry + .05, -.165); } else { const m = part(new THREE.TorusGeometry(.2, .085, 8, 18).rotateX(Math.PI / 2), rub, 0, ry + .1, -.25); m.castShadow = !ghost; }
      const w = new THREE.Group(), add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = !ghost; w.add(m); return m; };
      if (S.wing === 'blade') { add(box(1.7, .03, .3), dark, 0, 0, 0); for (const s of [1, -1]) { const l = add(box(.04, .32, .2), dark, s * .5, -.15, .06); l.rotation.x = .4; const e = add(box(.03, .16, .34), col(2), s * .85, .02, 0); e.rotation.z = s * .2; } w.position.set(0, .82, -1.78); }
      else if (S.wing === 'swan') { add(box(1.6, .03, .26), dark, 0, 0, 0); add(box(1.6, .032, .05), col(2), 0, 0, -.13); for (const s of [1, -1]) { add(box(.03, .07, .26), dark, s * .38, .03, .02); const l = add(box(.03, .4, .06), dark, s * .38, -.17, .16); l.rotation.x = -.18; } w.position.set(0, .87, -1.82); }
      else { const l = add(box(1.4, .04, .24), col(0), 0, 0, 0); l.rotation.x = .3; add(box(1.4, .03, .03), dark, 0, .035, -.11); w.position.set(0, S.body[1][3] + .06, -1.84); }
      body.add(w); bits.push(w); w.userData.at = 55;
    }
    const bits = [], part = (geo, mat, x, y, z, keep) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = !ghost; body.add(m); if (keep) bits.push(m); return m; };
    const head = new THREE.MeshBasicMaterial({ color: lin('#fff2cf') }), tail = new THREE.MeshBasicMaterial({ color: lin('#5a0a06') }), rev = new THREE.MeshBasicMaterial({ color: lin('#777777') });
    const fz = last[0], rz = first[0], round = spec.id === 'corvane';
    for (const s of [1, -1]) {
      const lg = round ? new THREE.CylinderGeometry(.115, .115, .06, 18).rotateX(Math.PI / 2) : new THREE.BoxGeometry(.32, .13, .08);
      if (!S.sup) part(lg, head, s * (last[1] - .16), last[3] - (round ? .13 : .03), fz + (round ? .02 : -.02));
      if (!S.sup) part(new THREE.BoxGeometry(.24, .15, .05), tail, s * (first[1] - .13), first[3] - .1, rz - .02); part(new THREE.BoxGeometry(.1, .09, .05), rev, s * (first[1] - .33), first[3] - .1, rz - .02);
      const mir = part(new THREE.BoxGeometry(.2, .12, .1), std(S.paint[0], .4), s * (S.sup ? .9 : .93), S.sup ? .5 : .47, S.sup ? .72 : .62, true); mir.userData.at = 18 + (s > 0 ? 9 : 0);
      if (!S.sup) part(new THREE.BoxGeometry(.24, .28, .02), std('#e4311d', .8), s * spec.track, -.38, spec.wb[1] - .42); if (!S.sup) part(new THREE.BoxGeometry(.2, .24, .02), std('#e4311d', .8), s * spec.track, -.36, spec.wb[0] - .42);
    }
    const fb = part(S.sup ? new THREE.CapsuleGeometry(.04, last[1] * 1.7, 4, 10).rotateZ(Math.PI / 2) : new THREE.BoxGeometry(last[1] * 2.1, .16, .14), dark, 0, last[2] + (S.sup ? 0 : .05), fz + (S.sup ? .07 : .01), true); fb.userData.at = 45;
    const rb = part(new THREE.BoxGeometry(first[1] * (S.sup ? 1.8 : 2.1), S.sup ? .1 : .15, .12), dark, 0, first[2] + (S.sup ? -.02 : .04), rz - .01, true); rb.userData.at = 62;
    if (!S.sup) part(new THREE.CylinderGeometry(.05, .05, .2, 10).rotateX(Math.PI / 2), dark, -.42, -.28, rz - .06);
    if (S.sup) superTrim(); else if (S.wing === 'big') { const w = new THREE.Group(); w.add(new THREE.Mesh(new THREE.BoxGeometry(1.5, .035, .3), std(S.paint[2], .4))); for (const s of [1, -1]) { const e = new THREE.Mesh(new THREE.BoxGeometry(.03, .2, .32), std(S.paint[2], .4)); e.position.set(s * .74, -.02, 0); w.add(e); const l = new THREE.Mesh(new THREE.BoxGeometry(.05, .34, .12), dark); l.position.set(s * .45, -.18, 0); w.add(l); } w.position.set(0, .82, -1.74); w.rotation.x = .12; body.add(w); bits.push(w); w.userData.at = 55; }
    else if (S.wing === 'roof') { const w = part(new THREE.BoxGeometry(1.2, .04, .28), std(S.paint[2], .4), 0, .9, -1.6, true); w.userData.at = 58; }
    else { const w = part(new THREE.BoxGeometry(1.45, .1, .05), std(S.paint[2], .5), 0, .42, -1.93, true); w.userData.at = 70; }
    if (!S.sup && spec.id !== 'corvane') part(new THREE.BoxGeometry(.42, .1, .34), std(S.paint[0], .4), 0, .95, -.2);
    // lamp pod for the night stage
    const pod = new THREE.Group(); for (const q of [-.42, -.14, .14, .42]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.11, .1, .1, 16).rotateX(Math.PI / 2), dark), f = new THREE.Mesh(new THREE.CircleGeometry(.095, 16), head); f.position.z = .052; l.add(f); l.position.set(q, 0, 0); pod.add(l); }
    S.sup ? pod.position.set(0, S.cab.reduce((a, q) => Math.max(a, q[2]), 0) + .12, .1) : pod.position.set(0, last[3] + .13, fz - .06); body.add(pod);
    // wheels
    const RW = spec.rw, big = RW > .36, TW = big ? .33 : .21;
    const wheels = [], tg = big ? new THREE.LatheGeometry([[.2, -.15], [RW * .8, -.165], [RW * .93, -.14], [RW * .97, -.07], [RW * .97, .07], [RW * .93, .14], [RW * .8, .165], [.2, .15]].map(q => new THREE.Vector2(q[0], q[1])), 28).rotateZ(Math.PI / 2) : new THREE.CylinderGeometry(RW, RW, .21, 26).rotateZ(Math.PI / 2), rg = new THREE.CylinderGeometry(big ? .235 : .2, big ? .235 : .2, TW + .005, 20).rotateZ(Math.PI / 2), sg = new THREE.BoxGeometry(TW + .012, big ? .45 : .37, .05);
    const lug = new THREE.BoxGeometry(.13, .045, .07), LN = 18;
    for (let i = 0; i < 4; i++) { const w = new THREE.Group(), sp = new THREE.Group(); sp.add(new THREE.Mesh(tg, rub), new THREE.Mesh(rg, dark)); for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(sg, rim); b.rotation.x = k * Math.PI / 3; sp.add(b); }
      if (big) { // tread blocks, two staggered rows
        const im = new THREE.InstancedMesh(lug, rub, LN * 2), o = new THREE.Object3D(); for (let k = 0; k < LN * 2; k++) { const a = (k + (k % 2) * .0) * Math.PI / LN, e = k % 2 ? 1 : -1; o.position.set(e * .085, Math.cos(a) * RW * .975, Math.sin(a) * RW * .975); o.rotation.set(a, e * .35, 0, 'XYZ'); o.updateMatrix(); im.setMatrixAt(k, o.matrix); } sp.add(im);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, TW + .03, 10).rotateZ(Math.PI / 2), std(S.paint[2], .4)); sp.add(cap);
      }
      w.add(sp); w.children[0].children.forEach(m => m.castShadow = !ghost); w.userData.sp = sp; g.add(w); wheels.push(w); }
    if (ghost) g.traverse(o => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ color: lin('#9fdcff'), transparent: true, opacity: .16, depthWrite: false }); });

    return {
      group: g, body, wheels, pod, head, tail, rev, bits,
      dent(h) {
        const k = Math.min(.3, .02 + h.dv * .021), rad = .75 + h.dv * .03;
        for (const m of soft) {
          const p = m.geometry.attributes.position, o = m.userData.p0;
          for (let i = 0; i < p.count; i++) {
            const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = Math.hypot(x - h.x, (y - h.y) * .8, z - h.z); if (d > rad) continue;
            const f = (1 - d / rad), n = .55 + .9 * Math.abs(Math.sin(x * 13 + y * 17 + z * 11)), a = k * f * n, l = Math.hypot(h.x, h.z) || 1;
            let nx = x - h.x / l * a, ny = y - a * (h.y > .3 ? .8 : -.12), nz = z - h.z / l * a;
            const ox = o[i * 3], oy = o[i * 3 + 1], oz = o[i * 3 + 2], q = Math.hypot(nx - ox, ny - oy, nz - oz); if (q > .4) { nx = ox + (nx - ox) * .4 / q; ny = oy + (ny - oy) * .4 / q; nz = oz + (nz - oz) * .4 / q; }
            p.setXYZ(i, nx, ny, nz);
          }
          p.needsUpdate = true; m.geometry.computeVertexNormals();
        }
      },
      dispose() { g.traverse(o => { if (o.isMesh) { o.geometry.dispose(); (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose()); } }); lt.dispose(); }
    };
  }

  // ---------- dust, snow and stones
  function particles(scene, n) {
    const P = new Float32Array(n * 3), A = new Float32Array(n * 2), C = new Float32Array(n * 3), D = []; let k = 0;
    for (let i = 0; i < n; i++) D.push({ l: 0 });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('a', new THREE.BufferAttribute(A, 2)); g.setAttribute('c', new THREE.BufferAttribute(C, 3));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { px: { value: 600 } },
      vertexShader: 'attribute vec2 a;attribute vec3 c;varying vec4 v;uniform float px;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(px*a.x/max(.4,-p.z),px*.7);v=vec4(c,a.y*smoothstep(.6,3.,-p.z));}',
      fragmentShader: 'varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(v.rgb,v.a*smoothstep(1.,.1,d));}' }));
    m.frustumCulled = false; m.renderOrder = 5; scene.add(m);
    return {
      mesh: m,
      add(x, y, z, vx, vy, vz, size, grow, alpha, life, col, grav) { const o = D[k]; o.l = o.L = life; o.v = [vx, vy, vz]; o.s = size; o.g = grow; o.al = alpha; o.gr = grav || 0; P.set([x, y, z], k * 3); C.set(col, k * 3); k = (k + 1) % n; },
      step(dt) { for (let i = 0; i < n; i++) { const o = D[i]; if (o.l <= 0) { A[i * 2 + 1] = 0; A[i * 2] = 0; continue; } o.l -= dt; const f = Math.max(0, o.l / o.L), dr = o.gr ? 1 : 1 - dt * 1.9; o.v[1] -= o.gr * dt; for (let q = 0; q < 3; q++) { o.v[q] *= dr; P[i * 3 + q] += o.v[q] * dt; } o.s += o.g * dt; A[i * 2] = o.s; A[i * 2 + 1] = o.al * Math.min(1, f * 1.6) * Math.min(1, (o.L - o.l) * 12); } g.attributes.position.needsUpdate = g.attributes.a.needsUpdate = g.attributes.c.needsUpdate = true; },
      clear() { D.forEach(o => o.l = 0); }
    };
  }
  function tracks(scene, n) {
    const P = new Float32Array(n * 12), C = new Float32Array(n * 16), I = []; for (let i = 0; i < n; i++) I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 4)); g.setIndex(I);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, side: THREE.DoubleSide })); m.frustumCulled = false; m.renderOrder = 2; scene.add(m);
    let k = 0;
    return { mesh: m, add(a, b, col, al) { P.set([...a.l, ...a.r, ...b.l, ...b.r], k * 12); for (let q = 0; q < 4; q++) C.set([...col, q < 2 ? a.al : al], k * 16 + q * 4); k = (k + 1) % n; g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; }, clear() { C.fill(0); g.attributes.color.needsUpdate = true; } };
  }

  G.Rally = Object.assign(G.Rally, { look, buildWorld, carMesh, particles, tracks, lin });
})(window);
