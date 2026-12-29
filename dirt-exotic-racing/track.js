// Dirt Exotic Racing: road and terrain generation. Plain script, also runs in Node for tests.
// World: y up, heading h faces (sin h, cos h) in x,z. Positive curvature and lateral offset = LEFT.
(function (G) {
  'use strict';
  const DS = 2;            // metres between road samples
  const CELL = 5;          // terrain grid spacing
  const TILE = 20;         // cells per terrain tile
  const VERGE1 = 1.6, VERGE2 = 3.5;

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash(ix, iz, s) {
    let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(s, 1274126177) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  function noise(x, z, s) {
    const ix = Math.floor(x), iz = Math.floor(z);
    let fx = x - ix, fz = z - iz;
    fx = fx * fx * (3 - 2 * fx); fz = fz * fz * (3 - 2 * fz);
    const a = hash(ix, iz, s), b = hash(ix + 1, iz, s), c = hash(ix, iz + 1, s), d = hash(ix + 1, iz + 1, s);
    return (a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz) * 2 - 1;
  }
  const fbm = (x, z, s) => noise(x, z, s) * .6 + noise(x * 2.1, z * 2.1, s + 1) * .28 + noise(x * 4.3, z * 4.3, s + 2) * .12;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

  // Corner severity, slowest to fastest. 0 is a hairpin.
  const RADII = [13.5, 20, 29, 42, 62, 95, 150];

  function layout(cfg, seed) {
    const R = rng(seed);
    const X = [0], Z = [0], K = [0], HD = [0];
    let x = 0, z = 0, h = 0;
    const corners = [], straights = [];
    const N = Math.round(cfg.length / DS);

    function emit(ks) {
      let nx = x, nz = z, nh = h; const seg = [];
      for (const k of ks) {
        const mid = nh + k * DS / 2;
        nx += Math.sin(mid) * DS; nz += Math.cos(mid) * DS; nh += k * DS;
        seg.push([nx, nz, k, nh]);
      }
      const lim = X.length - 42;
      for (let j = 0; j < seg.length; j += 3)
        for (let i = 0; i < lim; i += 3) {
          const dx = X[i] - seg[j][0], dz = Z[i] - seg[j][1];
          if (dx * dx + dz * dz < 26 * 26) return false;
        }
      for (const p of seg) { X.push(p[0]); Z.push(p[1]); K.push(p[2]); HD.push(p[3]); }
      x = nx; z = nz; h = nh;
      return true;
    }
    const straight = L => {
      const s0 = X.length;
      if (!emit(new Array(Math.max(1, Math.round(L / DS))).fill(0))) return false;
      straights.push([s0, X.length - 1]); return true;
    };
    function corner(sev, ang, dir) {
      const r = RADII[sev] * (.94 + R() * .14), k = dir / r;
      const ramp = Math.max(3, Math.round(Math.min(22, r * .45) / DS));
      const hold = Math.max(1, Math.round((ang * r) / DS) - ramp);
      const tight = sev >= 2 && ang > 1 && R() < .22;
      const ks = [];
      for (let i = 1; i <= ramp; i++) ks.push(k * i / (ramp + 1));
      for (let i = 0; i < hold; i++) ks.push(k * (tight ? 1 + .4 * smooth(.35, .8, i / hold) : 1));
      for (let i = ramp; i >= 1; i--) ks.push(k * (tight ? 1.4 : 1) * i / (ramp + 1));
      const s0 = X.length;
      if (!emit(ks)) return false;
      corners.push({ i0: s0, i1: X.length - 1, dir, sev, tight, long: ang * r > 62 && ang > .9, ang });
      return true;
    }

    straight(70);
    let guard = 0, lastSev = 9;
    while (X.length < N - 45) {
      if (++guard > 900) return null;
      const f = X.length / N;
      const sw = cfg.switchbacks && cfg.switchbacks.some(q => f > q[0] && f < q[1]);
      let ok = false;
      for (let tries = 0; tries < 24 && !ok; tries++) {
        if (sw) {
          const dir = h > 0 ? -1 : 1;
          const goal = dir * (1.15 + R() * .3);
          const ang = Math.abs(goal - h);
          ok = ang > 1.7 ? corner(R() < .7 ? 0 : 1, ang, dir) : corner(3, Math.max(.4, ang), dir);
          if (ok) { straight(26 + R() * 60); if (R() < .6) corner(4 + Math.floor(R() * 2), .3 + R() * .3, R() < .5 ? 1 : -1) && straight(16 + R() * 50); }
        } else {
          const q = R();
          let sev = q < .05 ? 0 : q < .15 ? 1 : q < .32 ? 2 : q < .55 ? 3 : q < .76 ? 4 : q < .92 ? 5 : 6;
          if (sev < 2 && lastSev < 2) sev = 3;
          const dir = R() < .5 + clamp(h / 2.6, -.45, .45) ? -1 : 1;
          const ang = sev === 0 ? 2.1 + R() * .5 : sev < 3 ? .9 + R() * 1.0 : .4 + R() * .95;
          if (Math.abs(h + dir * ang) > 1.55) continue;
          ok = corner(sev, ang, dir);
          if (ok) { lastSev = sev; const g = R(); if (g > .28) straight(g < .72 ? 14 + R() * 45 : 70 + R() * 90); }
        }
      }
      if (!ok) return null;
    }
    if (!straight(90)) return null;

    // Elevation
    const n = X.length, g = new Float32Array(n), Y = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const f = i / n;
      let gr = noise(i / 48, 7, seed) * cfg.roll + noise(i / 19, 9, seed) * cfg.roll * .45;
      if (cfg.climb) gr += cfg.climb * (1 - 2 * smooth(.5, .64, f));
      if (Math.abs(K[i]) > .05) gr *= .55;
      g[i] = gr * smooth(0, 40, i) * smooth(0, 45, n - 1 - i);
    }
    let y = 0;
    for (let i = 0; i < n; i++) {
      let a = 0, c = 0;
      for (let j = -8; j <= 8; j++) if (g[i + j] !== undefined) { a += g[i + j]; c++; }
      y += a / c * DS; Y[i] = y;
    }
    const jumps = [];
    const longs = straights.filter(s => (s[1] - s[0]) * DS > 66 && s[0] > 60 && s[1] < n - 60);
    for (const s of longs) {
      if (jumps.length >= cfg.jumps) break;
      const c = Math.round(s[0] + (s[1] - s[0]) * .42), big = R() < .5, A = big ? 1.15 : .75, w = big ? 10 : 9;
      for (let i = Math.max(0, c - 25); i < Math.min(n, c + 26); i++) { const q = (i - c) * DS / w; Y[i] += A * Math.exp(-q * q); }
      jumps.push({ i: c, big });
    }
    return { X, Z, K, H: HD, Y: Array.from(Y), n, corners, jumps };
  }

  function buildTrack(cfg) {
    let L = null, seed = cfg.seed;
    for (let a = 0; a < 200 && !L; a++) { seed = cfg.seed + a * 7919; L = layout(cfg, seed); }
    if (!L) throw new Error('Could not lay out a road');
    const T = Object.assign(L, { cfg, seed, DS, CELL, TILE, hw: cfg.hw, length: (L.n - 1) * DS });
    T.finish = (T.n - 22) * DS;      // leave a run-off past the flying finish
    T.start = 16;

    terrain(T); scenery(T); notes(T); T.par = parTime(T);
    return T;
  }

  // Road length and par time without building any scenery. The leaderboard server uses this to check times.
  function parOnly(cfg) {
    let L = null; for (let a = 0; a < 200 && !L; a++) L = layout(cfg, cfg.seed + a * 7919);
    if (!L) return null;
    L.cfg = cfg; L.start = 16; L.finish = (L.n - 22) * DS; return parTime(L);
  }

  function terrain(T) {
    const { X, Z, Y, n, cfg, hw, seed } = T;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let i = 0; i < n; i++) { x0 = Math.min(x0, X[i]); x1 = Math.max(x1, X[i]); z0 = Math.min(z0, Z[i]); z1 = Math.max(z1, Z[i]); }
    const pad = 270, S = CELL * TILE;
    x0 = Math.floor((x0 - pad) / S) * S; z0 = Math.floor((z0 - pad) / S) * S;
    const tx = Math.ceil((x1 + pad - x0) / S), tz = Math.ceil((z1 + pad - z0) / S);
    const W = tx * TILE + 1, D = tz * TILE + 1;
    const H = new Float32Array(W * D), Dist = new Float32Array(W * D).fill(999), Near = new Float32Array(W * D), Idx = new Int32Array(W * D).fill(-1);
    const act = new Uint8Array(tx * tz);
    for (let i = 0; i < n; i += 10) {
      const a = Math.floor((X[i] - 235 - x0) / S), b = Math.floor((X[i] + 235 - x0) / S), c = Math.floor((Z[i] - 235 - z0) / S), d = Math.floor((Z[i] + 235 - z0) / S);
      for (let u = Math.max(0, a); u <= Math.min(tx - 1, b); u++) for (let v = Math.max(0, c); v <= Math.min(tz - 1, d); v++) act[v * tx + u] = 1;
    }
    const RR = 12;
    for (let i = 0; i < n; i++) {
      const cx = Math.round((X[i] - x0) / CELL), cz = Math.round((Z[i] - z0) / CELL);
      for (let v = Math.max(0, cz - RR); v <= Math.min(D - 1, cz + RR); v++) for (let u = Math.max(0, cx - RR); u <= Math.min(W - 1, cx + RR); u++) {
        const dx = x0 + u * CELL - X[i], dz = z0 + v * CELL - Z[i], d = Math.sqrt(dx * dx + dz * dz), q = v * W + u;
        if (d < Dist[q]) { Dist[q] = d; Near[q] = Y[i]; Idx[q] = i; }
      }
    }
    const coarse = []; for (let i = 0; i < n; i += 8) coarse.push(i);
    const used = new Uint8Array(W * D);
    for (let v = 0; v < tz; v++) for (let u = 0; u < tx; u++) if (act[v * tx + u])
      for (let b = 0; b <= TILE; b++) for (let a = 0; a <= TILE; a++) used[(v * TILE + b) * W + u * TILE + a] = 1;
    for (let v = 0; v < D; v++) for (let u = 0; u < W; u++) {
      const q = v * W + u; if (!used[q]) continue;
      const x = x0 + u * CELL, z = z0 + v * CELL;
      let sw = 0, sh = 0, md = 1e12;
      for (let k = 0; k < coarse.length; k++) {
        const i = coarse[k], dx = X[i] - x, dz = Z[i] - z, d2 = dx * dx + dz * dz + 30, w = 1 / (d2 * d2);
        sw += w; sh += w * Y[i]; if (d2 < md) md = d2;
      }
      const d = Dist[q] < 900 ? Dist[q] : Math.sqrt(md);
      Dist[q] = Math.min(Dist[q], d);
      const wide = sh / sw + fbm(x / cfg.hill[1], z / cfg.hill[1], seed + 40) * cfg.hill[0] * smooth(9, 95, d)
        + noise(x / 17, z / 17, seed + 44) * 1.3 * smooth(8, 26, d) + (cfg.valley || 0) * smooth(60, 240, d);
      const near = Dist[q] < 60 ? Near[q] : wide;
      let y = near + (wide - near) * smooth(hw + 4, hw + 20, d);
      if (d < hw + VERGE2) y -= .45;
      H[q] = y;
    }
    Object.assign(T, { x0, z0, W, D, tx, tz, act, HG: H, Dist });

    // Road frame helpers
    T.LX = new Float32Array(n); T.LZ = new Float32Array(n);
    for (let i = 0; i < n; i++) { T.LX[i] = Math.cos(T.H[i]); T.LZ[i] = -Math.sin(T.H[i]); }
    // Verge heights beyond the road edge, where the ribbon meets the terrain
    T.edge = [new Float32Array(n), new Float32Array(n)];
    for (let i = 0; i < n; i++) for (let s = 0; s < 2; s++) {
      const o = (s ? -1 : 1) * (hw + VERGE2);
      T.edge[s][i] = grid(T, X[i] + T.LX[i] * o, Z[i] + T.LZ[i] * o);
    }
  }

  function grid(T, x, z) {
    let u = (x - T.x0) / CELL, v = (z - T.z0) / CELL;
    u = clamp(u, 0, T.W - 1.001); v = clamp(v, 0, T.D - 1.001);
    const iu = u | 0, iv = v | 0, fu = u - iu, fv = v - iv, q = iv * T.W + iu, H = T.HG;
    // same diagonal as the mesh: (0,0)-(1,1)
    return fu > fv
      ? H[q] + (H[q + 1] - H[q]) * fu + (H[q + T.W + 1] - H[q + 1]) * fv
      : H[q] + (H[q + T.W + 1] - H[q + T.W]) * fu + (H[q + T.W] - H[q]) * fv;
  }

  // Nearest point on the road around sample `hint`. out: i, t, d (signed lateral), s
  function locate(T, x, z, hint, out, span) {
    span = span || 9;
    let bi = hint, bd = 1e12;
    for (let i = Math.max(0, hint - span), e = Math.min(T.n - 1, hint + span); i <= e; i++) {
      const dx = x - T.X[i], dz = z - T.Z[i], d = dx * dx + dz * dz;
      if (d < bd) { bd = d; bi = i; }
    }
    const h = T.H[bi], dx = x - T.X[bi], dz = z - T.Z[bi];
    let al = (dx * Math.sin(h) + dz * Math.cos(h)) / DS;
    let i = bi, t = al;
    if (al < 0) { i = bi - 1; t = 1 + al; }
    if (i < 0) { i = 0; t = 0; } if (i > T.n - 2) { i = T.n - 2; t = 1; }
    t = clamp(t, 0, 1);
    const cx = T.X[i] + (T.X[i + 1] - T.X[i]) * t, cz = T.Z[i] + (T.Z[i + 1] - T.Z[i]) * t;
    const lx = T.LX[i] + (T.LX[i + 1] - T.LX[i]) * t, lz = T.LZ[i] + (T.LZ[i + 1] - T.LZ[i]) * t;
    out.i = i; out.t = t; out.d = (x - cx) * lx + (z - cz) * lz; out.s = (i + t) * DS;
    out.far = Math.hypot(x - cx, z - cz);
    return out;
  }

  const tmp = {};
  // Ground height. Matches the drawn road ribbon near the road and the terrain grid elsewhere.
  function ground(T, x, z, hint) {
    const L = locate(T, x, z, hint, tmp), a = Math.abs(L.d), hw = T.hw;
    if (L.far > hw + VERGE2 || L.far > a + 1.5) return grid(T, x, z);
    const y = T.Y[L.i] + (T.Y[L.i + 1] - T.Y[L.i]) * L.t;
    if (a <= hw) return y - .05 * (a / hw) * (a / hw) + (T.cfg.rough || 0) * (noise(x * .9, z * .9, 5) + .6 * noise(x * .27, z * .27, 6));
    const v1 = y + T.cfg.verge;
    if (a <= hw + VERGE1) return y - .05 + (v1 - y + .05) * (a - hw) / VERGE1;
    const E = T.edge[L.d > 0 ? 0 : 1], e = E[L.i] + (E[L.i + 1] - E[L.i]) * L.t;
    return v1 + (e - v1) * (a - hw - VERGE1) / (VERGE2 - VERGE1);
  }

  function scenery(T) {
    const { cfg, hw, seed } = T, R = rng(seed + 99);
    const trees = [], rocks = [];
    const S = CELL * TILE;
    for (let v = 0; v < T.tz; v++) for (let u = 0; u < T.tx; u++) {
      if (!T.act[v * T.tx + u]) continue;
      for (let k = 0; k < cfg.trees; k++) {
        const x = T.x0 + (u + R()) * S, z = T.z0 + (v + R()) * S;
        const q = Math.round((z - T.z0) / CELL) * T.W + Math.round((x - T.x0) / CELL), d = T.Dist[q];
        if (d < hw + 5.6) continue;
        const dens = noise(x / 55, z / 55, seed + 70) * .5 + .5;
        if (R() > smooth(cfg.open, cfg.open + .3, dens) + (d < 26 ? .25 : 0)) continue;
        if (d > 70 && R() < .45) continue;
        const kind = R() < cfg.birch ? 2 : R() < .3 ? 1 : 0;
        trees.push({ x, z, y: grid(T, x, z) - .15, s: (kind === 2 ? 7 : 9) + R() * 7, k: kind, d, r: .32 });
      }
      for (let k = 0; k < cfg.rocks; k++) {
        const x = T.x0 + (u + R()) * S, z = T.z0 + (v + R()) * S;
        const d = T.Dist[Math.round((z - T.z0) / CELL) * T.W + Math.round((x - T.x0) / CELL)];
        if (d < hw + 5.8) continue;
        const s = .5 + R() * R() * 2.2;
        rocks.push({ x, z, y: grid(T, x, z), s, d, r: s * .8, a: R() * 6 });
      }
    }
    T.trees = trees; T.rocks = rocks;
    // Collision hash for things a car can reach
    const hashMap = new Map();
    for (const o of trees.concat(rocks)) if (o.d < 60) {
      const k = Math.floor(o.x / 8) + ',' + Math.floor(o.z / 8);
      hashMap.has(k) ? hashMap.get(k).push(o) : hashMap.set(k, [o]);
    }
    T.solid = hashMap;
    // Crash barriers on the outside of slow corners
    T.bar = [new Uint8Array(T.n), new Uint8Array(T.n)];
    T.barOff = hw + 1.0;
    if (cfg.barriers) for (const c of T.corners) if (c.sev <= 3) {
      const side = c.dir > 0 ? 1 : 0;
      for (let i = Math.max(0, c.i0 - 4); i <= Math.min(T.n - 1, c.i1 + 4); i++) T.bar[side][i] = 1;
    }
  }

  const WORD = ['hairpin', 'one', 'two', 'three', 'four', 'five', 'six'];
  function notes(T) {
    const N = [];
    for (const c of T.corners) N.push({ s: c.i0 * DS, e: c.i1 * DS, dir: c.dir, sev: c.sev, long: c.long, tight: c.tight });
    for (const j of T.jumps) N.push({ s: j.i * DS - 8, e: j.i * DS + 8, jump: j.big ? 2 : 1 });
    N.sort((a, b) => a.s - b.s);
    for (let i = 0; i < N.length; i++) {
      const a = N[i], b = N[i + 1];
      a.gap = b ? b.s - a.e : T.finish - a.e;
      const what = a.jump ? (a.jump > 1 ? 'jump' : 'crest')
        : (a.sev === 0 ? 'hairpin ' + (a.dir > 0 ? 'left' : 'right') : (a.dir > 0 ? 'left ' : 'right ') + WORD[a.sev]) + (a.long ? ' long' : '') + (a.tight ? ' tightens' : '');
      a.text = what;
      a.link = !b ? 'finish' : a.gap < 22 ? 'into' : a.gap < 46 ? 'and' : String(Math.round(a.gap / 10) * 10);
    }
    T.notes = N;
  }

  // Speed profile for a point mass; used for medal times and the test driver
  function speedProfile(T, mu, acc, vmax) {
    const n = T.n, V = new Float32Array(n).fill(vmax);
    for (let i = 0; i < n; i++) { const k = Math.max(Math.abs(T.K[i]), 1e-4); V[i] = Math.min(vmax, Math.sqrt(mu * 9.81 / k)); }
    for (let i = n - 2; i >= 0; i--) V[i] = Math.min(V[i], Math.sqrt(V[i + 1] * V[i + 1] + 2 * mu * .72 * 9.81 * DS));
    let v = 3;
    for (let i = Math.round(T.start / DS); i < n; i++) { v = Math.min(V[i], Math.sqrt(v * v + 2 * acc * Math.max(.12, 1 - v / 62) * DS)); V[i] = v; }
    return V;
  }
  function parTime(T) {
    const V = speedProfile(T, T.cfg.mu * .82, T.cfg.mu * 7, 46);
    let t = 0; for (let i = Math.round(T.start / DS); i < T.finish / DS; i++) t += DS / Math.max(3, V[i]);
    return t;
  }

  G.Rally = Object.assign(G.Rally || {}, { rng, noise, fbm, clamp, smooth, buildTrack, parOnly, locate, ground, grid, speedProfile, DS, CELL, TILE, VERGE1, VERGE2, WORD });
})(typeof globalThis !== 'undefined' ? globalThis : self);
