function group(S) { const g = h(`<div class="abs" style="left:0;top:0;width:1920px;height:1080px"></div>`); return g; }
function inG(S, g, fn) { const r = S.root; S.root = g; try { fn(); } finally { S.root = r; } }
const fmt = v => Math.round(v).toLocaleString('en-US');

/* ===== S6 Status (1.6) ===== */
(function () {
  const D = narratedDuration('status', 20.5); const S = scene('status', nextStart(D), D, 'gold');
  const dateTag = h(`<div class="tag" style="font-weight:600;color:var(--gold);border-color:rgba(242,199,110,.5)">ข้อมูล ณ 25 พ.ย. 2569 เวลา 22.35 น.</div>`);
  S.show(dateTag, .3, { y: -10, d: .5 });
  const A = group(S), B = group(S);
  S.k(A, [[7.6, { o: 1 }], [8.3, { o: 0 }]], 'in');
  S.k(B, [[8.0, { o: 0 }], [8.6, { o: 1 }]], 'out');
  inG(S, A, () => {
    head(S, 'สถานะการใช้งานปัจจุบัน', 'ใช้งานครบ', { w: 800, fs: 70 });
    const big = txt(96, 330, 520, 'abs', '0', 'font-weight:800;font-size:300px;line-height:1;color:var(--gold)');
    S.show(big, .8, { y: 40, d: .9 }); S.count(big, .9, 1.6, 12);
    const u = txt(430, 470, 400, 'abs', 'จังหวัด', 'font-weight:700;font-size:64px'); S.show(u, 1.6, { y: 20 });
    const u2 = txt(100, 650, 700, 'p', 'ในตำรวจภูธรภาค 4', 'font-size:44px;color:#fff'); S.show(u2, 2.0, { y: 20 });
    const prov = ['กาฬสินธุ์', 'ขอนแก่น', 'นครพนม', 'บึงกาฬ', 'มหาสารคาม', 'มุกดาหาร', 'ร้อยเอ็ด', 'เลย', 'สกลนคร', 'หนองคาย', 'หนองบัวลำภู', 'อุดรธานี'];
    prov.forEach((p, i) => {
      const e = txt(100 + (i % 2) * 330, 735 + Math.floor(i / 2) * 48, 320, 'abs', '• ' + p, 'font-size:30px;color:#d4dae8');
      S.show(e, 2.6 + i * .12, { y: 12, d: .5 });
    });
    const map = h(`<img src="assets/map-region4.png" class="abs" style="left:870px;top:200px;width:960px;height:683px">`);
    S.k(map, [[1.0, { clip: 0, o: 0 }], [2.8, { clip: 100, o: 1 }]], 'io');
    S.k(map, [[1.0, { s: 1.06 }], [4.0, { s: 1 }]], 'out');
    const src = txt(870, 900, 960, 'note', 'ขอบเขตจังหวัด: GeoThai / DOPA');
    S.show(src, 3.2, { y: 6 });
  });
  inG(S, B, () => {
    head(S, 'สถานะการใช้งานปัจจุบัน', 'ภาพรวมการใช้งานระบบ', { w: 1300, fs: 66 });
    const tiles = [
      ['บุคคลเป้าหมายทั้งหมด', 39777, 'ราย', ROLE.red, 96, 'rgba(224,64,95,.2)'],
      ['ผู้ใช้ระบบทั้งหมด', 5556, 'คน', ROLE.blue, 680, 'rgba(63,164,255,.18)'],
      ['ตรวจเยี่ยมสะสม', 24784, 'ครั้ง', ROLE.teal, 1264, 'rgba(52,201,166,.18)'],
    ];
    tiles.forEach((t, i) => {
      const c = box(t[4], 290, 560, 190, `border-color:${t[3]};background:linear-gradient(180deg,${t[5]},rgba(255,255,255,.03))`);
      h(`<div class="abs" style="left:34px;top:20px;font-size:30px;font-weight:600;color:${t[3]}">${t[0]}</div>`, c);
      const n = h(`<div class="abs" style="left:34px;top:62px;font-size:92px;font-weight:800;line-height:1.2">0</div>`, c);
      h(`<div class="abs" style="right:34px;top:116px;font-size:32px;color:var(--mu)">${t[2]}</div>`, c);
      S.show(c, 8.8 + i * .3, { y: 40 }); S.count(n, 9.1 + i * .3, 1.6, t[1]);
    });
    const left = box(96, 510, 1000, 440);
    h(`<div class="abs" style="left:34px;top:22px;font-size:34px;font-weight:700">บุคคลเป้าหมายแยกตามประเภท</div>`, left);
    S.show(left, 10.0, { y: 40 });
    const rows = [['ผู้เสพ', 22391, ROLE.red], ['ผู้ป่วยจิตเวช', 13448, '#ff8fa6'], ['ผู้ค้า', 2425, ROLE.orange], ['บุคคลพ้นโทษ', 1302, ROLE.blue], ['อื่น ๆ', 211, '#8d97ae']];
    rows.forEach((r, i) => {
      const y = 92 + i * 68;
      h(`<div class="abs" style="left:34px;top:${y}px;width:260px;font-size:31px;font-weight:600">${r[0]}</div>`, left);
      h(`<div class="abs" style="left:300px;top:${y + 14}px;width:520px;height:28px;border-radius:14px;background:rgba(255,255,255,.07)"></div>`, left);
      const bar = h(`<div class="abs" style="left:300px;top:${y + 14}px;width:0;height:28px;border-radius:14px;background:${r[2]}"></div>`, left);
      S.k(bar, [[10.6 + i * .15, { w: 0 }], [11.8 + i * .15, { w: Math.max(8, 520 * r[1] / 22391) }]], 'o5');
      const v = h(`<div class="abs" style="right:34px;top:${y}px;font-size:33px;font-weight:700">0</div>`, left);
      S.count(v, 10.6 + i * .15, 1.2, r[1]);
    });
    const right = box(1130, 510, 694, 440);
    h(`<div class="abs" style="left:34px;top:22px;font-size:34px;font-weight:700">ภาคีและประชาชน</div>`, right);
    S.show(right, 10.4, { y: 40 });
    const g1 = h(`<div class="abs" style="left:30px;top:90px;width:634px;height:150px;border-radius:24px;background:rgba(52,201,166,.14);border:1.5px solid rgba(52,201,166,.5)"></div>`, right);
    h(`<div class="abs" style="left:28px;top:14px;font-size:27px;color:#7ee6cd;font-weight:600">เจ้าหน้าที่หน่วยงานภาคีเครือข่าย</div>`, g1);
    const n1 = h(`<div class="abs" style="left:28px;top:48px;font-size:64px;font-weight:800;color:#fff;line-height:1.2">0</div>`, g1);
    h(`<div class="abs" style="left:190px;top:84px;font-size:26px;color:var(--mu)">คน · รวมอยู่ในผู้ใช้ระบบทั้งหมด</div>`, g1);
    S.count(n1, 11.2, 1.3, 766);
    const g2 = h(`<div class="abs" style="left:30px;top:262px;width:634px;height:150px;border-radius:24px;background:rgba(224,64,95,.14);border:1.5px solid rgba(224,64,95,.5)"></div>`, right);
    h(`<div class="abs" style="left:28px;top:14px;font-size:27px;color:#ff9bb0;font-weight:600">ประชาชนที่ลงทะเบียนเป็นผู้ดูแล</div>`, g2);
    const n2 = h(`<div class="abs" style="left:28px;top:48px;font-size:64px;font-weight:800;color:#fff;line-height:1.2">0</div>`, g2);
    h(`<div class="abs" style="left:150px;top:84px;font-size:26px;color:var(--mu)">คน · นับแยกต่างหาก</div>`, g2);
    S.count(n2, 11.6, 1.3, 478);
    const nt = txt(96, 972, 1728, 'note', 'หมายเหตุ: จำนวนบุคคล ผู้ใช้ และครั้งตรวจเยี่ยม เป็นคนละหน่วยกัน · รายงานภาพรวมระบบธานีพิทักษ์ ตำรวจภูธรภาค 4');
    S.show(nt, 12.8, { y: 8 });
  });
})();

/* ===== S7 Sandbox (1.7) ===== */
(function () {
  const D = narratedDuration('sandbox', 20.5); const S = scene('sandbox', nextStart(D), D, 'red');
  S.show(h(`<img src="assets/logo-sandbox.png" class="abs" style="left:1520px;top:96px;width:290px;height:290px;object-fit:contain;filter:drop-shadow(0 0 30px rgba(242,199,110,.35))">`), 1.2, { y: 0, s: .7, d: 1.0 });
  head(S, 'โครงการตำรวจภูธรภาค 4', '1 สภ. 1 ตำบล|ชุมชนปลอดยาเสพติด', { w: 1200, fs: 70, tag: 'Sandbox' });
  const A = group(S), B = group(S);
  S.k(A, [[8.0, { o: 1 }], [8.6, { o: 0 }]], 'in');
  S.k(B, [[8.6, { o: 0 }], [9.2, { o: 1 }]], 'out');
  inG(S, A, () => {
    const sub = txt(96, 400, 1500, 'p', 'ใช้ธานีพิทักษ์ติดตามผู้เสพรายบุคคลในแต่ละพื้นที่ และบันทึกผลตามช่วงเวลา', 'font-size:38px');
    S.show(sub, 1.2, { y: 16 });
    const st = [['pin', 'กำหนดพื้นที่', ROLE.gold], ['list', 'รายชื่อเข้าเกณฑ์', ROLE.blue], ['home', 'ตรวจเยี่ยมตามช่วง', ROLE.teal], ['clip', 'บันทึกผล', ROLE.orange], ['chart', 'ผู้บังคับบัญชาดูภาพรวม', ROLE.red]];
    st.forEach((s, i) => {
      const c = box(96 + i * 352, 560, 320, 280);
      I(s[0], 32, 34, 78, s[2], c);
      h(`<div class="abs" style="left:32px;top:136px;width:260px;font-size:32px;font-weight:700;line-height:1.35">${s[1]}</div>`, c);
      h(`<div class="abs" style="left:32px;top:220px;font-size:52px;font-weight:800;color:${s[2]};opacity:.5">${i + 1}</div>`, c);
      S.show(c, 2.2 + i * .75, { y: 50, d: .9 });
      if (i < 4) { const a = I('arrow', 96 + i * 352 + 322, 680, 28, '#8d97ae'); S.show(a, 2.6 + i * .75, { x: -8, y: 0, d: .5 }); }
    });
  });
  inG(S, B, () => {
    const k = [['ผู้เสพในโครงการ', 12995, 'คน', ROLE.red], ['ตรวจเยี่ยมแล้ว', 12198, 'คน', ROLE.gold], ['สิ้นสุดตามเงื่อนไข', 7498, 'คน', ROLE.teal]];
    k.forEach((t, i) => {
      const c = box(96 + i * 440, 400, 410, 170, `border-color:${t[3]}`);
      const n = h(`<div class="abs" style="left:26px;top:14px;font-size:76px;font-weight:800;line-height:1.25">0</div>`, c);
      h(`<div class="abs" style="left:26px;top:108px;font-size:30px;font-weight:600;color:${t[3]}">${t[0]}</div><div class="abs" style="right:26px;top:48px;font-size:28px;color:var(--mu)">${t[2]}</div>`, c);
      S.show(c, 9.4 + i * .25, { y: 40 }); S.count(n, 9.6 + i * .25, 1.5, t[1]);
    });
    const pc = box(1416, 400, 408, 170, 'border-color:var(--gold);background:linear-gradient(180deg,rgba(242,199,110,.2),rgba(242,199,110,.04))');
    const pn = h(`<div class="abs" style="left:26px;top:14px;font-size:76px;font-weight:800;line-height:1.25;color:var(--gold)">0</div>`, pc);
    h(`<div class="abs" style="left:26px;top:108px;font-size:30px;font-weight:600">ความคืบหน้าทั้งโครงการ</div>`, pc);
    S.show(pc, 10.2, { y: 40 }); S.count(pn, 10.4, 1.5, 57.7, v => v.toFixed(1) + '%');
    // result bar
    const lab = txt(96, 612, 1200, 'abs', 'ผลดำเนินงานจากภาพติดตาม · ร้อยละของผู้เสพในโครงการ', 'font-size:32px;font-weight:700');
    S.show(lab, 11.4, { y: 14 });
    const total = 12995, segs = [[3028, ROLE.teal, 'ไม่พบสารเสพติด', '23.3%'], [4777, ROLE.gold, 'ส่งบำบัด', '36.8%'], [873, ROLE.red, 'ดำเนินคดี', '6.7%']];
    const BW = 1728, bx = 96, by = 672;
    const track = h(`<div class="abs" style="left:${bx}px;top:${by}px;width:${BW}px;height:56px;border-radius:28px;background:rgba(255,255,255,.07);overflow:hidden"></div>`);
    S.show(track, 11.6, { y: 10, d: .5 });
    let off = 0;
    segs.forEach((s, i) => {
      const w = BW * s[0] / total;
      const seg = h(`<div class="abs" style="left:${off}px;top:0;width:0;height:56px;background:${s[1]};border-right:3px solid #0a0e1a"></div>`, track);
      S.k(seg, [[12.0 + i * .5, { w: 0 }], [13.2 + i * .5, { w: w }]], 'o5');
      const cx = bx + off;
      const l = h(`<div class="abs" style="left:${cx}px;top:${by + 74}px;width:${Math.max(w, 330)}px"><div style="font-size:60px;font-weight:800;color:${s[1]};line-height:1.2">0</div><div style="font-size:31px;font-weight:600;margin-top:2px">${s[2]}</div><div style="font-size:27px;color:var(--mu)">${s[3]} ของผู้เสพในโครงการ</div></div>`);
      S.show(l, 12.8 + i * .5, { y: 20 }); S.count(l.firstElementChild, 12.9 + i * .5, 1.3, s[0]);
      off += w;
    });
    const ft = txt(96, 960, 1728, 'note', 'ภาพติดตามโครงการ · ช่วงที่ 2 (ช่วงปฏิบัติงาน 23 พ.ย. – 6 ธ.ค. 2569) · ตั้งค่าตำบลแล้ว 252/252 สภ. · ร้อยละคิดจากผู้เสพในโครงการ 12,995 คน');
    S.show(ft, 15.0, { y: 8 });
  });
})();
