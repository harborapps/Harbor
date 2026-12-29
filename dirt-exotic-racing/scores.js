// Dirt Exotic Racing: the shared leaderboard. Talks to a small Convex database (Macaly app "Dirt Exotic Racing leaderboard").
// Loaded before game.js, which passes in the few things this needs. The game plays on normally if the server can't be reached.
(function (G) {
  'use strict';
  const R = G.Rally, $ = id => document.getElementById(id), API = 'https://acrobatic-parakeet-76.eu-west-1.convex.cloud/api/', KEY = 'dirt-exotic-player';
  let me = { token: '', name: '', queue: [] }, H = null, tab = 'all', cursor = null, count = 0, seq = 0, sending = null;
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.token) me = Object.assign(me, s); } catch (e) { }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch (e) { } };
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const carName = id => (R.CARS.find(c => c.id === id) || { name: '' }).name, num = n => n.toLocaleString('en-US');

  // kind is 'query' or 'mutation'. Throws { message, server } where server means the server answered and said no.
  async function call(kind, path, args) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 12000); let j;
    try { const r = await fetch(API + kind, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: 'game:' + path, args, format: 'json' }), signal: ctl.signal }); j = await r.json(); }
    catch (e) { throw { message: "Can't reach the leaderboard. Check your connection." }; } finally { clearTimeout(t); }
    if (j.status === 'success') return j.value;
    throw typeof j.errorData === 'string' ? { message: j.errorData, server: true } : { message: 'The leaderboard had a problem. Try again in a minute.' };
  }

  // Finished runs wait in a queue until the server has them, so a dropped connection loses nothing
  function add(run) { me.queue.push(run); if (me.queue.length > 20) me.queue.shift(); keep(); }
  function flush() {
    if (sending) return sending; if (!me.name || !me.queue.length) return Promise.resolve(true);
    return sending = (async () => {
      while (me.queue.length) {
        const q = me.queue[0];
        try { await call('mutation', 'submit', Object.assign({ token: me.token }, q)); }
        catch (e) { if (!e.server) return false; if (/^Pick a name/.test(e.message)) { me.name = ''; keep(); return false; } }
        me.queue = me.queue.filter(x => x !== q); keep();
      }
      return true;
    })().finally(() => { sending = null; });
  }
  async function join(name) {
    if (!me.token) { me.token = Array.from(crypto.getRandomValues(new Uint8Array(24)), b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join(''); keep(); }
    const fresh = !me.name, r = await call('mutation', 'join', { token: me.token, name }); me.name = r.name; keep();
    if (fresh) for (const b of H.bests()) if (!me.queue.some(q => q.stage === b.stage && q.ms === b.ms)) add(b);
    await flush();
  }

  // Name form, used on the finish card and on the board
  function form(btn, done) {
    const f = el('form', 'nameform'), i = el('input', 'wide'), b = el('button', 'main', btn), m = el('p', 'note', 'Your name and times are public. Skip your real name.');
    i.type = 'text'; i.maxLength = 16; i.autocomplete = 'off'; i.spellcheck = false; i.value = me.name; i.placeholder = 'Player name'; i.setAttribute('aria-label', 'Player name'); m.setAttribute('role', 'status'); b.type = 'submit'; f.append(i, b, m);
    f.onsubmit = async e => { e.preventDefault(); const n = i.value.trim(); if (!n) { m.textContent = 'Type a name first.'; i.focus(); return; } b.disabled = true; m.textContent = 'Saving'; try { await join(n); done(); } catch (x) { m.textContent = x.message; i.focus(); } b.disabled = false; };
    return f;
  }
  const ord = n => num(n) + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

  // ---------- finish card
  async function finished(run) {
    const box = $('eBoard'); box.textContent = ''; const id = ++seq; if (!run) { box.hidden = true; return; } box.hidden = false; add(run);
    const show = async () => {
      const p = el('p', 'note', 'Posting your time'); box.replaceChildren(p);
      const ok = await flush(); if (id !== seq) return;
      if (!me.name) { box.replaceChildren(form('Post my time', show)); return; }
      if (!ok) { p.textContent = "Can't reach the leaderboard. Your time is saved and will post next time."; return; }
      try { const s = await call('query', 'standing', { token: me.token, stage: run.stage }); if (id !== seq) return; p.className = 'rank'; p.textContent = s && s.rank ? `${s.name}, you're ${ord(s.rank)} on ${H.label(run.stage)} with ${H.fmt(s.ms / 1000)}.` : 'Time posted.'; } catch (e) { p.textContent = 'Time posted.'; }
    };
    if (me.name) show(); else box.replaceChildren(form('Post my time', show));
  }

  // ---------- the board
  const tabs = () => [['all', 'Overall']].concat(H.stages().map(s => [s.key, s.name]));
  function open(which) { tab = which || 'all'; $('board').hidden = false; $('bClose').focus({ preventScroll: true }); draw(); flush().then(ok => { if (ok && !$('board').hidden) stand(); }); }
  const close = () => { $('board').hidden = true; seq++; };
  function who() {
    const w = $('bWho'); if (!me.name) { w.replaceChildren(form('Join', () => draw())); return; }
    const a = el('button', 'link', 'Change'), d = el('button', 'link', 'Remove me'); a.type = d.type = 'button';
    a.onclick = () => w.replaceChildren(form('Save', () => draw()));
    d.onclick = async () => { if (d.textContent !== 'Tap again to remove') { d.textContent = 'Tap again to remove'; setTimeout(() => { d.textContent = 'Remove me'; }, 4000); return; } try { await call('mutation', 'leave', { token: me.token }); me = { token: '', name: '', queue: [] }; keep(); draw(); } catch (e) { $('bMsg').textContent = e.message; } };
    const p = el('p', 'as'); p.append(el('b', '', me.name)); w.replaceChildren(p, a, d);
  }
  async function stand() {
    const p = $('bMine'); if (!me.name) { p.textContent = ''; return; } const t = tab;
    try { const s = await call('query', 'standing', { token: me.token, stage: t }); if (t !== tab) return; if (!s) { me.name = ''; keep(); who(); p.textContent = ''; return; } p.textContent = !s.rank ? 'No time here yet. Finish the stage to get on this board.' : `You're ${ord(s.rank)} with ${t === 'all' ? num(s.points) + ' points' : H.fmt(s.ms / 1000)}.`; } catch (e) { p.textContent = ''; }
  }
  function draw() {
    $('bTabs').replaceChildren(...tabs().map(([k, n]) => { const b = el('button', '', n); b.type = 'button'; b.setAttribute('aria-pressed', k === tab); b.onclick = () => { tab = k; draw(); }; return b; }));
    $('bNote').textContent = tab === 'all' ? 'Your best score on Hollow Pines plus your best on Kestrel Col. Faster runs and less damage score more.' : 'Fastest time each, penalties included.';
    who(); stand(); $('bList').replaceChildren();
    const goal = R.TARGETS[tab.replace(/\d+$/, '')], g = $('bGoal'); g.hidden = !goal; if (goal) { const n = el('span', 'nm', R.TARGETS.name + "'s time to beat"); n.append(el('small', '', carName(R.TARGETS.car) + '. Target set by the developer')); g.replaceChildren(n, el('span', 'tm', H.fmt(goal / 1000))); } $('bVs').hidden = true; $('bMain').hidden = false; cursor = null; count = 0; more();
  }
  async function more() {
    const id = ++seq, t = tab, m = $('bMsg'); $('bMore').hidden = true; m.textContent = 'Loading';
    try {
      const r = await call('query', 'board', { stage: t, cursor }); if (id !== seq) return; m.textContent = '';
      for (const q of r.rows) { const li = el('li', q.name === me.name ? 'me' : ''), b = el('button'); b.type = 'button'; const n = el('span', 'nm', q.name); if (q.car) n.append(el('small', '', carName(q.car))); b.append(el('span', 'rk', num(++count)), n, el('span', 'tm', t === 'all' ? num(q.points) : H.fmt(q.ms / 1000))); b.onclick = () => versus(q.name); li.append(b); $('bList').append(li); }
      cursor = r.next; $('bMore').hidden = !cursor; if (!count) m.textContent = 'Nobody here yet. Be the first.';
    } catch (e) { if (id === seq) { m.textContent = e.message; $('bMore').hidden = false; } }
  }
  async function versus(name) {
    const id = ++seq, m = $('bMsg'), st = H.stages(); m.textContent = 'Loading';
    try {
      const r = await call('query', 'compare', { token: me.token || 'none', name, stages: st.map(s => s.key) }); if (id !== seq) return; m.textContent = '';
      if (!r.them) { m.textContent = `No player called ${name}.`; return; }
      const same = r.me && r.me.id === r.them.id, two = r.me && !same, a = two ? r.me : r.them, b = two ? r.them : null, T = $('bTable'), row = (l, x, y, best) => { const tr = el('tr'), c = (v, w) => { const d = el('td', w ? 'win' : '', v[0]); if (v[1]) d.append(el('small', '', v[1])); return d; }; tr.append(el('th', '', l), c(x, best === 1)); if (b) tr.append(c(y, best === 2)); return tr; };
      const cell = t => t ? [H.fmt(t.ms / 1000), carName(t.car)] : ['No time'], cmp = (x, y) => x === y ? 0 : x < y ? 1 : 2;
      const hd = el('tr'); hd.append(el('th'), el('th', '', two ? a.name + ' (you)' : a.name)); if (b) hd.append(el('th', '', b.name));
      T.replaceChildren(hd, row('Overall score', [num(a.score)], b && [num(b.score)], b ? cmp(-a.score, -b.score) : 0), ...st.map((s, i) => row(s.name, cell(a.times[i]), b && cell(b.times[i]), b ? cmp(a.times[i] ? a.times[i].ms : 1e12, b.times[i] ? b.times[i].ms : 1e12) : 0)));
      $('bMain').hidden = true; $('bVs').hidden = false; $('board').firstElementChild.scrollTop = 0;
    } catch (e) { if (id === seq) m.textContent = e.message; }
  }
  R.scores = {
    init(h) {
      H = h; $('bScores').onclick = () => open('all'); $('eScores').onclick = () => open(h.current()); $('bClose').onclick = close; $('bMore').onclick = more; $('bBack').onclick = () => { $('bVs').hidden = true; $('bMain').hidden = false; $('bMsg').textContent = ''; };
      $('bFind').onsubmit = e => { e.preventDefault(); const n = $('bName').value.trim(); if (n) versus(n); };
      addEventListener('keydown', e => { if (e.key === 'Escape' && !$('board').hidden) close(); });
      flush(); addEventListener('online', flush);
    }, finished, get me() { return me; }
  };
})(window);
