/* ===== App: Police Shield SOS ===== */
(function () {
  const D = narratedDuration('app', 46.0); const S = scene('app', nextStart(D), D, 'blue');
  head(S, 'แอปพลิเคชัน', 'Police Shield SOS', { w: 900, fs: 66, tag: 'Mobile Application' });
  const lg = h(`<img src="assets/logo-sos.png" class="abs" style="left:96px;top:300px;width:380px;height:380px;object-fit:contain;filter:drop-shadow(0 0 40px rgba(63,164,255,.45))">`);
  S.show(lg, .8, { y: 0, s: .6, d: 1.2 });
  S.f(lt => { lg.style.marginTop = (Math.sin(lt * 1.4) * 6).toFixed(1) + 'px'; });
  const sub = txt(96, 700, 400, 'abs', 'ทำให้การใช้งานระบบต่างๆ สะดวกขึ้น ในแอปเดียว', 'font-size:28px;line-height:1.5;color:var(--mu)'); S.show(sub, 1.6, { y: 12 });
  const l2 = h(`<div class="abs" style="left:96px;top:810px;width:400px;font-size:24px;color:#8d97ae">ระบบในตระกูลเดียวกัน</div>`); S.show(l2, 30, { y: 8 });
  const sm = h(`<img src="assets/logo-plus.png" class="abs" style="left:96px;top:850px;width:120px;height:120px;object-fit:contain"><div class="abs" style="left:222px;top:880px;width:260px;font-size:22px;color:#a3acc2;line-height:1.4;white-space:nowrap">Police Shield+<br>ตำรวจภาคสนาม</div>`); S.show(sm, 30.5, { y: 14 });
  const sm2 = h(`<img src="assets/logo-school.png" class="abs" style="left:96px;top:980px;width:0;height:0">`);
  const X = 540, W = 1284;
  function grp(y, hh, title, c, items, t0) {
    const b = box(X, y, W, hh, `border-color:${c}`);
    h(`<div class="abs" style="left:32px;top:14px;width:1220px;font-size:30px;font-weight:700;color:${c}">${title}</div>`, b);
    items.forEach((it, i) => { const r = h(`<div class="abs" style="left:32px;top:${62 + i * 46}px;width:1220px;font-size:27px;line-height:1.4;padding-left:44px;white-space:nowrap"></div>`, b); r.textContent = it; I('check', 0, 3, 30, c, r); S.show(r, t0 + .6 + i * .9, { y: 14, d: .6 }); });
    S.show(b, t0, { y: 40, d: .8 });
  }
  const narration = narrationFor('app');
  grp(300, 170, 'ประชาชนทั่วไป: แจ้งเหตุหรือเบาะแสได้ทันที', ROLE.blue, ['โทรคุยกับระบบ AI ที่ประมวลผลเหตุการณ์ และแจ้งไปยังมือถือสายตรวจในพื้นที่ทันที'], narration[1]?.t ?? 5.1);
  grp(488, 170, 'ประชาชนทั่วไป: Chat กับตำรวจในพื้นที่ได้ทันที', ROLE.teal, ['ระบบแสดง สภ. ที่รับผิดชอบในพื้นที่ให้อัตโนมัติ ส่งพิกัดปัจจุบันและรูปภาพได้'], narration[2]?.t ?? 13);
  grp(676, 330, 'สำหรับผู้ลงทะเบียนกับสถานีตำรวจในพื้นที่ ใช้ได้เพิ่มเติม', ROLE.gold, ['ปุ่ม SOS กดครั้งเดียว ส่งพิกัดและรายละเอียดผู้แจ้งถึง สภ. และสายตรวจทุกนายทันที', 'เก็บประวัติข้อความที่คุยกับเจ้าหน้าที่ตำรวจ', 'ข่าวสารและเตือนภัยอัตโนมัติเมื่อมีเหตุฉุกเฉินในพื้นที่', 'เข้าธานีพิทักษ์ รายงานอาการผู้ป่วย/ผู้เสพที่ดูแล (ถ้ามี)', 'หรือโทรคุยกับระบบ AI เพื่อรายงานอาการอัตโนมัติ'], narration[3]?.t ?? 20);
})();

/* ===== S11 closing ===== */
(function () {
  const D = narratedDuration('close', 14.0); const S = scene('close', nextStart(D), D, 'red');
  const cx = 960, cy = 340;
  const glow = h(`<div class="abs" style="left:${cx - 420}px;top:${cy - 420}px;width:840px;height:840px;border-radius:50%;background:radial-gradient(circle,rgba(224,64,95,.38),transparent 62%)"></div>`);
  S.show(glow, 1.0, { y: 0, d: 1.6, e: 'out' });
  const svg = svgLayer();
  const icons = [['shield', ROLE.red], ['cross', ROLE.teal], ['building', ROLE.gold], ['flag', ROLE.blue], ['user', ROLE.orange], ['home', ROLE.red], ['users', ROLE.teal], ['school', ROLE.blue]];
  const av = icons.map((ic, i) => {
    const a = i / icons.length * Math.PI * 2 - Math.PI / 2; const R = 380;
    const tx = cx + Math.cos(a) * R * 1.25, ty = cy + Math.sin(a) * R * .65;
    const d = h(`<div class="abs" style="left:${tx - 48}px;top:${ty - 48}px;width:96px;height:96px;border-radius:50%;border:2.5px solid ${ic[1]};background:rgba(10,14,26,.9)"></div>`);
    I(ic[0], 24, 24, 48, ic[1], d);
    S.k(d, [[.4 + i * .1, { o: 0, x: Math.cos(a) * 700, y: Math.sin(a) * 420, s: .6 }], [2.4 + i * .1, { o: 1, x: 0, y: 0, s: 1 }]], 'o5');
    const p = svgPath(svg, `M${tx} ${ty} L${cx} ${cy}`, ic[1], 3, 'opacity:.7'); S.k(p, [[3.2 + i * .12, { dash: 0 }], [4.2 + i * .12, { dash: 1 }]], 'io');
    return d;
  });
  const logo = h(`<img src="assets/thani-logo.png" class="abs" style="left:${cx - 140}px;top:${cy - 152}px;width:280px;height:303px;object-fit:contain;filter:drop-shadow(0 0 30px rgba(224,64,95,.6))">`);
  S.show(logo, 1.4, { y: 0, s: .5, d: 1.2 });
  S.f(lt => { logo.style.marginTop = (Math.sin(lt * 1.2) * 5).toFixed(1) + 'px'; });
  const l1 = txt(160, 700, 1600, 'abs c', '', 'font-weight:700;font-size:70px;line-height:1.35'); S.words(l1, 'ธานีพิทักษ์ ช่วยทำคนน้อยให้เป็นคนมาก', 4.0, .08, { y: 26 });
  const l2 = txt(160, 795, 1600, 'abs c', '', 'font-weight:700;font-size:62px;line-height:1.35;color:var(--gold)'); S.words(l2, 'Police Shield เป็นเกราะป้องกันยามเกิดเหตุร้าย', 6.2, .07, { y: 26 });
  const l3 = txt(160, 885, 1600, 'abs c', '', 'font-weight:500;font-size:52px;line-height:1.35;color:#fff'); S.words(l3, 'ชุมชนเป็นสุข ประชาชนพอใจ', 9.0, .1, { y: 26 });
  // end hold: slow drift so no frozen frame
  S.f(lt => { glow.style.transform = `scale(${(1 + .03 * Math.sin(lt * .9)).toFixed(4)})`; });
})();
