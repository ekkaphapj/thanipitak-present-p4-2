/* ===== F1 area ===== */
(function () {
  const D = narratedDuration('f1', 7.4); const S = scene('f1', nextStart(D), D, 'red');
  head(S, 'จุดเด่น', 'แบ่งสิทธิ์ตามพื้นที่', { w: 800, fs: 66, sub: 'เจ้าหน้าที่เห็นเฉพาะข้อมูลในพื้นที่ของตน และ อสม. เห็นเฉพาะผู้ป่วยที่ตนดูแล', subW: 780, subY: 110 });
  pager(S, 1);
  const cells = [], gx = 950, gy = 280, cs = 112, gp = 14;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
    const el = h(`<div class="abs" style="left:${gx + c * (cs + gp)}px;top:${gy + r * (cs + gp)}px;width:${cs}px;height:${cs}px;border-radius:22px;border:2px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04)"></div>`);
    I('user', 34, 34, 44, '#fff', el).style.opacity = 0; cells.push({ el, r, c, ic: el.firstChild });
    S.show(el, .6 + (r + c) * .06, { y: 20, d: .6 });
  }
  const A = (r, c) => c <= 2 && r <= 2, B = (r, c) => c >= 5 && r >= 3;
  const la = pill(950, 218, 520, 50, 'ตำรวจ สภ. เห็นเฉพาะพื้นที่ของตน', 'rgba(224,64,95,.18)', '#ff9bb0', 26, 'border:1.5px solid rgba(224,64,95,.6)');
  const lb = pill(1330, 912, 490, 50, 'อสม. เห็นเฉพาะผู้ป่วยที่ตนดูแล', 'rgba(52,201,166,.16)', '#7ee6cd', 26, 'border:1.5px solid rgba(52,201,166,.6)');
  S.k(la, [[2.2, { o: 0, y: 10 }], [2.7, { o: 1, y: 0 }], [4.5, { o: 1 }], [5.0, { o: 0 }]], 'out');
  S.k(lb, [[4.7, { o: 0, y: 10 }], [5.2, { o: 1, y: 0 }]], 'out');
  S.f(lt => {
    const a = clamp((lt - 2.2) / .5) - clamp((lt - 4.5) / .5), b = clamp((lt - 4.8) / .5);
    cells.forEach(({ el, r, c, ic }) => {
      let v = 0, col = '224,64,95';
      if (A(r, c)) v = a; if (B(r, c)) { v = b; col = '52,201,166'; }
      el.style.background = v > 0 ? `rgba(${col},${(.08 + .22 * v).toFixed(3)})` : 'rgba(255,255,255,.04)';
      el.style.borderColor = v > 0 ? `rgba(${col},${(.2 + .7 * v).toFixed(3)})` : 'rgba(255,255,255,.1)';
      ic.style.opacity = (v * .95).toFixed(3); ic.style.color = `rgb(${col})`;
      el.style.filter = v > 0 ? 'none' : `blur(${((a > 0 || b > 0) ? 1.4 : 0)}px)`;
    });
  });
})();

/* ===== F2 roles ===== */
(function () {
  const D = narratedDuration('f2', 9.4); const S = scene('f2', nextStart(D), D, 'red');
  head(S, 'จุดเด่น', 'แบ่งสิทธิ์ตามหน้าที่', { w: 800, fs: 66, sub: 'เจ้าหน้าที่ภาคี 6 ประเภท แต่ละประเภทมีแบบฟอร์มและรูปแบบการทำงานของตนเอง', subW: 780, subY: 110 });
  pager(S, 2);
  const roles = [
    ['cross', 'สาธารณสุข', 'แพทย์ · พยาบาล', ROLE.teal], ['building', 'ปกครอง', 'ปลัดอำเภอ', ROLE.gold], ['flag', 'ท้องถิ่น', 'อบต.', ROLE.blue],
    ['user', 'อสม.', 'อาสาสมัครสาธารณสุข', ROLE.orange], ['home', 'กำนัน/ผู้ใหญ่บ้าน', 'ผู้นำชุมชน', ROLE.red], ['grid', 'อื่น ๆ', 'ตามภารกิจ', '#c79bff'],
  ];
  const cards = roles.map((r, i) => {
    const x = 930 + (i % 3) * 307, y = 250 + Math.floor(i / 3) * 255;
    const c = box(x, y, 285, 235);
    I(r[0], 28, 26, 64, r[3], c);
    h(`<div class="abs" style="left:28px;top:104px;width:260px;font-weight:700;font-size:30px;line-height:1.3;white-space:nowrap">${r[1]}</div>`, c);
    h(`<div class="abs" style="left:28px;top:154px;width:240px;font-size:25px;color:var(--mu);line-height:1.35">${r[2]}</div>`, c);
    S.show(c, .8 + i * .22, { y: 40 }); return { c, col: r[3] };
  });
  const c1 = box(930, 780, 440, 170, 'border-color:rgba(52,201,166,.7);background:rgba(52,201,166,.12)');
  h(`<div class="abs" style="left:26px;top:20px;font-weight:700;font-size:30px;color:var(--teal)">สาธารณสุข</div><div class="abs" style="left:26px;top:66px;width:390px;font-size:28px;line-height:1.4">แบบฟอร์มแพทย์ <b>OAS</b><br><span style="color:var(--mu)">ใช้ตรวจเยี่ยมและประเมินผู้ป่วย</span></div>`, c1);
  const c2 = box(1390, 780, 440, 170, 'border-color:rgba(255,138,31,.7);background:rgba(255,138,31,.12)');
  h(`<div class="abs" style="left:26px;top:20px;font-weight:700;font-size:30px;color:var(--orange)">อสม.</div><div class="abs" style="left:26px;top:66px;width:390px;font-size:28px;line-height:1.4">แบบฟอร์ม <b>SMI-V Scan</b><br><span style="color:var(--mu)">เหมาะกับงานเยี่ยมบ้านของ อสม.</span></div>`, c2);
  S.show(c1, 4.4, { y: 30 }); S.show(c2, 6.4, { y: 30 });
  S.f(lt => {
    const a = clamp((lt - 4.4) / .4), b = clamp((lt - 6.4) / .4);
    cards[0].c.style.borderColor = a > 0 ? cards[0].col : 'rgba(255,255,255,.13)';
    cards[3].c.style.borderColor = b > 0 ? cards[3].col : 'rgba(255,255,255,.13)';
  });
})();

/* ===== F3 relatives ===== */
(function () {
  const D = narratedDuration('f3', 8.6); const S = scene('f3', nextStart(D), D, 'red');
  head(S, 'จุดเด่น', 'ญาติรายงานอาการ|ประจำวัน', { w: 800, fs: 64, sub: 'ระบบถามคำถามง่าย ๆ ตามหลัก SMI-V ให้ญาติรายงานอาการผู้ป่วยทุกวัน', subW: 780, subY: 200 });
  pager(S, 3);
  const ph = h(`<div class="abs" style="left:940px;top:215px;width:340px;height:700px;border-radius:56px;border:4px solid rgba(255,255,255,.35);background:linear-gradient(180deg,#141a2c,#0b0f1c);box-shadow:0 30px 80px rgba(0,0,0,.5)"></div>`);
  h(`<div class="abs c" style="left:0;top:34px;width:332px;font-weight:700;font-size:27px">รายงานอาการประจำวัน</div>`, ph);
  h(`<div class="abs" style="left:28px;top:100px;width:280px;font-size:24px;color:var(--mu)">วันนี้อาการเป็นอย่างไร</div>`, ph);
  const ok = h(`<div class="pill" style="left:28px;top:142px;width:130px;height:60px;font-size:25px;background:rgba(255,255,255,.07);border:1.5px solid var(--bd)">ปกติ</div>`, ph);
  const bad = h(`<div class="pill" style="left:172px;top:142px;width:136px;height:60px;font-size:25px;background:rgba(255,255,255,.07);border:1.5px solid var(--bd)">ผิดปกติ</div>`, ph);
  h(`<div class="abs" style="left:28px;top:246px;width:280px;font-size:24px;color:var(--mu)">กินยาตามกำหนดหรือไม่</div>`, ph);
  h(`<div class="pill" style="left:28px;top:288px;width:130px;height:60px;font-size:25px;background:rgba(52,201,166,.22);border:1.5px solid var(--teal);color:#7ee6cd">กินแล้ว</div>`, ph);
  h(`<div class="pill" style="left:172px;top:288px;width:136px;height:60px;font-size:25px;background:rgba(255,255,255,.07);border:1.5px solid var(--bd)">ยังไม่กิน</div>`, ph);
  h(`<div class="abs" style="left:28px;top:392px;width:280px;font-size:24px;color:var(--mu)">นอนหลับเป็นอย่างไร</div>`, ph);
  h(`<div class="pill" style="left:28px;top:434px;width:130px;height:60px;font-size:25px;background:rgba(255,255,255,.07);border:1.5px solid var(--bd)">หลับดี</div>`, ph);
  h(`<div class="pill" style="left:172px;top:434px;width:136px;height:60px;font-size:25px;background:rgba(255,255,255,.07);border:1.5px solid var(--bd)">หลับยาก</div>`, ph);
  const btn = h(`<div class="pill" style="left:28px;top:560px;width:280px;height:80px;font-size:30px;background:linear-gradient(180deg,#f7d58c,#e0ac4a);color:#3b2a08">ส่งรายงาน</div>`, ph);
  const sample = txt(930, 935, 360, 'note c', 'ตัวอย่างหน้าจอ · ข้อมูลจำลอง');
  S.show(ph, .7, { y: 60, d: .9 }); S.show(sample, 1.2, { y: 8 });
  S.f(lt => {
    const sel = clamp((lt - 2.4) / .3);
    bad.style.background = sel > 0 ? 'rgba(224,64,95,.3)' : 'rgba(255,255,255,.07)'; bad.style.borderColor = sel > 0 ? 'var(--red)' : 'var(--bd)'; bad.style.color = sel > 0 ? '#ffb3c1' : '#fff';
    const pr = clamp((lt - 3.5) / .15) - clamp((lt - 3.65) / .25); btn.style.transform = `scale(${(1 - .07 * pr).toFixed(3)})`;
  });
  // outcome cards
  const oa = box(1380, 250, 450, 210, 'border-color:rgba(224,64,95,.7);background:rgba(224,64,95,.12)');
  I('alert', 28, 28, 56, ROLE.red, oa);
  h(`<div class="abs" style="left:104px;top:26px;width:330px;font-weight:700;font-size:34px;line-height:1.3">รายงานผิดปกติ</div><div class="abs" style="left:28px;top:112px;width:400px;font-size:28px;color:var(--mu);line-height:1.4">ระบบแจ้งเตือนผู้ที่เกี่ยวข้อง<br>อัตโนมัติทันที</div>`, oa);
  const ob = box(1380, 490, 450, 210, 'border-color:rgba(255,138,31,.7);background:rgba(255,138,31,.12)');
  I('clock', 28, 28, 56, ROLE.orange, ob);
  h(`<div class="abs" style="left:104px;top:26px;width:330px;font-weight:700;font-size:34px;line-height:1.3">ขาดรายงานเกินกำหนด</div><div class="abs" style="left:28px;top:112px;width:400px;font-size:28px;color:var(--mu);line-height:1.4">ระบบเตือนให้ติดตาม<br>ก่อนอาการลุกลาม</div>`, ob);
  const svg = svgLayer();
  const p1 = svgPath(svg, 'M1290 520 C1330 520 1330 355 1372 355', ROLE.gold, 5);
  const p2 = svgPath(svg, 'M1290 560 C1330 560 1330 595 1372 595', ROLE.gold, 5);
  S.k(p1, [[3.8, { dash: 0 }], [4.5, { dash: 1 }]], 'io'); S.k(p2, [[5.6, { dash: 0 }], [6.3, { dash: 1 }]], 'io');
  S.show(oa, 4.4, { y: 30 }); S.show(ob, 6.2, { y: 30 });
  const rec = box(1380, 740, 450, 175);
  h(`<div class="abs" style="left:28px;top:20px;font-weight:600;font-size:27px;color:var(--gold)">ผู้ที่เกี่ยวข้องได้รับการเตือน</div>`, rec);
  S.show(rec, 6.9, { y: 30 });
  // recipients: build inside rec manually
  [['shield', ROLE.red, 'ตำรวจ'], ['cross', ROLE.teal, 'สาธารณสุข'], ['home', ROLE.gold, 'ผู้นำชุมชน']].forEach((a, i) => {
    const d = h(`<div class="abs" style="left:${34 + i * 138}px;top:68px;width:84px;height:84px;border-radius:50%;border:2px solid ${a[1]};background:rgba(255,255,255,.06)"></div>`, rec);
    I(a[0], 20, 20, 44, a[1], d);
  });
})();

/* ===== F4 share ===== */
(function () {
  const D = narratedDuration('f4', 8.6); const S = scene('f4', nextStart(D), D, 'red');
  head(S, 'จุดเด่น', 'แชร์ข้อมูล|ช่วยกันดูแล', { w: 800, fs: 64, sub: 'ข้อมูลตรวจเยี่ยมและรายงานจากทุกฝ่ายถูกประมวลผลร่วมกัน เมื่อมีความเสี่ยงจะเตือนผู้เกี่ยวข้องอัตโนมัติ', subW: 780, subY: 200 });
  pager(S, 4);
  const src = [['shield', 'ตำรวจ', 'ตรวจเยี่ยม', ROLE.red], ['cross', 'หน่วยงานภาคี', 'รายงานผลดูแล', ROLE.teal], ['users', 'ภาคประชาชน', 'รายงานอาการ · เบาะแส', ROLE.gold]];
  const svg = svgLayer(); const lines = [];
  src.forEach((s, i) => {
    const y = 250 + i * 190;
    const c = box(940, y, 330, 160);
    I(s[0], 24, 24, 58, s[3], c);
    h(`<div class="abs" style="left:100px;top:22px;width:220px;font-weight:700;font-size:31px;white-space:nowrap">${s[1]}</div><div class="abs" style="left:100px;top:72px;width:220px;font-size:25px;color:var(--mu);line-height:1.35">${s[2]}</div>`, c);
    S.show(c, .8 + i * .3, { y: 36 });
    const p = svgPath(svg, `M1272 ${y + 80} C1330 ${y + 80} 1330 520 1388 520`, s[3], 4); S.k(p, [[2.0 + i * .35, { dash: 0 }], [2.7 + i * .35, { dash: 1 }]], 'io'); lines.push(p);
  });
  const core = h(`<div class="abs" style="left:1388px;top:410px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(242,199,110,.28),rgba(242,199,110,.06));border:2.5px solid var(--gold)"></div>`);
  const gear = I('gear', 60, 60, 100, ROLE.gold, core);
  const cl = txt(1350, 650, 300, 'abs c', 'ประมวลผล<br>ความเสี่ยง', 'font-weight:700;font-size:31px;line-height:1.3');
  S.show(core, 1.5, { y: 0, s: .6, d: .9 }); S.show(cl, 2.2, { y: 14 });
  S.f(lt => { gear.style.transform = `rotate(${(lt * 40).toFixed(1)}deg)`; });
  const out = box(1650, 250, 180, 520, 'border-color:rgba(224,64,95,.7);background:rgba(224,64,95,.1)');
  I('bell', 52, 28, 76, ROLE.red, out);
  h(`<div class="abs c" style="left:0;top:124px;width:180px;font-weight:700;font-size:28px;line-height:1.3">เตือน<br>ผู้ที่เกี่ยวข้อง</div>`, out);
  [['shield', ROLE.red], ['cross', ROLE.teal], ['building', ROLE.gold], ['home', ROLE.blue]].forEach((a, i) => {
    const d = h(`<div class="abs" style="left:${i % 2 ? 98 : 20}px;top:${240 + Math.floor(i / 2) * 120}px;width:70px;height:70px;border-radius:50%;border:2px solid ${a[1]};background:rgba(255,255,255,.06)"></div>`, out);
    I(a[0], 16, 16, 38, a[1], d); S.show(d, 4.3 + i * .25, { y: 10, s: .6, d: .6 });
  });
  const po = svgPath(svg, 'M1610 520 L1642 520', ROLE.red, 5); S.k(po, [[3.6, { dash: 0 }], [3.9, { dash: 1 }]], 'io');
  S.show(out, 3.5, { y: 30 });
  const fin = box(940, 800, 890, 140, 'border-color:rgba(242,199,110,.6);background:rgba(242,199,110,.1)');
  h(`<div class="abs c" style="left:0;top:36px;width:890px;font-weight:700;font-size:38px">ทุกฝ่ายช่วยกันดูแล ส่งเสริมให้ชุมชนมีส่วนร่วม</div>`, fin);
  S.show(fin, 5.8, { y: 30 });
})();

/* ===== F5 case + executive ===== */
(function () {
  const D = narratedDuration('f5', 7.6); const S = scene('f5', nextStart(D), D, 'red');
  head(S, 'จุดเด่น', 'เก็บข้อมูลคดี|และสรุปสำหรับผู้บริหาร', { w: 800, fs: 62, sub: 'จัดเก็บการดำเนินคดีเป็นข้อมูลต่อเนื่อง และสรุปได้ตามรูปแบบที่ผู้บริหารต้องการ', subW: 780, subY: 200 });
  pager(S, 5);
  const st = [['search', 'เบาะแส', ROLE.gold], ['clip', 'ตรวจสอบ', ROLE.blue], ['scale', 'ดำเนินคดี', ROLE.red]];
  st.forEach((s, i) => {
    const c = box(940 + i * 310, 240, 270, 150);
    I(s[0], 24, 40, 64, s[2], c);
    h(`<div class="abs" style="left:100px;top:52px;width:160px;font-weight:700;font-size:32px;white-space:nowrap">${s[1]}</div>`, c);
    S.show(c, .8 + i * .35, { y: 34 });
    if (i < 2) { const a = I('arrow', 940 + i * 310 + 272, 296, 36, '#8d97ae'); S.show(a, 1.1 + i * .35, { x: -10, y: 0, d: .5 }); }
  });
  const lab = txt(940, 405, 890, 'note', 'ทะเบียนคดี · ค้นหาและดูสถานะคดีตามสิทธิ์');
  S.show(lab, 2.0, { y: 8 });
  const dash = box(940, 470, 890, 470);
  ['ตามจังหวัด', 'ตามสถานี', 'ตามช่วงเวลา', 'ตามประเภท'].forEach((t, i) => {
    const p = pill(28 + i * 210, 24, 196, 52, t, 'rgba(255,255,255,.07)', '#c3cbe0', 24, 'border:1.5px solid var(--bd)');
    dash.appendChild(p); p.style.left = (28 + i * 210) + 'px'; p.style.top = '24px';
  });
  const kp = [[ROLE.red, 'ภาพรวม'], [ROLE.teal, 'ผลงาน'], [ROLE.gold, 'แนวโน้ม']];
  kp.forEach((k, i) => {
    const b = h(`<div class="abs" style="left:${28 + i * 290}px;top:104px;width:270px;height:110px;border-radius:20px;background:rgba(255,255,255,.05);border:1.5px solid var(--bd)"></div>`, dash);
    h(`<div class="abs" style="left:22px;top:16px;font-size:24px;color:var(--mu)">${k[1]}</div><div class="abs" style="left:22px;top:54px;width:150px;height:26px;border-radius:13px;background:${k[0]};opacity:.85"></div>`, b);
  });
  const bars = [];
  for (let i = 0; i < 12; i++) {
    const hh = 60 + ((i * 53) % 150);
    const b = h(`<div class="abs" style="left:${40 + i * 70}px;top:${420 - hh}px;width:46px;height:${hh}px;border-radius:10px 10px 4px 4px;background:linear-gradient(180deg,${i % 3 == 0 ? ROLE.gold : 'rgba(224,64,95,.9)'},rgba(224,64,95,.25));transform-origin:50% 100%"></div>`, dash);
    S.k(b, [[3.0 + i * .12, { sy: 0.02 }], [3.8 + i * .12, { sy: 1 }]], 'spr'); bars.push(b);
  }
  S.show(dash, 2.4, { y: 40 });
  const smp = txt(940, 950, 890, 'note', 'ตัวอย่างรูปแบบสรุป · ข้อมูลจำลอง');
  S.show(smp, 3.0, { y: 6 });
})();

/* ===== F6 special projects ===== */
(function () {
  const D = narratedDuration('f6', 7.4); const S = scene('f6', nextStart(D), D, 'red');
  head(S, 'จุดเด่น', 'ขับเคลื่อนโครงการพิเศษ|ได้ทันที', { w: 800, fs: 62, sub: 'ใช้ฐานข้อมูลและโครงสร้างระบบที่ผู้ใช้คุ้นเคยอยู่แล้ว เช่น โครงการ 1 สภ. 1 ตำบล ของ ภ.4', subW: 780, subY: 200 });
  pager(S, 6);
  const base = box(950, 760, 880, 150, 'border-color:rgba(242,199,110,.7);background:linear-gradient(180deg,rgba(242,199,110,.2),rgba(242,199,110,.06))');
  I('db', 36, 40, 70, ROLE.gold, base);
  h(`<div class="abs" style="left:132px;top:30px;width:720px;font-weight:700;font-size:38px">ธานีพิทักษ์</div><div class="abs" style="left:132px;top:84px;width:720px;font-size:27px;color:var(--mu)">โครงสร้างระบบ + โครงสร้างข้อมูลที่ใช้งานอยู่แล้ว</div>`, base);
  S.show(base, .8, { y: 30 });
  const mods = [
    ['flag', '1 สภ. 1 ตำบล · ภ.4', ROLE.red, 575, 'solid', 2.0],
    ['home', 'ร้อยเอ็ด · 1 หมู่บ้าน 1 ตำรวจ', ROLE.teal, 400, 'solid', 3.3],
    ['plug', 'โครงการพิเศษอื่นในอนาคต', '#c79bff', 240, 'dashed', 4.6],
  ];
  mods.forEach(m => {
    const el = h(`<div class="abs" style="left:950px;top:${m[3]}px;width:880px;height:${m[3] === 240 ? 130 : 150}px;border-radius:30px;border:2.5px ${m[4]} ${m[2]};background:rgba(255,255,255,.05)"></div>`);
    I(m[0], 36, 34, 64, m[2], el);
    h(`<div class="abs" style="left:132px;top:34px;width:720px;font-weight:700;font-size:36px;white-space:nowrap">${m[1]}</div>`, el);
    S.show(el, m[5], { y: -150 + (m[3] - 240) * -0.1, d: .9 });
  });
  const tg = txt(950, 205, 880, 'note', 'ต่อยอดเป็นโมดูลโครงการ โดยไม่ต้องสร้างระบบใหม่');
  S.show(tg, 5.4, { y: 8 });
})();

/* ===== F7 API ===== */
(function () {
  const D = narratedDuration('f7', 6.8); const S = scene('f7', nextStart(D), D, 'red');
  head(S, 'จุดเด่น', 'เชื่อมต่อระบบอื่น|ผ่าน API', { w: 800, fs: 64, sub: 'รองรับการเชื่อมต่อกับระบบอื่นในอนาคต โดยไม่ต้องรื้อระบบเดิม', subW: 780, subY: 200 });
  pager(S, 7);
  const cx = 1385, cy = 590;
  const nodes = [
    [1060, 330, 'Police Shield', 'เชื่อมแล้ว · Shield API', 'shield', ROLE.blue, 'solid'],
    [1710, 330, 'ระบบอื่น', 'ในอนาคต', 'globe', '#8d97ae', 'dashed'],
    [1060, 850, 'ระบบอื่น', 'ในอนาคต', 'server', '#8d97ae', 'dashed'],
    [1710, 850, 'ระบบอื่น', 'ในอนาคต', 'building', '#8d97ae', 'dashed'],
  ];
  const svg = svgLayer();
  nodes.forEach((n, i) => {
    const p = svgPath(svg, `M${cx} ${cy} L${n[0]} ${n[1]}`, n[5], 4, n[6] === 'dashed' ? 'stroke-dasharray:12 12' : '');
    if (n[6] === 'solid') S.k(p, [[1.6, { dash: 0 }], [2.4, { dash: 1 }]], 'io'); else S.k(p, [[2.2 + i * .3, { o: 0 }], [2.8 + i * .3, { o: 1 }]], 'out');
  });
  nodes.forEach((n, i) => {
    const c = h(`<div class="abs" style="left:${n[0] - 150}px;top:${n[1] - 70}px;width:300px;height:140px;border-radius:28px;background:rgba(10,14,26,.92);border:2.5px ${n[6]} ${n[5]}"></div>`);
    if (n[2] === 'Police Shield') h(`<img src="assets/logo-sos.png" class="abs" style="left:12px;top:30px;width:76px;height:76px;object-fit:contain">`, c); else I(n[4], 22, 36, 58, n[5], c);
    h(`<div class="abs" style="left:92px;top:26px;width:200px;font-weight:700;font-size:30px;white-space:nowrap">${n[2]}</div><div class="abs" style="left:92px;top:72px;width:200px;font-size:23px;color:var(--mu);line-height:1.3">${n[3]}</div>`, c);
    S.show(c, 1.2 + i * .35, { y: 30, d: .8 });
  });
  const hub = h(`<div class="abs" style="left:${cx - 120}px;top:${cy - 120}px;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,rgba(224,64,95,.35),rgba(10,14,26,.95) 70%);border:3px solid var(--red)"></div>`);
  h(`<img src="assets/thani-logo.png" class="abs" style="left:40px;top:34px;width:160px;height:172px;object-fit:contain">`, hub);
  S.show(hub, .6, { y: 0, s: .6, d: .9 });
  const api = pill(cx - 55, cy + 150, 110, 52, 'API', 'rgba(242,199,110,.18)', '#f2c76e', 28, 'border:1.5px solid rgba(242,199,110,.6)');
  S.show(api, 2.6, { y: 10 });
})();

/* ===== F8 customization ===== */
(function () {
  const D = narratedDuration('f8', 6.6); const S = scene('f8', nextStart(D), D, 'red');
  head(S, 'จุดเด่น', 'ปรับแต่งตามความ|ต้องการของผู้ใช้', { w: 800, fs: 62, sub: 'รองรับการปรับปรุงและเพิ่มฟังก์ชันตามความต้องการในอนาคต', subW: 780, subY: 200 });
  pager(S, 8);
  const bl = [['clip', 'แบบฟอร์ม', ROLE.teal], ['doc', 'รายงาน', ROLE.gold], ['bell', 'แจ้งเตือน', ROLE.red], ['pin', 'แผนที่', ROLE.blue], ['key', 'สิทธิ์ผู้ใช้', ROLE.orange], ['chart', 'Dashboard', '#c79bff']];
  const L1 = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]];
  const L2 = [[2, 1], [0, 0], [1, 1], [1, 0], [2, 0], [0, 1]];
  const els = bl.map((b, i) => {
    const e = h(`<div class="abs" style="left:950px;top:280px;width:272px;height:230px;border-radius:30px;background:rgba(255,255,255,.06);border:2.5px solid ${b[2]}"></div>`);
    I(b[0], 28, 30, 68, b[2], e);
    h(`<div class="abs" style="left:28px;top:132px;width:220px;font-weight:700;font-size:33px;white-space:nowrap">${b[1]}</div>`, e);
    const pos = L => [950 + L[i][0] * 300, 280 + L[i][1] * 256];
    const a = pos(L1), c = pos(L2);
    S.k(e, [[.7 + i * .15, { x: 0, y: 40, o: 0 }], [1.4 + i * .15, { x: a[0] - 950, y: a[1] - 280, o: 1 }]], 'spr');
    S.k(e, [[3.2 + i * .1, { x: a[0] - 950, y: a[1] - 280 }], [4.1 + i * .1, { x: c[0] - 950, y: c[1] - 280 }]], 'spr');
    return e;
  });
  const nw = h(`<div class="abs" style="left:950px;top:792px;width:872px;height:130px;border-radius:30px;border:2.5px dashed ${ROLE.gold};background:rgba(242,199,110,.08);display:flex;align-items:center;justify-content:center;gap:18px;font-weight:700;font-size:36px;color:var(--gold)"></div>`);
  I('plug', 0, 0, 56, ROLE.gold, nw).style.position = 'relative'; nw.appendChild(document.createTextNode('+ ฟังก์ชันใหม่ตามความต้องการ'));
  S.show(nw, 4.8, { y: 40 });
})();

/* ===== Security (1.4) ===== */
(function () {
  const D = narratedDuration('sec', 9.4); const S = scene('sec', nextStart(D), D, 'teal');
  head(S, 'ความปลอดภัยของระบบ', 'ปลอดภัย ตรวจสอบย้อนหลังได้', { w: 1700, tag: 'ความปลอดภัย' });
  const cards = [
    ['lock', 'รหัสผ่านเข้าถึงข้อมูล', 'ผู้ใช้เข้าระบบด้วยรหัสผ่าน และเห็นข้อมูลตามสิทธิ์ของตน', ROLE.gold],
    ['list', 'บันทึกการใช้งาน (Log)', 'ทุกการใช้งานถูกบันทึกไว้ สามารถตรวจสอบย้อนหลังได้', ROLE.blue],
    ['server', 'Server ระดับสากล', 'เก็บข้อมูลบน Server ที่ได้มาตรฐานระดับนานาชาติ ทั้งความเสถียรและความปลอดภัยทางไซเบอร์', ROLE.teal],
  ];
  const mini = [];
  cards.forEach((c, i) => {
    const x = 96 + i * 594, bx = box(x, 330, 540, 600);
    I(c[0], 40, 40, 96, c[3], bx);
    h(`<div class="abs" style="left:40px;top:164px;width:470px;font-weight:700;font-size:40px;line-height:1.3">${c[1]}</div><div class="abs" style="left:40px;top:226px;width:470px;font-size:28px;color:var(--mu);line-height:1.5">${c[2]}</div>`, bx);
    S.show(bx, .9 + i * .35, { y: 50, d: .9 }); mini.push(bx);
  });
  // card1: password dots
  const dots = h(`<div class="abs" style="left:40px;top:480px;width:460px;height:80px;border-radius:20px;border:2px solid var(--bd);background:rgba(0,0,0,.25);font-size:44px;letter-spacing:.35em;padding-left:30px;line-height:80px;color:var(--gold)"></div>`, mini[0]);
  // card2: log rows
  const rows = [];
  for (let i = 0; i < 4; i++) { const r = h(`<div class="abs" style="left:40px;top:${440 + i * 36}px;width:${460 - i * 40}px;height:20px;border-radius:10px;background:rgba(63,164,255,${.5 - i * .08})"></div>`, mini[1]); S.show(r, 3.0 + i * .4, { y: 10, d: .4 }); rows.push(r); }
  // card3: status chips
  const c1 = pill(40, 470, 210, 60, '✓ เสถียร', 'rgba(52,201,166,.18)', '#7ee6cd', 28, 'border:1.5px solid rgba(52,201,166,.6)');
  const c2 = pill(270, 470, 230, 60, '✓ ปลอดภัย', 'rgba(52,201,166,.18)', '#7ee6cd', 28, 'border:1.5px solid rgba(52,201,166,.6)');
  mini[2].appendChild(c1); mini[2].appendChild(c2); c1.style.left = '40px'; c1.style.top = '480px'; c2.style.left = '270px'; c2.style.top = '480px';
  S.show(c1, 3.4, { y: 12 }); S.show(c2, 3.8, { y: 12 });
  S.f(lt => { const n = Math.floor(clamp((lt - 2.2) / 1.6) * 6.999); dots.textContent = '●'.repeat(n); });
})();

/* ===== Tips (1.5) ===== */
(function () {
  const D = narratedDuration('tip', 16.5); const S = scene('tip', nextStart(D), D, 'blue');
  head(S, 'ระบบแจ้งเบาะแสยาเสพติด', 'แจ้งเบาะแสผ่านธานีพิทักษ์', { w: 1700, fs: 66, tag: 'เบาะแส' });
  const cd = [
    ['user', 'ผู้แจ้ง', 'ผู้ดูแลผู้ป่วย หรือประชาชนทั่วไป', ROLE.gold, 'ไม่ต้องมีบัญชี · สแกน QR หรือเปิดเว็บ'],
    ['doc', 'กรอกข้อมูล', 'พฤติการณ์ · พิกัด · ช่วงเวลาเกิดเหตุ · รูปถ่าย', ROLE.blue, 'แจ้งแบบนิรนาม หรือให้เจ้าหน้าที่ติดต่อกลับ'],
    ['db', 'ระบบจัดเก็บ', 'ออกเลขรับเรื่อง ประมวลผลและจัดเก็บอัตโนมัติ', ROLE.teal, 'เห็นได้เฉพาะพื้นที่ของตน'],
    ['shield', 'ตำรวจ', 'รับเรื่อง · ตรวจสอบหลักฐาน · บันทึกผล', ROLE.red, 'มีมูล หรือ ไม่มีมูล'],
  ];
  cd.forEach((c, i) => {
    const x = 96 + i * 440, bx = box(x, 330, 410, 420);
    I(c[0], 30, 28, 72, c[3], bx);
    h(`<div class="abs" style="left:30px;top:122px;width:350px;font-weight:700;font-size:38px;line-height:1.3">${c[1]}</div><div class="abs" style="left:30px;top:178px;width:350px;font-size:28px;color:var(--mu);line-height:1.5">${c[2]}</div>`, bx);
    h(`<div class="abs" style="left:30px;top:322px;width:350px;padding:12px 18px;border-radius:18px;background:rgba(255,255,255,.07);font-size:25px;line-height:1.4;color:${c[3]}">${c[4]}</div>`, bx);
    S.show(bx, 1.0 + i * 1.6, { y: 50, d: .9 });
    if (i < 3) { const a = I('arrow', x + 413, 520, 28, '#8d97ae'); S.show(a, 1.9 + i * 1.6, { x: -8, y: 0, d: .5 }); }
  });
  const stp = ['รอรับเรื่อง', 'กำลังดำเนินการ', 'เสร็จสิ้น'];
  const lab = txt(96, 800, 560, 'abs', 'ผู้แจ้งติดตามสถานะ<br>ด้วยเลขรับเรื่อง', 'font-weight:700;font-size:34px;line-height:1.4');
  S.show(lab, 8.0, { y: 20 });
  const chips = stp.map((s, i) => {
    const p = pill(700 + i * 330, 805, 290, 90, s, 'rgba(255,255,255,.07)', '#c3cbe0', 30, 'border:2px solid var(--bd)');
    S.show(p, 8.2 + i * .3, { y: 20 });
    if (i < 2) { const a = I('arrow', 700 + i * 330 + 296, 836, 28, '#8d97ae'); S.show(a, 8.4 + i * .3, { x: -6, y: 0, d: .4 }); }
    return p;
  });
  const cols = [ROLE.gold, ROLE.blue, ROLE.teal];
  S.f(lt => chips.forEach((p, i) => {
    const on = lt >= 10.2 + i * 1.3; p.style.borderColor = on ? cols[i] : 'rgba(255,255,255,.13)'; p.style.color = on ? '#fff' : '#c3cbe0'; p.style.background = on ? `color-mix(in srgb, ${cols[i]} 22%, transparent)` : 'rgba(255,255,255,.07)';
  }));
  const nt = h(`<div class="abs" style="left:96px;top:945px;width:1728px;font-size:28px;color:var(--gold)">ข้อมูลเบาะแสถูกประมวลผลและเก็บไว้ในระบบ เพื่อนำไปวิเคราะห์ขยายผลได้ในอนาคต</div>`);
  S.show(nt, 12.6, { y: 12 });
})();
