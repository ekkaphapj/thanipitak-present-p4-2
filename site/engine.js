/* Deterministic seek(t) engine. No timers/CSS transitions: every frame is a pure function of t. */
const W = 1920, H = 1080;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (c1, c2, t) => c1.map((v, i) => Math.round(lerp(v, c2[i], t)));

function sprStep(t) { // underdamped spring (zeta .75), settles by t=1
  if (t <= 0) return 0; if (t >= 1) return 1;
  const w = 11, z = 0.75, wd = w * Math.sqrt(1 - z * z), tt = t * 1.0;
  return 1 - Math.exp(-z * w * tt) * (Math.cos(wd * tt) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * tt));
}
const EASE = {
  lin: t => t,
  out: t => 1 - Math.pow(1 - clamp(t), 3),
  in: t => Math.pow(clamp(t), 3),
  io: t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  expo: t => t >= 1 ? 1 : (t <= 0 ? 0 : 1 - Math.pow(2, -10 * t)),
  spr: sprStep,
};
EASE.o5 = t => 1 - Math.pow(1 - clamp(t), 5);

const SCENES = [];
let CUR = null;
const stage = document.getElementById('stage');

/* ---------- element helpers ---------- */
function h(html, parent) {
  const t = document.createElement('div'); t.innerHTML = html.trim();
  const kids = [...t.children]; const el = kids[0]; kids.forEach(k => { (parent || CUR.root).appendChild(k); });
  if (CUR) kids.forEach(k => CUR.els.add(k)); return el;
}
function K(el, keys, ease = 'out', off = 0) {
  const T = el._T || (el._T = {});
  for (const [t, props] of keys) for (const p in props) (T[p] || (T[p] = [])).push({ t: t + off, v: props[p], e: ease });
  for (const p in T) T[p].sort((a, b) => a.t - b.t);
}
function val(tr, t, def) {
  if (!tr) return def;
  if (t <= tr[0].t) return tr[0].v;
  for (let i = 1; i < tr.length; i++) {
    if (t <= tr[i].t) {
      const a = tr[i - 1], b = tr[i]; const p = (t - a.t) / Math.max(1e-6, b.t - a.t);
      return lerp(a.v, b.v, EASE[b.e](p));
    }
  }
  return tr[tr.length - 1].v;
}
function applyEl(el, t) {
  const T = el._T; if (!T) return;
  const x = val(T.x, t, 0), y = val(T.y, t, 0), s = val(T.s, t, 1), sx = val(T.sx, t, 1), sy = val(T.sy, t, 1), r = val(T.r, t, 0);
  if (T.x || T.y || T.s || T.sx || T.sy || T.r) el.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(2)}deg) scale(${(s * sx).toFixed(4)},${(s * sy).toFixed(4)})`;
  if (T.o) { const o = clamp(val(T.o, t, 1)); el.style.opacity = o.toFixed(3); el.style.visibility = o < 0.003 ? 'hidden' : 'inherit'; }
  if (T.b) el.style.filter = `blur(${Math.max(0, val(T.b, t, 0)).toFixed(2)}px)`;
  if (T.w) el.style.width = val(T.w, t, 0).toFixed(1) + 'px';
  if (T.hh) el.style.height = val(T.hh, t, 0).toFixed(1) + 'px';
  if (T.clip) el.style.clipPath = `inset(0 ${(100 - clamp(val(T.clip, t, 100), 0, 100)).toFixed(2)}% 0 0)`;
  if (T.dash) { if (!el._len) el._len = el.getTotalLength ? el.getTotalLength() : 100; const d = clamp(val(T.dash, t, 1)); el.style.strokeDasharray = el._len; el.style.strokeDashoffset = (el._len * (1 - d)).toFixed(2); }
  if (T.fo) el.setAttribute('fill-opacity', clamp(val(T.fo, t, 1)).toFixed(3));
  if (T.bg) { const c = val(T.bg, t, 0); el.style.setProperty('--k', c.toFixed(3)); }
}

/* ---------- scene ---------- */
function scene(name, start, dur, theme) {
  const root = document.createElement('div');
  root.className = 'scene'; root.dataset.name = name; stage.appendChild(root);
  const S = { name, start, dur, end: start + dur, root, els: new Set(), fns: [], theme };
  CUR = S;
  S.k = (el, keys, ease, off = 0) => K(el, keys, ease, start + off);
  S.f = fn => S.fns.push(fn);
  S.show = (el, at, o = {}) => {
    const d = o.d ?? .7, e = o.e ?? 'spr';
    K(el, [[at, { o: 0, x: o.x ?? 0, y: o.y ?? 26, s: o.s ?? 1 }], [at + d, { o: 1, x: 0, y: 0, s: 1 }]], e, start);
    K(el, [[at, { o: 0 }], [at + Math.min(d, .45), { o: 1 }]], 'out', start);
    return el;
  };
  S.hide = (el, at, d = .45, o = {}) => {
    K(el, [[at, { o: 1, y: 0 }], [at + d, { o: 0, y: o.y ?? -14 }]], 'in', start);
    return el;
  };
  S.words = (el, text, at, step = .07, o = {}) => {
    const lines = text.split('|'); if (lines.length > 1) { el.innerHTML = ''; let n = 0; lines.forEach((ln, li) => { const d = document.createElement('div'); el.appendChild(d); S.words(d, ln, at + n * step, step, o); n += ln.split(/\s+/).length + 2; }); return el; }
    const seg = (typeof Intl !== 'undefined' && Intl.Segmenter) ? [...new Intl.Segmenter('th', { granularity: 'word' }).segment(text)].map(s => s.segment) : text.split(/(\s+)/);
    el.innerHTML = '';
    let i = 0;
    seg.forEach(w => {
      const sp = document.createElement('span'); sp.style.display = 'inline-block'; sp.style.whiteSpace = 'pre'; sp.textContent = w;
      if (o.span) sp.style.cssText += o.span; el.appendChild(sp); S.els.add(sp);
      if (w.trim() === '') return;
      S.show(sp, at + i * step, { y: o.y ?? 28, d: o.d ?? .7 }); i++;
    });
    return el;
  };
  S.count = (el, at, d, to, fmt) => {
    fmt = fmt || (v => Math.round(v).toLocaleString('en-US'));
    S.f(lt => { const p = EASE.expo(clamp((lt - at) / d)); el.textContent = fmt(to * p); });
  };
  // fade in/out of the whole scene (crossfade handled by overlap)
  const fi = .55, fo = .55;
  K(root, [[start - .02, { o: 0, s: 1.018 }], [start + fi, { o: 1, s: 1 }]], 'out');
  K(root, [[start + dur - fo, { o: 1, s: 1 }], [start + dur, { o: 0, s: .985 }]], 'in');
  SCENES.push(S); CUR = S;
  return S;
}
function inScene(S, fn) { const p = CUR; CUR = S; fn(S); CUR = p; }

/* ---------- background ---------- */
const BG = document.getElementById('bg');
const themeColors = { red: [[192, 36, 70], [40, 20, 60]], blue: [[40, 130, 255], [20, 40, 120]], mix: [[160, 40, 90], [30, 100, 200]], teal: [[30, 170, 150], [20, 60, 100]], gold: [[210, 150, 60], [120, 30, 60]] };
function bgFrame(t) {
  // find theme for t: blend across 1.2s window at scene boundaries
  let cur = SCENES[0], nxt = null, blend = 0;
  for (let i = 0; i < SCENES.length; i++) { if (t >= SCENES[i].start - .3) cur = SCENES[i]; }
  const ci = SCENES.indexOf(cur); const prv = SCENES[ci - 1];
  let A = themeColors[cur.theme || 'red'];
  if (prv && t < cur.start + .9) { const p = EASE.io((t - (cur.start - .3)) / 1.2); const B = themeColors[prv.theme || 'red']; A = [mix(B[0], A[0], p), mix(B[1], A[1], p)]; }
  const a = A[0], b = A[1];
  const drift = Math.sin(t * .22) * 60, drift2 = Math.cos(t * .17) * 50;
  BG.style.background =
    `radial-gradient(900px 700px at ${1560 + drift}px ${160 + drift2}px, rgba(${a[0]},${a[1]},${a[2]},.30), transparent 65%),` +
    `radial-gradient(1000px 800px at ${260 - drift}px ${980 - drift2}px, rgba(${b[0]},${b[1]},${b[2]},.28), transparent 65%),` +
    `linear-gradient(160deg,#0a0e1a 0%,#070a14 100%)`;
  const g = document.getElementById('grid'); g.style.transform = `translate(${(-t * 6) % 60}px,${(-t * 3) % 60}px)`;
}

/* ---------- main seek ---------- */
let TOTAL = 0;
window.seek = async function (t) {
  bgFrame(t);
  let inCity = false;
  for (const S of SCENES) {
    const act = t >= S.start - .03 && t <= S.end + .03;
    if (!act) { if (S._on !== false) { S.root.style.display = 'none'; S._on = false; } continue; }
    if (S.name === 'city3d') inCity = true;
    if (S._on !== true) { S.root.style.display = 'block'; S._on = true; }
    applyEl(S.root, t);
    S.els.forEach(el => applyEl(el, t));
    const lt = t - S.start; for (const fn of S.fns) fn(lt, t);
  }
  document.body.classList.toggle('in-city', inCity);
  const pg = document.getElementById('prog'); if (pg) pg.style.width = (100 * clamp(t / TOTAL)) + '%';
  const ro = document.getElementById('clock'); if (ro) ro.textContent = t.toFixed(2) + ' / ' + TOTAL.toFixed(1);
  window._t = t;
};
function finish(total) { total = total || SCENES[SCENES.length - 1].end; TOTAL = total; window.TOTAL = total; window.seek(0); document.fonts.ready.then(() => { window.ready = true; }); }

/* ---------- preview controls (the only place a clock is used) ---------- */
(function () {
  const q = new URLSearchParams(location.search);
  let playing = false, t0 = 0, base = 0;
  function loop(now) { if (playing) { const t = base + (now - t0) / 1000; if (t >= TOTAL) { playing = false; window.seek(TOTAL - .01); } else window.seek(t); } requestAnimationFrame(loop); }
  addEventListener('keydown', e => {
    if (!q.has('render') && !q.has('play')) return;
    if (e.code === 'Space') { playing = !playing; t0 = performance.now(); base = window._t || 0; e.preventDefault(); }
    if (e.code === 'ArrowRight') { playing = false; window.seek(Math.min(TOTAL, (window._t || 0) + (e.shiftKey ? 1 / 30 : 1))); }
    if (e.code === 'ArrowLeft') { playing = false; window.seek(Math.max(0, (window._t || 0) - (e.shiftKey ? 1 / 30 : 1))); }
    if (e.key === 'r' || e.key === 'R') { base = 0; t0 = performance.now(); playing = true; }
  });
  requestAnimationFrame(loop);
  if (q.has('render')) document.body.classList.add('render');
  if (q.has('play')) { playing = true; t0 = performance.now(); base = +q.get('t') || 0; }
  function fit() { const s = Math.min(innerWidth / W, innerHeight / H); stage.style.transform = `scale(${s})`; stage.style.left = ((innerWidth - W * s) / 2) + 'px'; stage.style.top = ((innerHeight - H * s) / 2) + 'px'; }
  addEventListener('resize', fit); fit();
})();
