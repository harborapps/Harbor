// Dirt Exotic Racing: rigid-body car with four sprung wheels and combined-slip tyres.
// Car local axes: +x left, +y up, +z forward. Plain script, also runs in Node for tests.
(function (G) {
  'use strict';
  const { clamp, ground, locate } = G.Rally;
  const GRAV = 9.81;

  const R_W = .32, REST = .66, ATT_Y = .02, IW = 1.15;

  const CARS = [
    { id: 'pip', name: 'Tamsin Pip', tag: 'Front-wheel drive', blurb: 'Light, honest, pulls itself straight. Lift off to turn it.',
      mass: 1030, hp: 185, front: 1, wb: [1.24, -1.22], track: .72, top: [15, 23, 32, 40, 49], red: 7600, com: .5, grip: 1, bias: .6, turbo: 0, cyl: 4 },
    { id: 'k4', name: 'Norrda K4', tag: 'Four-wheel drive', blurb: 'Turbo shove and grip everywhere. Brake early, then use all of it.',
      mass: 1240, hp: 310, front: .42, wb: [1.28, -1.27], track: .76, top: [14, 22, 30, 39, 48, 57], red: 7200, com: .5, grip: 1.03, bias: .56, turbo: 1, cyl: 4 },
    { id: 'corvane', name: 'Corvane 1800', tag: 'Rear-wheel drive', blurb: 'An old saloon that steers on the throttle.',
      mass: 980, hp: 215, front: 0, wb: [1.27, -1.17], track: .7, top: [16, 25, 35, 44, 52], red: 8200, com: .49, grip: 1, bias: .55, turbo: 0, cyl: 4 },
    // Lifted supercars: big tyres (rw), long legs (rest), high centre of mass (com). par scales the medal times.
    { id: 'falce', cls: 'super', name: 'Falce V12', tag: 'Mid-engine, four-wheel drive', blurb: 'A folded-paper wedge on mud tyres. Heavy, loud, and it claws out of anything.',
      mass: 1560, hp: 690, front: .38, wb: [1.36, -1.3], track: .9, top: [18, 27, 36, 46, 57, 70], red: 8700, com: .68, rw: .43, rest: .84, iw: 2.3, grip: 1.1, off: 1.22, bias: .56, turbo: 0, cyl: 12 },
    { id: 'skarv', cls: 'super', name: 'Skarv R', tag: 'Mid-engine, rear-wheel drive', blurb: 'Twin turbos and a teardrop cabin. More power than the road has room for.',
      mass: 1390, hp: 980, front: 0, wb: [1.35, -1.28], track: .89, top: [20, 30, 41, 53, 66, 82], red: 8300, com: .67, rw: .43, rest: .84, iw: 2.2, grip: 1.12, off: 1.18, bias: .54, turbo: 1, cyl: 8 },
    { id: 'brisa', cls: 'super', name: 'Brisa 8', tag: 'Mid-engine, rear-wheel drive', blurb: 'Curvy, light on its feet, happiest sideways. The easiest of the four to slide.',
      mass: 1330, hp: 560, front: 0, wb: [1.32, -1.22], track: .87, top: [18, 27, 37, 48, 60, 74], red: 9000, com: .66, rw: .41, rest: .82, iw: 2, grip: 1.08, off: 1.18, bias: .55, turbo: 0, cyl: 8 },
    { id: 'marlowe', cls: 'super', name: 'Marlowe GT', tag: 'Front-engine, four-wheel drive', blurb: 'Long bonnet, tall tyres, endless pull. The calm one, until it lands.',
      mass: 1690, hp: 620, front: .45, wb: [1.4, -1.3], track: .9, top: [17, 26, 35, 45, 56, 68], red: 7000, com: .69, rw: .44, rest: .85, iw: 2.4, grip: 1.1, off: 1.25, bias: .58, turbo: 1, cyl: 8 }
  ];
  for (const s of CARS) { s.rw = s.rw || R_W; s.rest = s.rest || REST; s.iw = s.iw || IW; s.off = s.off || 1; s.cls = s.cls || 'rally'; }


  function makeCar(spec) {
    const m = spec.mass, c = {
      spec, p: [0, 0, 0], v: [0, 0, 0], w: [0, 0, 0], q: [0, 0, 0, 1], m: new Float64Array(9),
      I: [m / 12 * (1.4 * 1.4 + 3.9 * 3.9), m / 12 * (1.75 * 1.75 + 3.9 * 3.9) * 1.05, m / 12 * (1.75 * 1.75 + 1.4 * 1.4) * 1.25],
      wheels: [], gear: 1, rpm: 1000, shift: 0, steer: 0, idx: 0, loc: {}, throttle: 0, brake: 0, hand: 0,
      dmg: { total: 0, engine: 0, steer: 0, pull: 0, lights: 0, susp: [0, 0, 0, 0] }, hits: [], air: 0, contacts: 0, slide: 0, spin: 0, speed: 0, fwd: 0, wspin: 0, tc: 1, off: false, boost: 0, cut: 0
    };
    for (let i = 0; i < 4; i++) c.wheels.push({
      x: (i % 2 ? -1 : 1) * spec.track, z: i < 2 ? spec.wb[0] : spec.wb[1], w: 0, comp: 0, last: 0, on: false, N: 0, slip: 0, sx: 0, sy: 0, spin: 0, steer: 0, y: 0, gx: 0, gy: 0, gz: 0
    });
    return c;
  }

  function mat(c) {
    const [x, y, z, w] = c.q, m = c.m;
    m[0] = 1 - 2 * (y * y + z * z); m[1] = 2 * (x * y - w * z); m[2] = 2 * (x * z + w * y);
    m[3] = 2 * (x * y + w * z); m[4] = 1 - 2 * (x * x + z * z); m[5] = 2 * (y * z - w * x);
    m[6] = 2 * (x * z - w * y); m[7] = 2 * (y * z + w * x); m[8] = 1 - 2 * (x * x + y * y);
  }

  function place(c, T, s, lateral) {
    const i = clamp(Math.round(s / 2), 0, T.n - 2), h = T.H[i], d = lateral || 0;
    const x = T.X[i] + T.LX[i] * d, z = T.Z[i] + T.LZ[i] * d;
    const pitch = -Math.atan2(T.Y[i + 1] - T.Y[i], 2);
    const sy = Math.sin(h / 2), cy = Math.cos(h / 2), sp = Math.sin(pitch / 2), cp = Math.cos(pitch / 2);
    c.q = [cy * sp, sy * cp, -sy * sp, cy * cp];
    c.p = [x, ground(T, x, z, i) + c.spec.com + .02, z]; c.v = [0, 0, 0]; c.w = [0, 0, 0];
    c.idx = i; c.gear = 1; c.rpm = 1000; c.shift = 0; c.steer = 0; c.boost = 0;
    for (const w of c.wheels) { w.w = 0; w.comp = w.last = .1; }
    mat(c); locate(T, x, z, i, c.loc, 9);
    c.speed = c.fwd = 0;
  }

  function impulse(c, rx, ry, rz, jx, jy, jz) {
    const im = 1 / c.spec.mass, m = c.m, I = c.I;
    c.v[0] += jx * im; c.v[1] += jy * im; c.v[2] += jz * im;
    const tx = ry * jz - rz * jy, ty = rz * jx - rx * jz, tz = rx * jy - ry * jx;
    const a = (m[0] * tx + m[3] * ty + m[6] * tz) / I[0], b = (m[1] * tx + m[4] * ty + m[7] * tz) / I[1], d = (m[2] * tx + m[5] * ty + m[8] * tz) / I[2];
    c.w[0] += m[0] * a + m[1] * b + m[2] * d; c.w[1] += m[3] * a + m[4] * b + m[5] * d; c.w[2] += m[6] * a + m[7] * b + m[8] * d;
  }
  // effective inverse mass along n at offset r
  function invMass(c, rx, ry, rz, nx, ny, nz) {
    const m = c.m, I = c.I, tx = ry * nz - rz * ny, ty = rz * nx - rx * nz, tz = rx * ny - ry * nx;
    const a = m[0] * tx + m[3] * ty + m[6] * tz, b = m[1] * tx + m[4] * ty + m[7] * tz, d = m[2] * tx + m[5] * ty + m[8] * tz;
    return 1 / c.spec.mass + a * a / I[0] + b * b / I[1] + d * d / I[2];
  }

  function hurt(c, dv, lx, ly, lz) {     // dv: speed lost into the object, m/s; local contact point
    if (dv < 1.6) return;
    const d = c.dmg, a = Math.pow(dv - 1.4, 1.35) * .6;
    d.total = Math.min(100, d.total + a);
    if (lz > 1.1) d.engine = Math.min(1, d.engine + a * .013);
    if (lz > .5) { d.steer = Math.min(1, d.steer + a * .011); d.pull = clamp(d.pull + (lx > 0 ? 1 : -1) * a * .0011, -.05, .05); }
    if (lz > 1.3 && dv > 4) d.lights = Math.min(1, d.lights + a * .022);
    const k = (lz > 0 ? 0 : 2) + (lx > 0 ? 0 : 1);
    d.susp[k] = Math.min(1, d.susp[k] + a * .012);
    c.hits.push({ dv, x: lx, y: ly, z: lz });
  }

  const n0 = [0, 1, 0];
  function step(c, T, inp, dt) {
    const S = c.spec, m = c.m, D = c.dmg;
    mat(c);
    locate(T, c.p[0], c.p[2], c.idx, c.loc, 12); c.idx = c.loc.i;
    const offRoad = Math.abs(c.loc.d) > T.hw + .5; c.off = offRoad;
    const fx = m[2], fy = m[5], fz = m[8], ux = m[1], uy = m[4], uz = m[7], lx = m[0], ly = m[3], lz = m[6];
    const vf = c.v[0] * fx + c.v[1] * fy + c.v[2] * fz, vl = c.v[0] * lx + c.v[1] * ly + c.v[2] * lz;
    const spd = Math.hypot(c.v[0], c.v[1], c.v[2]); c.speed = spd; c.fwd = vf;

    // --- driver inputs
    let thr = inp.gas, brk = inp.brake, hand = inp.hand;
    if (c.gear === -1) { if (inp.gas > .1 && vf < 1) { if (vf > -1) c.gear = 1; } const t = thr; thr = brk; brk = t; }
    else if (!inp.manual && brk > .3 && thr < .1 && vf < .8) c.gear = -1;
    c.brake += (brk - c.brake) * Math.min(1, dt * 18); c.throttle += (thr - c.throttle) * Math.min(1, dt * 14); c.hand = hand;

    // --- steering: less lock at speed, plus a self-aligning share so slides can be caught
    const beta = spd > 4 && vf > 2 ? clamp(Math.atan2(vl, vf), -.7, .7) : 0;
    const lock = .56 / (1 + Math.max(0, vf) * .036);
    const help = inp.assist ? .62 : .3;
    let want = inp.steer * lock + beta * help + D.pull * Math.min(1, spd / 8);
    want = clamp(want, -.62, .62);
    const rate = (inp.assist ? 5.2 : 4.2) * (1 - D.steer * .45);
    c.steer += clamp(want - c.steer, -rate * dt, rate * dt);

    // --- gearbox and engine
    const wd = S.front === 1 ? (c.wheels[0].w + c.wheels[1].w) / 2 : S.front === 0 ? (c.wheels[2].w + c.wheels[3].w) / 2
      : (c.wheels[0].w + c.wheels[1].w + c.wheels[2].w + c.wheels[3].w) / 4;
    const g = Math.abs(c.gear) - 1, redW = S.red * Math.PI / 30, ratio = redW / (S.top[g] / S.rw);
    const wheelRpm = Math.abs(wd) * ratio * 30 / Math.PI;
    const target = Math.max(wheelRpm, 1000 + 3600 * c.throttle * (wheelRpm < 3800 ? 1 : 0) * (g === 0 ? 1 : .4));
    c.rpm += (Math.min(target, S.red * 1.03) - c.rpm) * Math.min(1, dt * 22);
    if (c.shift > 0) c.shift -= dt;
    else if (c.gear > 0) {
      const nG = S.top.length;
      if (inp.manual) {
        if (inp.up && c.gear < nG) { c.gear++; c.shift = .13; }
        if (inp.down) { if (c.gear > 1) { if (Math.abs(wd) * S.rw < S.top[c.gear - 2] * 1.08) { c.gear--; c.shift = .1; } } else if (vf < 1) c.gear = -1; }
      } else {
        const road = Math.max(vf, 0) * .7 + Math.abs(wd) * S.rw * .3;
        if (road > S.top[c.gear - 1] * .95 && c.gear < nG) { c.gear++; c.shift = .16; }
        else if (c.gear > 1 && road < S.top[c.gear - 2] * .72) { c.gear--; c.shift = .1; }
      }
    }
    inp.up = inp.down = false;
    const rx = clamp(c.rpm / S.red, .1, 1.05);
    let curve = rx < .7 ? .62 + .38 * Math.sin(rx / .7 * Math.PI / 2) : 1 - (rx - .7) * .62;
    if (S.turbo) { c.boost += ((c.throttle > .5 && rx > .4 ? 1 : 0) - c.boost) * dt * (c.throttle > .5 ? 3.2 : 6); curve *= .68 + .36 * c.boost; }
    const peak = S.hp * 745.7 / (redW * .84) * 1.06;
    let eng = c.shift > 0 || hand > .3 && S.front !== 1 && S.front !== 0 ? 0 : c.throttle * peak * curve * (1 - D.engine * .5);
    if (c.rpm > S.red * .995 && wheelRpm > S.red * .99) eng = 0;
    if (inp.assist && S.hp > 400) { c.tc = (c.tc || 1) + (clamp(1.75 - c.wspin * .5, .12, 1) - (c.tc || 1)) * Math.min(1, dt * 25); eng *= c.tc; }
    const drag = (1 - c.throttle) * peak * .16 * rx * (c.shift > 0 ? 0 : 1);
    const dir = c.gear < 0 ? -1 : 1;
    const drive = eng * ratio * .9 * dir;
    const engBrake = drag * ratio;

    // --- forces
    let Fx = 0, Fy = -GRAV * S.mass, Fz = 0, Tx = 0, Ty = 0, Tz = 0;
    const add = (px, py, pz, ax, ay, az) => { Fx += ax; Fy += ay; Fz += az; Tx += py * az - pz * ay; Ty += pz * ax - px * az; Tz += px * ay - py * ax; };
    const air = .42 * spd; Fx -= c.v[0] * air; Fy -= c.v[1] * air; Fz -= c.v[2] * air;
    const df = Math.min(1, spd / 50) * spd * 9; Fx -= ux * df; Fy -= uy * df; Fz -= uz * df;

    let contacts = 0, slide = 0, spin = 0, wspin = 0;
    const W = c.wheels, kS = S.mass * 27, cS = S.mass * 2.75;
    // anti-roll
    const roll = [(W[0].comp - W[1].comp) * S.mass * 7, (W[2].comp - W[3].comp) * S.mass * (S.front === 1 ? 11 : 8)];
    for (let i = 0; i < 4; i++) {
      const w = W[i], rX = lx * w.x + ux * ATT_Y + fx * w.z, rY = ly * w.x + uy * ATT_Y + fy * w.z, rZ = lz * w.x + uz * ATT_Y + fz * w.z;
      const ax = c.p[0] + rX, ay = c.p[1] + rY, az = c.p[2] + rZ;
      const gh = ground(T, ax, az, c.idx);
      const e = .3, nx = -(ground(T, ax + e, az, c.idx) - gh) / e, nz = -(ground(T, ax, az + e, c.idx) - gh) / e, nl = 1 / Math.hypot(nx, 1, nz);
      n0[0] = nx * nl; n0[1] = nl; n0[2] = nz * nl;
      const dist = uy > .25 ? (ay - gh) * nl / Math.max(.4, ux * n0[0] + uy * n0[1] + uz * n0[2]) : 9;
      w.last = w.comp; w.comp = clamp(S.rest - dist, 0, .5);
      const vel = clamp((w.comp - w.last) / dt, -4, 4);
      w.on = w.comp > 0; w.gx = ax; w.gy = gh; w.gz = az;
      let N = 0;
      if (w.on) {
        N = kS / 1 * w.comp / 1 + cS * vel * (vel < 0 ? 1.15 : .85) + (i % 2 ? -1 : 1) * roll[i >> 1];
        if (w.comp > .24) N += (w.comp - .24) * S.mass * 190;
        if (w.comp > .3 && vel > 3.1 && w.last <= .3) hurt(c, vel * .85, w.x, -.3, w.z);
        N = clamp(N, 0, S.mass * 60);
      }
      w.N = N;
      // wheel basis on the ground plane
      const st = i < 2 ? c.steer : 0; w.steer = st;
      const cs = Math.cos(st), sn = Math.sin(st);
      let wx = fx * cs + lx * sn, wy = fy * cs + ly * sn, wz = fz * cs + lz * sn;
      let dn = wx * n0[0] + wy * n0[1] + wz * n0[2]; wx -= n0[0] * dn; wy -= n0[1] * dn; wz -= n0[2] * dn;
      const wl = 1 / Math.hypot(wx, wy, wz); wx *= wl; wy *= wl; wz *= wl;
      const sxx = n0[1] * wz - n0[2] * wy, sxy = n0[2] * wx - n0[0] * wz, sxz = n0[0] * wy - n0[1] * wx; // left
      const arm = dist - .22 - (S.rest - REST) * .9; // forces act a little above the contact patch, like a real roll centre
      const pX = rX - ux * arm, pY = rY - uy * arm, pZ = rZ - uz * arm;
      const vx = c.v[0] + c.w[1] * pZ - c.w[2] * pY, vy = c.v[1] + c.w[2] * pX - c.w[0] * pZ, vz = c.v[2] + c.w[0] * pY - c.w[1] * pX;
      const vLong = vx * wx + vy * wy + vz * wz, vLat = vx * sxx + vy * sxy + vz * sxz;
      // drive split
      const share = i < 2 ? S.front / 2 : (1 - S.front) / 2;
      let tq = drive * share - Math.sign(w.w) * Math.min(Math.abs(w.w) * 30, engBrake * share);
      const mate = W[i ^ 1]; tq += (mate.w - w.w) * 26 * (share > 0 ? 1 : 0);
      if (S.front > 0 && S.front < 1 && !(hand > .3)) tq += (W[i ^ 2].w - w.w) * 18;
      let bt = c.brake * S.mass * 1.75 * (i < 2 ? S.bias : 1 - S.bias) + (i > 1 ? hand * S.mass * 1.9 : 0);

      let K = 0, fL = 0, fS = 0, fT = 0;
      if (N > 0) {
        contacts++;
        const wOff = Math.abs(c.loc.d - (w.x * -0)) > T.hw + .3;
        const mu = (wOff ? T.cfg.muOff * S.off : T.cfg.mu) * S.grip * (1 - D.susp[i] * .16) * (i < 2 ? 1 : 1.035);
        const ref = Math.max(Math.abs(vLong), Math.abs(vLat) * .5, 3.2);
        const px = T.cfg.peak[0], py = T.cfg.peak[1];
        const sx = (w.w * S.rw - vLong) / ref / px, sy = -vLat / ref / py, sl = Math.hypot(sx, sy) + 1e-6;
        // rises to a soft peak at 1, then falls off slightly: loose ground stays driveable while sliding
        if (share > 0) wspin = Math.max(wspin, dir * sx);
        const f = sl < 1 ? sl * (2 - sl) : 1 - .17 * (1 - 1 / (1 + (sl - 1) * .55));
        const load = 1 - .06 * (N / (S.mass * GRAV / 4) - 1);
        fT = mu * N * clamp(load, .75, 1.12) * f; fL = fT * sx / sl; fS = fT * sy / sl;
        K = fT / sl / px / ref * S.rw * S.rw;
        const rr = (wOff ? T.cfg.rollOff / (S.off * S.off) : .022) * N * clamp(vLong, -1, 1);
        add(pX, pY, pZ, n0[0] * N + wx * (fL - rr) + sxx * fS, n0[1] * N + wy * (fL - rr) + sxy * fS, n0[2] * N + wz * (fL - rr) + sxz * fS);
        w.slip = Math.max(0, sl - .75) * Math.min(1, spd / 4 + Math.abs(w.w * S.rw) / 8);
        slide += Math.abs(sy) > .7 ? Math.min(2, Math.abs(sy)) / 4 : 0; spin += Math.max(0, Math.abs(sx) - .8) / 4;
      } else w.slip = 0;
      w.w += dt * (tq - fL * S.rw) / (S.iw + dt * K);
      const bd = dt * bt / (S.iw + dt * K);
      w.w = Math.abs(w.w) <= bd ? 0 : w.w - Math.sign(w.w) * bd;
      w.w = clamp(w.w, -60, 260); w.spin += w.w * dt;
    }
    c.contacts = contacts; c.wspin = wspin; c.slide = slide; c.spin = Math.min(3, spin);
    c.air = contacts ? 0 : c.air + dt;

    // --- body shell against the ground
    for (let i = 0; i < 8; i++) {
      const bx = i & 1 ? -.8 : .8, by = i & 2 ? .82 : -.3, bz = i & 4 ? -1.85 : 1.9, tx = by > 0 ? .72 : 1;
      const X = lx * bx * tx + ux * by + fx * bz * (by > 0 ? .5 : 1), Y = ly * bx * tx + uy * by + fy * bz * (by > 0 ? .5 : 1), Z = lz * bx * tx + uz * by + fz * bz * (by > 0 ? .5 : 1);
      const pen = ground(T, c.p[0] + X, c.p[2] + Z, c.idx) - (c.p[1] + Y);
      if (pen <= 0) continue;
      const vx = c.v[0] + c.w[1] * Z - c.w[2] * Y, vy = c.v[1] + c.w[2] * X - c.w[0] * Z, vz = c.v[2] + c.w[0] * Y - c.w[1] * X;
      const N = Math.max(0, Math.min(pen, .5) * S.mass * 70 - vy * S.mass * 3.2);
      const vt = Math.hypot(vx, vz) + .3, fr = .45 * N / vt;
      add(X, Y, Z, -vx * fr, N, -vz * fr);
      if (pen < .12 && vy < -3) hurt(c, -vy * .6, bx, by, bz);
    }

    // --- integrate
    const im = dt / S.mass; c.v[0] += Fx * im; c.v[1] += Fy * im; c.v[2] += Fz * im;
    const ta = (m[0] * Tx + m[3] * Ty + m[6] * Tz), tb = (m[1] * Tx + m[4] * Ty + m[7] * Tz), td = (m[2] * Tx + m[5] * Ty + m[8] * Tz);
    const aa = ta / c.I[0] * dt, ab = tb / c.I[1] * dt, ad = td / c.I[2] * dt;
    c.w[0] += m[0] * aa + m[1] * ab + m[2] * ad; c.w[1] += m[3] * aa + m[4] * ab + m[5] * ad; c.w[2] += m[6] * aa + m[7] * ab + m[8] * ad;
    const ld = 1 - dt * (contacts ? .25 : .5); c.w[0] *= ld; c.w[2] *= ld; c.w[1] *= 1 - dt * (inp.assist ? .85 : .2) * (contacts ? 1 : .3);

    obstacles(c, T);

    c.p[0] += c.v[0] * dt; c.p[1] += c.v[1] * dt; c.p[2] += c.v[2] * dt;
    const q = c.q, [a, b, d] = c.w, h = dt / 2, [qx, qy, qz, qw] = q;
    q[0] += h * (a * qw + b * qz - d * qy); q[1] += h * (b * qw + d * qx - a * qz); q[2] += h * (d * qw + a * qy - b * qx); q[3] += h * (-a * qx - b * qy - d * qz);
    const il = 1 / Math.hypot(q[0], q[1], q[2], q[3]); q[0] *= il; q[1] *= il; q[2] *= il; q[3] *= il;
  }

  function strike(c, rx, ry, rz, nx, nz, e, fr) {
    const vx = c.v[0] + c.w[1] * rz - c.w[2] * ry, vz = c.v[2] + c.w[0] * ry - c.w[1] * rx, vn = vx * nx + vz * nz;
    if (vn >= 0) return 0;
    const j = -(1 + e) * vn / invMass(c, rx, ry, rz, nx, 0, nz);
    const tx = -nz, tz = nx, vt = vx * tx + vz * tz, jt = clamp(-vt / invMass(c, rx, ry, rz, tx, 0, tz), -fr * j, fr * j);
    impulse(c, rx, ry, rz, nx * j + tx * jt, 0, nz * j + tz * jt);
    return -vn;
  }

  function obstacles(c, T) {
    const m = c.m, cx = Math.floor(c.p[0] / 8), cz = Math.floor(c.p[2] / 8), HX = .84, HZ = 1.95;
    if (Math.abs(c.loc.d) > T.hw + 1.5) for (let a = cx - 1; a <= cx + 1; a++) for (let b = cz - 1; b <= cz + 1; b++) {
      const L = T.solid.get(a + ',' + b); if (!L) continue;
      for (const o of L) {
        const dx = o.x - c.p[0], dz = o.z - c.p[2]; if (dx * dx + dz * dz > 12) continue;
        if (c.p[1] - o.y > (o.k === undefined ? o.s * .7 + .3 : 6)) continue;
        const X = dx * m[0] + dz * m[6], Z = dx * m[2] + dz * m[8];
        const px = clamp(X, -HX, HX), pz = clamp(Z, -HZ, HZ); let ex = X - px, ez = Z - pz, d = Math.hypot(ex, ez);
        if (d > o.r) continue;
        let pen;
        if (d < 1e-4) { const sx = HX - Math.abs(X), sz = HZ - Math.abs(Z); if (sx < sz) { ex = Math.sign(X) || 1; ez = 0; pen = sx + o.r; } else { ex = 0; ez = Math.sign(Z) || 1; pen = sz + o.r; } d = 1; }
        else pen = o.r - d;
        ex /= d; ez /= d;
        let nx = -(m[0] * ex + m[2] * ez), nz = -(m[6] * ex + m[8] * ez); const l = 1 / Math.hypot(nx, nz); nx *= l; nz *= l;
        const rx = m[0] * px + m[2] * pz, rz = m[6] * px + m[8] * pz;
        const hit = strike(c, rx, -.05, rz, nx, nz, .18, .35);
        c.p[0] += nx * pen * .6; c.p[2] += nz * pen * .6;
        if (hit) { hurt(c, hit * .8, px, 0, pz); o.shake = Math.min(1, hit / 12); }
      }
    }
    // barriers follow the road edge
    const B = T.bar;
    if (B[0][c.idx] || B[1][c.idx]) for (let i = 0; i < 4; i++) {
      const px = i & 1 ? -HX : HX, pz = i & 2 ? -HZ : HZ, rx = m[0] * px + m[2] * pz, rz = m[6] * px + m[8] * pz;
      const L = locate(T, c.p[0] + rx, c.p[2] + rz, c.idx, tl, 5), side = L.d > 0 ? 0 : 1, over = Math.abs(L.d) - T.barOff;
      if (over <= 0 || over > 2.2 || !B[side][L.i] || c.p[1] - T.Y[L.i] > 1.6) continue;
      const s = side ? 1 : -1, nx = T.LX[L.i] * s, nz = T.LZ[L.i] * s;
      const hit = strike(c, rx, -.05, rz, nx, nz, .12, .22);
      c.p[0] += nx * over * .5; c.p[2] += nz * over * .5;
      if (hit) hurt(c, hit * .62, px, 0, pz);
    }
  }
  const tl = {};

  G.Rally = Object.assign(G.Rally, { CARS, makeCar, place, step, mat, R_W, REST, ATT_Y });
})(typeof globalThis !== 'undefined' ? globalThis : self);
