/* ===== S0 Title ===== */
(function () {
  const D = narratedDuration('title', 7.6); const S = scene('title', nextStart(D), D, 'red');
  const glow = h(`<div class="abs" style="left:-40px;top:130px;width:1000px;height:1000px;border-radius:50%;background:radial-gradient(circle,rgba(224,64,95,.35),transparent 62%)"></div>`);
  S.show(glow, .0, { y: 0, d: 1.6, e: 'out' });
  const r1 = h(`<div class="abs" style="left:150px;top:240px;width:660px;height:660px;border-radius:50%;border:2px dashed rgba(242,199,110,.42)"></div>`);
  const r2 = h(`<div class="abs" style="left:100px;top:190px;width:760px;height:760px;border-radius:50%;border:1.5px solid rgba(255,255,255,.14)"></div>`);
  S.show(r1, .1, { y: 0, s: .8, d: 1.2 }); S.show(r2, .25, { y: 0, s: .75, d: 1.3 });
  S.k(r1, [[0, { r: 0 }], [D, { r: 50 }]], 'lin'); S.k(r2, [[0, { r: 0 }], [D, { r: -30 }]], 'lin');
  const logo = h(`<img src="assets/thani-logo.png" class="abs" style="left:225px;top:263px;width:520px;height:563px;object-fit:contain">`);
  S.show(logo, .35, { y: 40, s: .86, d: 1.1 });
  S.f(lt => { logo.style.marginTop = (Math.sin(lt * 1.1) * 7).toFixed(2) + 'px'; document.querySelector('#hud .brand').style.opacity = clamp((lt - (D - 1.4)) / .8); });
  const t = txt(900, 290, 980, 'abs', '', 'font-weight:800;font-size:176px;line-height:1.25');
  S.words(t, 'ธานีพิทักษ์', .8, .12, { y: 40, d: .9, span: 'background:linear-gradient(180deg,#fff3d1,#f2c76e 70%,#c89232);-webkit-background-clip:text;color:transparent' });
  const s1 = txt(904, 520, 960, 'abs', '', 'font-weight:600;font-size:56px;line-height:1.35');
  S.words(s1, 'ระบบฐานข้อมูลกลางบุคคลเป้าหมาย', 1.9, .09, { y: 24 });
  const s2 = txt(904, 612, 960, 'p', 'ตำรวจภูธรภาค 4 · ใช้ข้อมูลร่วมกันทุกภาคี', 'font-size:38px');
  S.show(s2, 3.0, { y: 18 });
  const c1 = pill(904, 726, 330, 76, 'ธานีพิทักษ์', 'rgba(224,64,95,.18)', '#ff8fa6', 32, 'border:1.5px solid rgba(224,64,95,.55)');
  const c2 = pill(1256, 726, 420, 76, '+ Police Shield', 'rgba(63,164,255,.16)', '#8cc8ff', 32, 'border:1.5px solid rgba(63,164,255,.55)');
  S.show(c1, 3.7, { y: 20 }); S.show(c2, 3.95, { y: 20 });
})();

/* ===== S1 What is it (1.1) ===== */
(function () {
  const D = narratedDuration('what', 13.5); const S = scene('what', nextStart(D), D, 'red');
  head(S, 'ธานีพิทักษ์คืออะไร', 'ศูนย์ข้อมูลและเครื่องมือปฏิบัติงาน', {
    w: 1700, sub: 'ของตำรวจภูธรภาค 4 สำหรับติดตามบุคคลเป้าหมาย และประสานหลายฝ่ายในพื้นที่', subW: 1450, tag: 'ภาพรวมระบบ'
  });
  const items = [
    ['users', 'ทะเบียน', 'บุคคลเป้าหมายตามพื้นที่ สภ.', ROLE.red],
    ['home', 'ตรวจเยี่ยม', 'บันทึกผลการลงพื้นที่', ROLE.gold],
    ['clip', 'ประเมินความเสี่ยง', 'ผลตรวจเยี่ยมและรายงานล่าสุด', ROLE.orange],
    ['bell', 'ติดตามการดูแล', 'รายการที่ต้องติดตาม', ROLE.teal],
    ['search', 'รับเบาะแส', 'ประชาชนแจ้งผ่านเว็บหรือ QR', ROLE.blue],
    ['chart', 'สรุปผล', 'ผลงานตามพื้นที่และโครงการ', '#c79bff'],
  ];
  const line = h(`<div class="abs" style="left:110px;top:540px;width:1700px;height:4px;border-radius:2px;background:rgba(255,255,255,.12)"></div>`);
  S.k(line, [[1.6, { clip: 0 }], [3.2, { clip: 100 }]], 'io');
  const dot = h(`<div class="abs" style="left:100px;top:530px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 0 24px 6px rgba(242,199,110,.8)"></div>`);
  S.k(dot, [[2.2, { o: 0 }], [2.6, { o: 1 }], [9.2, { o: 1 }], [9.8, { o: 0 }]], 'out');
  const tiles = items.map((it, i) => {
    const x = 96 + i * 292, y = 590;
    const c = box(x, y, 262, 340);
    I(it[0], 81, 44, 100, it[3], c);
    h(`<div class="abs c" style="left:10px;top:172px;width:250px;font-weight:700;font-size:30px;white-space:nowrap;line-height:1.3">${it[1]}</div>`, c);
    h(`<div class="abs c" style="left:14px;top:232px;width:234px;font-weight:400;font-size:26px;line-height:1.4;color:var(--mu)">${it[2]}</div>`, c);
    S.show(c, 2.0 + i * .28, { y: 50, d: .8 });
    return { c, x, col: it[3] };
  });
  S.f(lt => {
    const px = 112 + clamp((lt - 2.2) / (9 - 2.2)) * (1700 - 24);
    dot.style.left = px.toFixed(1) + 'px';
    tiles.forEach((tl, i) => {
      const cx = tl.x + 131; const a = clamp(1 - Math.abs(px - cx) / 170);
      tl.c.style.borderColor = a > .02 ? tl.col : 'rgba(255,255,255,.13)';
      tl.c.style.boxShadow = `0 18px 50px rgba(0,0,0,.35), 0 0 ${(a * 50).toFixed(0)}px rgba(255,255,255,${(a * .22).toFixed(2)})`;
      tl.c.style.marginTop = (-a * 12).toFixed(1) + 'px';
    });
  });
  const foot = txt(96, 960, 1500, 'note', 'ข้อมูลชุดเดียวกัน · แต่ละภาคีเห็นตามสิทธิ์ของตนเอง');
  S.show(foot, 10.2, { y: 14 });
})();

/* ===== S2 Central database (1.2) ===== */
(function () {
  const D = narratedDuration('db', 20.5); const S = scene('db', nextStart(D), D, 'red');
  head(S, 'ฐานข้อมูลกลางบุคคลเป้าหมาย', 'ข้อมูลชุดเดียว|ใช้ร่วมกันทุกฝ่าย', { w: 700, fs: 68, tag: 'จุดเด่นหลัก' });
  // container
  const cont = h(`<div class="abs" style="left:790px;top:190px;width:1040px;height:760px;border-radius:44px;border:2px dashed rgba(242,199,110,.45);background:rgba(255,255,255,.025)"></div>`);
  S.show(cont, .5, { y: 0, s: .96, d: 1 });
  const dbIco = I('db', 826, 218, 58, ROLE.gold); S.show(dbIco, 1.0, { y: 10 });
  const dbLbl = txt(900, 222, 760, 'abs', 'ฐานข้อมูลกลาง ธานีพิทักษ์', 'font-weight:600;font-size:34px;color:var(--gold)'); S.show(dbLbl, 1.1, { y: 10 });
  const nodes = {
    use: { cx: 975, cy: 590, t: 'ผู้เสพ', ic: 'pill', c: ROLE.red },
    pat: { cx: 1310, cy: 345, t: 'ผู้ป่วยจิตเวช', ic: 'cross', c: ROLE.teal },
    dea: { cx: 1650, cy: 590, t: 'ผู้ค้า', ic: 'route', c: ROLE.orange },
    ex: { cx: 1310, cy: 835, t: 'บุคคลพ้นโทษ', ic: 'building', c: ROLE.blue },
  };
  const nEl = {}; let k = 0;
  for (const key in nodes) {
    const n = nodes[key], w = 330, hh = 118;
    const el = h(`<div class="abs" style="left:${n.cx - w / 2}px;top:${n.cy - hh / 2}px;width:${w}px;height:${hh}px;border-radius:30px;background:rgba(10,14,26,.9);border:2.5px solid ${n.c};display:flex;align-items:center;gap:16px;padding-left:24px;font-weight:700;font-size:33px;white-space:nowrap"></div>`);
    I(n.ic, 0, 0, 52, n.c, el).style.position = 'relative';
    el.appendChild(document.createTextNode(n.t));
    S.show(el, 1.5 + k * .3, { y: 24, d: .8 }); nEl[key] = el; k++;
  }
  const more = pill(1490, 222, 310, 52, 'บุคคลเฝ้าระวัง · อื่น ๆ', 'rgba(255,255,255,.07)', '#c3cbe0', 26, 'border:1.5px solid var(--bd)');
  S.show(more, 2.3, { y: 10 });
  // arrows
  const svg = svgLayer();
  const A = {
    a: ['M1090 530 Q1140 450 1200 410', ROLE.teal],
    b: ['M1146 590 L1478 590', ROLE.orange],
    c: ['M1630 652 Q1590 740 1440 788', ROLE.blue],
    d: ['M1150 830 Q1030 800 990 654', ROLE.red],
    e: ['M1470 880 Q1780 905 1745 654', ROLE.orange],
  };
  const timing = { a: 5.6, b: 8.3, c: 10.9, d: 13.7, e: 14.4 };
  const aEl = {};
  for (const key in A) {
    const p = svgPath(svg, A[key][0], A[key][1], 5, 'opacity:.95');
    const t0 = timing[key];
    S.k(p, [[t0, { dash: 0 }], [t0 + 1.0, { dash: 1 }]], 'io'); aEl[key] = p;
  }
  // token
  const tok = h(`<div class="abs" style="left:0;top:0;width:64px;height:64px;border-radius:50%;background:#fff;box-shadow:0 0 36px 10px rgba(242,199,110,.75);display:flex;align-items:center;justify-content:center;color:#7d1f3a"></div>`);
  I('user', 0, 0, 36, '#7d1f3a', tok).style.position = 'relative';
  const P = k => [nodes[k].cx, nodes[k].cy];
  const legs = [[5.6, 6.7, 'use', 'pat'], [7.0, 7.9, 'pat', 'use'], [8.3, 9.5, 'use', 'dea'], [10.9, 12.1, 'dea', 'ex'], [13.7, 14.9, 'ex', 'use']];
  S.k(tok, [[1.8, { o: 0 }], [2.4, { o: 1 }]], 'out');
  S.f(lt => {
    let pos = P('use');
    for (const [a, b, f, tt] of legs) { if (lt >= a) { const p = EASE.io(clamp((lt - a) / (b - a))); const q = P(f), r = P(tt); pos = [lerp(q[0], r[0], p), lerp(q[1], r[1], p)]; } }
    let off = -80; for (const [a, b] of legs) { if (lt >= a && lt <= b) off = -80 * (1 - Math.sin(Math.PI * clamp((lt - a) / (b - a)))); }
    const bob = Math.sin(lt * 5) * 3;
    tok.style.left = (pos[0] - 32) + 'px'; tok.style.top = (pos[1] - 32 + bob + off) + 'px';
  });
  // captions
  const caps = [
    [3.0, 'เริ่มต้นเป็น <b class="red">ผู้เสพ</b>'],
    [5.6, 'อาจกลายเป็น <b class="teal">ผู้ป่วย</b>'],
    [8.3, 'หรือกลายเป็น <b class="orange">ผู้ค้า</b>'],
    [10.9, 'เมื่อพ้นโทษ ก็ยังอยู่ในระบบ <b style="color:var(--blue)">บุคคลพ้นโทษ</b>'],
    [13.6, 'และอาจกลับมาเป็น<b class="red">ผู้เสพ</b>หรือ<b class="orange">ผู้ค้า</b>อีกครั้ง'],
  ];
  caps.forEach(([t0, html], i) => {
    const c = txt(96, 560, 640, 'abs', html, 'font-size:44px;font-weight:500;line-height:1.5');
    const t1 = i < caps.length - 1 ? caps[i + 1][0] - .1 : 16.0;
    S.show(c, t0, { y: 24 }); S.hide(c, t1, .4, { y: -18 });
  });
  const fin = box(96, 700, 640, 220, 'border-color:rgba(242,199,110,.6);background:linear-gradient(180deg,rgba(242,199,110,.16),rgba(242,199,110,.05))');
  const finT = h(`<div class="abs" style="left:30px;top:28px;width:580px;font-size:40px;font-weight:700;line-height:1.4">ติดตามบุคคลเดียวกัน<br>ได้ตลอดเส้นทาง</div>`, fin);
  h(`<div class="abs" style="left:30px;top:148px;width:580px;font-size:27px;color:var(--mu)">ไม่ต้องเริ่มใหม่ เมื่อสถานะบุคคลเปลี่ยน</div>`, fin);
  S.show(fin, 16.4, { y: 30 });
  // highlight all arrows end
  S.f(lt => { const g = clamp((lt - 16.4) / .6); Object.values(aEl).forEach(p => { p.style.filter = g > 0 ? `drop-shadow(0 0 ${(8 * g).toFixed(1)}px rgba(242,199,110,.9))` : 'none'; }); });
})();

/* ===== S3 Features intro ===== */
(function () {
  const D = narratedDuration('feat-intro', 5.2); const S = scene('feat-intro', nextStart(D), D, 'red');
  head(S, 'จุดเด่นของระบบ', 'จุดเด่นของธานีพิทักษ์', { w: 1700, tag: 'จุดเด่น' });
  const names = [
    ['map', 'แบ่งสิทธิ์ตามพื้นที่', 'pin'], ['roles', 'แบ่งสิทธิ์ตามหน้าที่ 6 ประเภท', 'users'], ['rel', 'ญาติรายงานอาการประจำวัน', 'phone'], ['share', 'แชร์ข้อมูล ช่วยกันดูแล', 'link'],
    ['case', 'เก็บข้อมูลคดี และสรุปผู้บริหาร', 'chart'], ['proj', 'ขับเคลื่อนโครงการพิเศษ', 'flag'], ['api', 'เชื่อมต่อระบบอื่นผ่าน API', 'plug'], ['cus', 'ปรับแต่งตามความต้องการ', 'gear'],
  ];
  const cols = [ROLE.red, ROLE.gold, ROLE.teal, ROLE.blue, ROLE.orange, '#c79bff', ROLE.teal, ROLE.gold];
  names.forEach((n, i) => {
    const x = 96 + (i % 4) * 440, y = 400 + Math.floor(i / 4) * 290;
    const c = box(x, y, 410, 262);
    I(n[2], 28, 28, 76, cols[i], c);
    h(`<div class="abs" style="left:28px;top:128px;width:360px;font-weight:600;font-size:34px;line-height:1.35">${n[1]}</div>`, c);
    S.show(c, 1.0 + i * .22, { y: 40, d: .8 });
  });
})();
