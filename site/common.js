const ICONS = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><circle cx="17" cy="9" r="2.8"/><path d="M16.5 13.8c3 .2 5 2.5 5 5.7"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  shieldck: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  cross: '<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',
  building: '<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6M9 11h.01M15 11h.01"/>',
  home: '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',
  flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>',
  bell: '<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4"/>',
  db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  doc: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>',
  clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
  scale: '<path d="M12 3v18M5 21h14M5 7h14M7 7l-3 7a3 3 0 006 0zM17 7l-3 7a3 3 0 006 0z"/>',
  link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  chart: '<path d="M4 20V11M10 20V4M16 20v-7M22 20H2"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14h2M14 19h2M19 18v3"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  school: '<path d="M2 10l10-6 10 6M4 10v10h16V10M9 20v-6h6v6"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 01-12 0zM12 18v3"/>',
  grid: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  server: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  mask: '<path d="M4 6c5 2 11 2 16 0v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9z"/><path d="M8 11h2M14 11h2M9 15c2 1.3 4 1.3 6 0"/>',
  pill: '<rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9 7.5l7 7"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 000-6H9a3 3 0 010-6h6.5"/>',
  tower: '<path d="M12 12v9M8 21h8M8.5 8.5a5 5 0 017 0M5.5 5.5a9 9 0 0113 0"/><circle cx="12" cy="11" r="1.6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
};
function icoSVG(n) { return `<svg viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`; }
function I(n, x, y, s, color, parent) {
  return h(`<div class="ico" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;color:${color || 'currentColor'}">${icoSVG(n)}</div>`, parent);
}
function box(x, y, w, hh, style = '', cls = 'card') { return h(`<div class="${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px;${style}"></div>`); }
function txt(x, y, w, cls, text, style = '') { return h(`<div class="${cls}" style="left:${x}px;top:${y}px;width:${w}px;${style}">${text}</div>`); }
function pill(x, y, w, hh, text, bg, color, fs = 30, extra = '') {
  return h(`<div class="pill" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px;background:${bg};color:${color};font-size:${fs}px;${extra}">${text}</div>`);
}
/* svg overlay layer in scene (for lines / paths) */
function svgLayer(extra = '') { return h(`<svg class="abs" width="1920" height="1080" viewBox="0 0 1920 1080" style="left:0;top:0;overflow:visible;${extra}"></svg>`); }
function svgPath(svg, d, stroke, w, extra = '') {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', stroke); p.setAttribute('stroke-width', w); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
  if (extra) p.setAttribute('style', extra);
  svg.appendChild(p); CUR.els.add(p); return p;
}
function arrowHead(svg, x, y, ang, color, size = 16) { // triangle at (x,y) pointing in direction ang (deg)
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  g.setAttribute('d', `M0 0 L${-size} ${-size * .55} L${-size} ${size * .55}Z`); g.setAttribute('fill', color);
  g.setAttribute('transform', `translate(${x} ${y}) rotate(${ang})`); svg.appendChild(g); CUR.els.add(g); return g;
}
/* standard heading block. returns {kick,title,sub} */
function head(S, kicker, title, o = {}) {
  const x = o.x ?? 96, y = o.y ?? 150, w = o.w ?? 1100, fs = o.fs ?? 74;
  const kick = txt(x, y, w, 'kick', kicker);
  S.show(kick, .1, { y: 16, d: .6 });
  const t = txt(x, y + 52, w, 'h1', '', `font-size:${fs}px;`);
  S.words(t, title, .25, .06);
  let sub = null;
  if (o.sub) { sub = txt(x, y + 52 + (o.subY ?? fs * 1.3 + 14), o.subW ?? w, 'p', '', o.subStyle || ''); S.words(sub, o.sub, .9, .045, { y: 18, d: .6 }); }
  if (o.tag) { const tg = h(`<div class="tag">${o.tag}</div>`); S.show(tg, .2, { y: -10, d: .5 }); }
  return { kick, t, sub };
}
/* pager for the 8 features */
function pager(S, n) { return;
  let s = '';
  for (let i = 1; i <= 8; i++) s += `<span style="display:inline-block;width:${i === n ? 46 : 14}px;height:14px;border-radius:7px;margin-left:10px;background:${i === n ? 'var(--gold)' : 'rgba(255,255,255,.22)'}"></span>`;
  const el = h(`<div class="abs" style="right:96px;top:62px;display:flex;align-items:center;font-size:26px;color:var(--mu);font-weight:500"><span style="margin-right:6px">จุดเด่น ${n}/8</span>${s}</div>`);
  S.show(el, .2, { y: -10, d: .5 });
}
/* avatar circle with icon */
function avatar(x, y, s, icon, color, bg) {
  const d = h(`<div class="abs" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:${bg || 'rgba(255,255,255,.08)'};border:2px solid ${color};"></div>`);
  I(icon, s * .22, s * .22, s * .56, color, d); return d;
}
function lineEl(S, x1, y1, x2, y2, color, w = 3, dashStyle = '') {
  const svg = svgLayer(); const p = svgPath(svg, `M${x1} ${y1}L${x2} ${y2}`, color, w, dashStyle); return { svg, p };
}
const ROLE = { red: '#e0405f', gold: '#f2c76e', teal: '#34c9a6', blue: '#3fa4ff', orange: '#ff8a1f', yellow: '#ffd23f' };
let _T0 = 0; // running timeline cursor
function nextStart(dur, overlap = .45) { const s = _T0; _T0 = s + dur - overlap; return s; }

// The narration manifest holds measured times for the recorded sentences.
const NARRATION_BY_SCENE = new Map();
for (const cue of window.NARR_SEGS || []) {
  if (!NARRATION_BY_SCENE.has(cue.scene)) NARRATION_BY_SCENE.set(cue.scene, []);
  NARRATION_BY_SCENE.get(cue.scene).push(cue);
}
function narrationFor(name) {
  return NARRATION_BY_SCENE.get(name) || [];
}
function narratedDuration(name, visualDuration) {
  const last = narrationFor(name).at(-1);
  return Number.isFinite(last?.duration) ? Math.max(visualDuration, last.t + last.duration + 1.1) : visualDuration;
}
