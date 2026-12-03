/* เมืองจำลอง. จุดอ้างอิงทั้งหมดใช้พิกเซลบนภาพเมืองขนาด 1672 × 941 */
(function () {
  const duration = narratedDuration('city3d', 206);
  const S = scene('city3d', nextStart(duration), duration, 'mix');
  const mapWidth = 1672, mapHeight = 941;
  const frameWidth = W, frameHeight = H;
  const wide = [mapWidth / 2, mapHeight / 2, 1280 / mapWidth];
  const wideScale = Math.max(frameWidth / mapWidth, frameHeight / mapHeight);

  const sites = {
    police: { at: [155, 175], name: 'สถานีตำรวจ' },
    center191: { at: [468, 102], name: 'ศูนย์แจ้งเหตุ 191' },
    health: { at: [120, 445], name: 'โรงพยาบาล' },
    hub: { at: [705, 295], name: 'ธานีพิทักษ์', logo: 'assets/thani-logo.png', hubStyle: 'thani' },
    shield: { at: [925, 295], name: 'Police Shield', logo: 'assets/logo-sos.png', hubStyle: 'shield' },
    home: { at: [610, 555], name: 'บ้านผู้ป่วย' },
    headmanOffice: { at: [875, 535], name: 'ที่ทำการผู้ใหญ่บ้าน' },
    tip: { at: [1155, 560], name: 'บ้านตามพิกัดเบาะแส' },
    incident: { at: [1160, 740], name: 'จุดรับแจ้งเหตุ' },
    school: { at: [1295, 148], name: 'โรงเรียน' },
    building: { at: [1510, 268], name: 'ตึก B · ชั้น 2' },
  };

  const colors = { teal: '#68f1d0', blue: '#7ac7ff', amber: '#ffd382', red: '#ff947e' };
  const arrowPalette = {
    teal: { main: '#10e8b8', glow: 'rgba(16, 232, 184, 0.50)', hi: '#d6fff5' },
    blue: { main: '#2ea8ff', glow: 'rgba(46, 168, 255, 0.50)', hi: '#dcf2ff' },
    amber: { main: '#ffb31a', glow: 'rgba(255, 179, 26, 0.55)', hi: '#fff4cc' },
    red: { main: '#ff5247', glow: 'rgba(255, 82, 71, 0.55)', hi: '#ffdad6' },
  };
  const phones = { teal: 'ส่งข้อมูล', blue: 'รับแจ้ง', amber: 'ส่งเบาะแส', red: 'แจ้งเตือน' };
  const roleNames = {
    police: 'ตำรวจ', nurse: 'สาธารณสุข', volunteer: 'อสม.', headman: 'ผู้ใหญ่บ้าน',
    teacher: 'ครู', student: 'นักเรียน', relative: 'ญาติ', resident: 'ผู้ป่วย',
  };

  const policeDoor = [285, 315];
  const center191Door = [465, 250];
  const healthDoor = [242, 595];
  const home = {
    patient: [674, 772],
    family: [612, 768],
    nurse: [548, 766],
    volunteer: [484, 764],
    policeVisit: [418, 762],
  };
  const headmanGate = [882, 768];
  const tipFront = [1140, 768];
  const callerSpot = [1252, 772];
  const patrolOrigin1 = [340, 775];
  const patrolOrigin2 = [740, 825];
  const patrolRoute1 = [[340, 775], [340, 825], [640, 825], [1135, 825]];
  const patrolRoute2 = [[740, 825], [960, 825], [1175, 825]];
  const schoolGate = [1372, 492];

  const track = (role, from, to, path, color, label, who) => ({ role, from, to, path, color, label, who });
  const at = (role, x, y, color, label, who) => track(role, 0, 0, [[x, y]], color, label, who);
  const wire = (from, to, color, points, label, labelT = 0.5) => ({ from, to, color, points, label, labelT });

  const local = {
    family: at('relative', ...home.family, undefined, undefined, 'ผู้ดูแล (ญาติ)'),
    patient: at('resident', ...home.patient),
    nurse: at('nurse', ...home.nurse),
    volunteer: at('volunteer', ...home.volunteer),
    police: at('police', ...policeDoor, undefined, undefined, 'ตำรวจ สภ.'),
    center191: at('police', ...center191Door, undefined, undefined, 'ศูนย์ 191'),
    responder: at('police', ...patrolOrigin1, undefined, undefined, 'สายตรวจ'),
    health: at('nurse', ...healthDoor),
    headman: at('headman', ...headmanGate),
    caller: at('relative', ...callerSpot, undefined, undefined, 'ผู้แจ้งเหตุ'),
    teacher: at('teacher', 1270, 295),
    student: at('student', 1335, 312),
  };

  const groups = {
    data: ['ดูแลผู้ป่วยประจำวัน', ['ลงทะเบียนผู้ดูแล', 'ญาติรายงานทุกวัน · วิเคราะห์อัตโนมัติ', 'อสม. เยี่ยมและบันทึกผล']],
    visit: ['ดูแลผู้ป่วยประจำวัน', ['ลงทะเบียนผู้ดูแล', 'ญาติรายงานทุกวัน · วิเคราะห์อัตโนมัติ', 'อสม. เยี่ยมและบันทึกผล']],
    risk: ['เมื่อพบอาการเสี่ยง', ['ระบบวิเคราะห์พบความเสี่ยง', 'แจ้งเตือนตำรวจและภาคีอัตโนมัติ', 'ดูแลจนปกติ · สถานะกลับมาปกติ']],
    tips: ['แจ้งเบาะแสยาเสพติด', ['รับเบาะแสหลายช่องทาง', 'เจ้าหน้าที่ตรวจสอบพิกัด', 'ผู้แจ้งติดตามผล']],
    sos: ['แจ้งเหตุ Police Shield · ตำรวจเท่านั้น', ['โทรแจ้ง 191 แบบเดิม', 'ส่งตรง Police Shield → สภ./สายตรวจ/191', 'ศูนย์เห็นสายตรวจที่กำลังไป']],
    school: ['แจ้งเหตุในโรงเรียน · School Shield', ['School Shield → Police Shield (ตำรวจ)', 'ตำรวจเห็นแผนผังอาคาร', 'ประกาศพร้อมเตือนมือถือ', 'ครูพานักเรียนไปทางออก']],
    medical: ['เหตุฉุกเฉินผู้ป่วย · Police Shield', ['กด SOS · ดึงข้อมูลจากธานีพิทักษ์', 'ตำรวจ 191 และภาคีเข้าช่วย']],
  };

  const timeline = [
    {
      key: 'overview', side: 'right', focus: wide,
      pins: ['police', 'center191', 'health', 'hub', 'shield', 'school', 'headmanOffice'],
      color: 'teal',
      title: 'หนึ่งชุมชน สองระบบเชื่อมถึงกัน',
      note: 'ธานีพิทักษ์ดูแลข้อมูลบุคคลร่วมกับภาคี ส่วน Police Shield รับแจ้งเหตุฉุกเฉิน',
      cast: [local.police, local.center191, local.health, local.family, local.headman, local.teacher],
    },
    {
      key: 'register', group: 'data', step: 0, focus: [615, 520, .96],
      pins: ['home', 'hub'], color: 'teal', hubTag: 'ลงทะเบียนผู้ดูแล',
      title: 'ลงทะเบียนผู้ดูแลในระบบ',
      note: 'เจ้าหน้าที่ลงทะเบียนญาติเป็นผู้ดูแล ผูกข้อมูลกับผู้ป่วยในธานีพิทักษ์',
      cast: [
        at('volunteer', ...home.volunteer, 'teal', 'ลงทะเบียนผู้ดูแล', 'เจ้าหน้าที่/อสม.'),
        at('relative', ...home.family, 'teal', 'ผู้ดูแลหลัก', 'ผู้ดูแล (ญาติ)'),
        local.patient,
      ],
      wires: [
        wire(1.0, 7.2, 'teal', [[484, 780], [548, 785], [612, 780]]),
        wire(2.2, 7.4, 'teal', [[612, 742], [665, 520], [705, 355]], 'บันทึกผู้ดูแล', 0.74),
      ],
    },
    {
      key: 'verify', group: 'data', step: 1, focus: [640, 520, .96],
      pins: ['home', 'hub'], color: 'teal', hubTag: 'วิเคราะห์อัตโนมัติ · ปกติ',
      title: 'รายงานประจำวันและวิเคราะห์อัตโนมัติ',
      note: 'ญาติรายงานอาการผู้ป่วยทุกวัน ระบบวิเคราะห์อัตโนมัติว่าอาการปกติหรือต้องเฝ้าระวัง',
      cast: [
        at('relative', ...home.family, 'teal', 'รายงานอาการทุกวัน', 'ผู้ดูแล (ญาติ)'),
        local.patient,
      ],
      wires: [
        wire(.9, 7.4, 'teal', [[612, 742], [665, 520], [705, 355]], 'วิเคราะห์อัตโนมัติ', 0.74),
      ],
    },
    {
      key: 'visit', group: 'visit', step: 2, focus: [575, 605, 1.05],
      pins: ['home', 'hub'], color: 'teal', hubTag: 'ดูข้อมูลก่อนเยี่ยมบ้าน',
      title: 'อสม. ออกเยี่ยมและลงผล',
      note: 'เจ้าหน้าที่ อสม. และสาธารณสุขใช้ข้อมูลล่าสุดเข้าเยี่ยมผู้ป่วยที่บ้าน',
      cast: [
        local.family, local.patient,
        track('volunteer', 1.8, 6.4, [[415, 762], [452, 763], home.volunteer], 'teal', 'อสม. เยี่ยมบ้าน'),
        track('nurse', 2.4, 7.0, [[340, 690], [412, 760], home.nurse], 'teal', 'สาธารณสุข'),
      ],
      wires: [
        wire(.4, 3.8, 'teal', [[705, 355], [530, 495], [440, 742]]),
      ],
    },
    {
      key: 'record', group: 'visit', step: 2, focus: [615, 525, .98],
      pins: ['hub', 'home'], color: 'teal', hubTag: 'บันทึกผลการตรวจเยี่ยม',
      title: 'บันทึกผลการตรวจเยี่ยม',
      note: 'อสม. บันทึกผลการเยี่ยมเข้าระบบ เพื่อให้ทุกฝ่ายเห็นความคืบหน้าเดียวกัน',
      cast: [local.family, local.patient, at('volunteer', ...home.volunteer, 'teal', 'บันทึกผลเยี่ยม'), local.nurse],
      wires: [wire(1.0, 6.8, 'teal', [[484, 742], [585, 520], [705, 355]], 'ลงผลตรวจเยี่ยม', 0.74)],
    },
    {
      key: 'daily', group: 'risk', step: 0, focus: [635, 520, .98],
      pins: ['home', 'hub'], color: 'red', hubTag: 'วิเคราะห์อัตโนมัติ · พบอาการเสี่ยง!',
      title: 'ระบบวิเคราะห์พบอาการเสี่ยง',
      note: 'หากวันหนึ่งญาติส่งอาการผิดปกติ ระบบวิเคราะห์อัตโนมัติว่าเสี่ยงและยกระดับทันที',
      cast: [at('relative', ...home.family, 'red', 'รายงานอาการเสี่ยง', 'ผู้ดูแล (ญาติ)'), local.patient],
      wires: [wire(1.2, 6.6, 'red', [[612, 742], [665, 520], [705, 355]], 'พบอาการเสี่ยง', 0.74)],
    },
    {
      key: 'risk', group: 'risk', step: 1, focus: wide,
      pins: ['home', 'police', 'health', 'hub', 'headmanOffice'], color: 'red', hubTag: 'แจ้งเตือนอัตโนมัติทุกภาคี',
      title: 'แจ้งตำรวจและภาคีอัตโนมัติ',
      note: 'ธานีพิทักษ์แจ้งเตือนตำรวจ สาธารณสุข อสม. และผู้ใหญ่บ้านในพื้นที่ทันที',
      cast: [
        at('relative', ...home.family, 'red', 'เสี่ยงสูง', 'ผู้ดูแล (ญาติ)'), local.patient,
        at('police', ...policeDoor, 'red', 'รับแจ้งเตือน', 'ตำรวจ สภ.'),
        at('nurse', ...healthDoor, 'red', 'รับแจ้งเตือน'),
        at('volunteer', 440, 762, 'red', 'รับแจ้งเตือน'),
        at('headman', ...headmanGate, 'red', 'รับแจ้งเตือน'),
      ],
      wires: [
        wire(.8, 4.4, 'red', [[612, 742], [652, 540], [705, 355]]),
        wire(2.6, 9.6, 'red', [[705, 295], [485, 295], policeDoor]),
        wire(2.9, 9.6, 'red', [[705, 325], [450, 445], healthDoor]),
        wire(3.2, 9.6, 'red', [[705, 355], [535, 515], [440, 742]]),
        wire(3.5, 9.6, 'red', [[705, 355], [815, 505], headmanGate]),
      ],
    },
    {
      key: 'assemble', group: 'risk', step: 2, focus: [615, 520, .96],
      pins: ['home', 'hub'], color: 'teal', hubTag: 'สถานะกลับมาเป็นปกติ',
      title: 'ดูแลจนปกติ · สถานะกลับมาปกติ',
      note: 'ตำรวจและภาคีเข้าช่วยดูแลจนปกติ แล้วลงผลในระบบให้สถานะกลับมาปกติ',
      cast: [
        at('relative', ...home.family, undefined, undefined, 'ญาติ'), local.patient,
        track('police', .4, 2.5, [[340, 762], [380, 762], [412, 762]], 'teal', 'เข้าช่วยดูแล', 'ตำรวจ'),
        track('volunteer', .5, 2.5, [[435, 764], [480, 764]], 'teal', 'ดูแลร่วมกัน'),
        track('nurse', .6, 2.8, [[310, 660], [450, 785], [548, 785], home.nurse], 'teal', 'ตรวจอาการ'),
        track('headman', .5, 2.5, [headmanGate, [748, 768]], 'teal', 'ลงผลปกติ'),
      ],
      wires: [
        wire(2.9, 9.8, 'teal', [[612, 742], [665, 520], [705, 355]], 'บันทึกผล · สถานะปกติ', 0.74),
      ],
    },
    {
      key: 'tips', group: 'tips', step: 0, focus: [985, 540, .92],
      pins: ['tip', 'hub'], color: 'amber', hubTag: 'รวบรวมเบาะแสเฉพาะพื้นที่',
      title: 'เบาะแสชี้ไปบ้านหลังเดียวกัน',
      note: 'ผู้แจ้งส่งข้อมูลคนละช่องทาง เจ้าหน้าที่เฉพาะพื้นที่จึงเห็นเบาะแส',
      cast: [
        at('relative', 960, 768, 'amber', 'ส่งเบาะแส', 'ผู้แจ้งเบาะแส'),
        at('resident', 1205, 768, 'amber', 'ส่งเบาะแส', 'ประชาชน'),
        at('headman', ...headmanGate, 'amber', 'ส่งเบาะแส'),
      ],
      wires: [
        wire(1.1, 7.8, 'amber', [[960, 754], [1050, 744], [1130, 748]]),
        wire(2.2, 8.2, 'amber', [[1205, 754], [1170, 748], [1150, 748]]),
        wire(3.3, 8.6, 'amber', [[882, 750], [1005, 725], [1125, 742]]),
        wire(4.4, 9.2, 'teal', [[1140, 738], [1075, 495], [840, 425], [705, 355]], 'เข้าสู่ธานีพิทักษ์'),
      ],
    },
    {
      key: 'investigate', group: 'tips', step: 1, focus: [1065, 675, 1.08],
      pins: ['tip'], color: 'amber',
      title: 'ตรวจสอบก่อนดำเนินการ',
      note: 'เมื่อตรวจสอบข้อเท็จจริงแล้ว เจ้าหน้าที่จึงจับกุม',
      cast: [
        track('police', 1.2, 5.8, [[910, 768], [1015, 768], [1095, 768]], undefined, undefined, 'ตำรวจ'),
        track('police', 1.6, 6.1, [[850, 768], [955, 768], [1035, 768]], undefined, undefined, 'ตำรวจ'),
        at('resident', 1170, 768, undefined, undefined, 'เป้าหมาย'),
      ],
    },
    {
      key: 'track', group: 'tips', step: 2, focus: [1045, 680, .96],
      pins: ['tip'], color: 'teal',
      title: 'ผู้แจ้งเปิดดูสถานะได้',
      note: 'รับเรื่อง → ตรวจสอบ → ดำเนินการแล้ว',
      cast: [at('relative', 960, 768, 'teal', 'ดูสถานะ', 'ผู้แจ้งเบาะแส'), at('police', 1110, 768)],
    },
    {
      key: 'legacy', group: 'sos', step: 0, focus: wide,
      pins: ['incident', 'police', 'center191'], color: 'amber',
      title: 'เมื่อโทรแจ้งตามขั้นตอนเดิม',
      note: 'ศูนย์ 191 สอบถามข้อมูลแล้ววิทยุประสาน สภ. และสายตรวจก่อนออกเหตุ',
      cast: [
        at('relative', ...callerSpot, 'amber', 'โทรแจ้ง 191', 'ผู้แจ้งเหตุ'),
        at('police', ...center191Door, 'amber', 'รับโทรศัพท์', 'ศูนย์ 191'),
        at('police', ...policeDoor, 'amber', 'วิทยุประสาน', 'ตำรวจ สภ.'),
        local.responder,
      ],
      wires: [
        wire(1.0, 6.4, 'amber', [callerSpot, [765, 480], center191Door]),
        wire(3.6, 8.2, 'amber', [center191Door, [365, 265], policeDoor]),
        wire(5.6, 9.8, 'amber', [policeDoor, [340, 515], patrolOrigin1]),
      ],
    },
    {
      key: 'sos', group: 'sos', step: 1, focus: wide,
      pins: ['incident', 'shield', 'police', 'center191'], color: 'blue',
      shieldTag: 'รับแจ้งเหตุ · ตำรวจเท่านั้น',
      title: 'ส่งตรง Police Shield · ตำรวจเท่านั้น',
      note: 'แจ้งเหตุตรงเข้า Police Shield และแจ้งสายตรวจ สภ. ศูนย์ 191 พร้อมกัน (ไม่เกี่ยวกับภาคี)',
      cast: [
        at('relative', ...callerSpot, 'blue', 'ส่ง SOS', 'ผู้แจ้งเหตุ'),
        at('police', ...patrolOrigin1, 'blue', 'รับแจ้งเหตุ', 'สายตรวจ'),
        at('police', ...patrolOrigin2, 'blue', 'รับแจ้งเหตุ', 'สายตรวจ'),
        at('police', ...policeDoor, 'blue', 'รับแจ้งเหตุ', 'ตำรวจ สภ.'),
        at('police', ...center191Door, 'blue', 'รับแจ้งเหตุ', 'ศูนย์ 191'),
      ],
      wires: [
        wire(1.0, 8.6, 'blue', [[1252, 745], [1085, 505], [925, 355]], 'เข้า Police Shield', 0.56),
        wire(2.8, 9.4, 'blue', [[925, 285], [685, 190], center191Door], 'แจ้งตำรวจเท่านั้น', 0.52),
        wire(3.0, 9.4, 'blue', [[925, 305], [585, 285], policeDoor]),
        wire(3.2, 9.4, 'blue', [[925, 345], [585, 540], patrolOrigin1]),
        wire(3.4, 9.4, 'blue', [[925, 355], [830, 590], patrolOrigin2]),
      ],
    },
    {
      key: 'dispatch', group: 'sos', step: 2, focus: [790, 640, .96],
      pins: ['incident', 'shield', 'center191'], color: 'blue', inset: 'dispatch',
      shieldTag: 'ติดตามสายตรวจเรียลไทม์',
      title: 'ศูนย์เห็นเหตุและสายตรวจ',
      note: 'จุดสีส้มคือพิกัดเหตุ จุดสีน้ำเงินคือสายตรวจทุกคนที่กำลังเข้าพื้นที่',
      cast: [
        local.caller,
        track('police', 1.2, 8.9, patrolRoute1, undefined, undefined, 'สายตรวจ'),
        track('police', 1.5, 7.6, patrolRoute2, undefined, undefined, 'สายตรวจ'),
      ],
      wires: [
        wire(1.2, 10.9, 'blue', patrolRoute1),
        wire(1.5, 10.5, 'blue', patrolRoute2),
      ],
    },
    {
      key: 'school', group: 'school', step: 0, side: 'bottom-right', focus: wide,
      pins: ['school', 'building', 'shield', 'police', 'center191'], color: 'blue', inset: 'school-report',
      shieldTag: 'School Shield → ตำรวจเท่านั้น',
      title: 'School Shield → Police Shield',
      note: 'ครูหรือนักเรียนแจ้งเหตุจาก School Shield เข้าระบบ Police Shield แจ้งเฉพาะฝ่ายตำรวจ',
      cast: [
        at('teacher', 1270, 295, 'blue', 'แจ้ง School Shield'),
        local.student,
        at('student', 1398, 322),
        at('police', ...policeDoor, 'blue', 'รับแจ้งเหตุ', 'ตำรวจ สภ.'),
        at('police', ...center191Door, 'blue', 'รับแจ้งเหตุ', 'ศูนย์ 191'),
        at('police', ...patrolOrigin1, 'blue', 'รับแจ้งเหตุ', 'สายตรวจ'),
      ],
      wires: [
        wire(1.0, 8.6, 'blue', [[1270, 285], [1460, 295]]),
        wire(2.0, 9.0, 'blue', [[1460, 295], [1185, 295], [985, 295]], 'เข้า Police Shield', 0.48),
        wire(3.4, 9.5, 'blue', [[925, 285], [685, 190], center191Door], 'แจ้งตำรวจเท่านั้น', 0.52),
        wire(3.6, 9.5, 'blue', [[925, 305], [585, 285], policeDoor]),
        wire(3.8, 9.5, 'blue', [[925, 345], [585, 540], patrolOrigin1]),
      ],
    },
    {
      key: 'school-map', group: 'school', step: 1, focus: [1375, 290, 1.15],
      pins: ['building'], color: 'red', inset: 'school',
      title: 'ตำรวจรู้ตึกและชั้น',
      note: 'แผนผังแสดงตำแหน่ง ตึก B ชั้น 2 ให้ตำรวจและสายตรวจที่เข้าช่วย',
      cast: [local.teacher, local.student],
    },
    {
      key: 'school-alert', group: 'school', step: 2, focus: [1365, 315, 1.04],
      pins: ['school', 'building'], color: 'amber',
      title: 'ประกาศพร้อมเตือนมือถือ',
      note: 'โรงเรียนใช้เสียงตามสายและส่งจุดเกิดเหตุให้ครูกับนักเรียน',
      cast: [
        at('teacher', 1270, 295, 'amber', 'รับแจ้งเตือน'),
        at('student', 1335, 312, 'amber', 'รับแจ้งเตือน'),
        at('student', 1398, 322, 'amber', 'รับแจ้งเตือน'),
      ],
      wires: [
        wire(1.4, 8.3, 'amber', [[1460, 295], [1365, 295], [1270, 295]]),
        wire(2.0, 8.7, 'amber', [[1460, 295], [1400, 304], [1335, 312]]),
        wire(2.6, 9.0, 'amber', [[1460, 295], [1430, 310], [1398, 322]]),
      ],
    },
    {
      key: 'evacuate', group: 'school', step: 3, focus: [1365, 375, 1.12],
      pins: ['school'], color: 'teal',
      title: 'ครูพานักเรียนออกทางลานหน้า',
      note: 'หลีกเลี่ยงอาคารที่เกิดเหตุ ตามแนวทาง หนี · ซ่อน · สู้',
      cast: [
        track('teacher', .8, 8, [[1270, 295], [1310, 390], schoolGate]),
        track('student', 1.3, 9, [[1335, 312], [1370, 405], [1410, 488]]),
        track('student', 1.7, 9.6, [[1398, 322], [1425, 415], [1445, 492]]),
      ],
      wires: [wire(.8, 11, 'teal', [[1270, 295], [1310, 390], schoolGate])],
    },
    {
      key: 'medical', group: 'medical', step: 0, focus: wide,
      pins: ['home', 'hub', 'shield', 'police', 'center191', 'health', 'headmanOffice'],
      color: 'red', hubTag: 'ให้ข้อมูลบุคคลเท่านั้น', shieldTag: 'ดึงข้อมูล + กระจายแจ้ง',
      title: 'Police Shield ดึงข้อมูลจากธานีพิทักษ์',
      note: 'แจ้งเหตุผ่าน Police Shield → ดึงข้อมูลบุคคลจากธานีพิทักษ์ → แจ้งสายตรวจ สภ. 191 และภาคี',
      cast: [
        at('relative', ...home.family, 'red', 'กด Police Shield', 'ผู้ดูแล (ญาติ)'),
        local.patient,
        at('police', ...patrolOrigin1, 'blue', 'รับแจ้งเหตุ', 'สายตรวจ'),
        at('police', ...patrolOrigin2, 'blue', 'รับแจ้งเหตุ', 'สายตรวจ'),
        at('police', ...policeDoor, 'blue', 'รับแจ้งเหตุ', 'ตำรวจ สภ.'),
        at('police', ...center191Door, 'blue', 'รับแจ้งเหตุ', 'ศูนย์ 191'),
        at('nurse', ...healthDoor, 'teal', 'รับแจ้งเหตุ'),
        at('headman', ...headmanGate, 'teal', 'รับแจ้งเหตุ'),
      ],
      wires: [
        wire(.8, 9.8, 'red', [[612, 742], [795, 535], [925, 355]], 'กดแจ้งเหตุ', 0.72),
        wire(2.2, 10.2, 'teal', [[765, 295], [865, 295]], 'ดึงข้อมูลบุคคล', 0.5),
        wire(3.6, 10.6, 'blue', [[925, 285], [685, 190], center191Door]),
        wire(3.8, 10.6, 'blue', [[925, 305], [585, 285], policeDoor]),
        wire(4.0, 10.6, 'blue', [[925, 345], [585, 540], patrolOrigin1]),
        wire(4.2, 10.6, 'blue', [[925, 355], [830, 590], patrolOrigin2]),
        wire(4.4, 10.6, 'teal', [[925, 330], [565, 455], healthDoor]),
        wire(4.6, 10.6, 'teal', [[925, 355], [912, 560], headmanGate]),
      ],
    },
    {
      key: 'medical-alert', group: 'medical', step: 1, focus: [615, 650, 1.02],
      pins: ['home'], color: 'teal',
      title: 'ตำรวจและภาคีเข้าช่วยดูแล',
      note: 'ทุกฝ่ายเห็นพิกัดและข้อมูลบุคคลที่เกี่ยวข้องก่อนเข้ามาช่วยถึงบ้าน',
      cast: [
        local.family, local.patient,
        track('police', 1.0, 6.4, [[340, 762], [415, 762], home.policeVisit], 'blue', 'เข้าช่วยเหลือ', 'สายตรวจ'),
        track('nurse', 1.6, 7.0, [[340, 690], [455, 762], home.nurse], 'teal', 'เข้าช่วยเหลือ'),
        track('headman', 2.0, 7.4, [headmanGate, [742, 768]], 'teal', 'เข้าช่วยเหลือ'),
      ],
      wires: [
        wire(1.0, 9.5, 'teal', [[340, 762], [455, 762], [548, 766]]),
        wire(2.0, 9.5, 'teal', [headmanGate, [742, 768]]),
      ],
    },
    {
      key: 'closing', side: 'right', focus: wide,
      pins: ['police', 'center191', 'health', 'hub', 'shield', 'school', 'headmanOffice'],
      color: 'teal',
      title: 'ชุมชนเป็นสุข ประชาชนพอใจ',
      note: 'ธานีพิทักษ์และ Police Shield เชื่อมการทำงานของตำรวจ ภาคีเครือข่าย และชุมชน',
      cast: [local.police, local.center191, local.health, local.family, local.patient, local.headman, local.teacher],
      wires: [
        wire(.8, 12.0, 'teal', [[765, 295], [865, 295]], 'เชื่อมข้อมูลร่วมกัน'),
      ],
    },
  ];

  const cues = new Map(narrationFor('city3d').map(c => [c.id.replace('city3d-', ''), c]));
  timeline.forEach((beat, index) => {
    const cue = cues.get(beat.key);
    if (!cue) throw new Error('Missing city narration cue ' + beat.key);
    const next = cues.get(timeline[index + 1]?.key);
    beat.time = cue.t;
    beat.pace = ((next?.visualT ?? next?.t ?? 206) - (cue.visualT ?? cue.t)) / ((next?.t ?? duration) - cue.t);
  });

  const layout = h('<div class="city-view"><span class="city-heading">เมืองจำลอง · ข้อมูลสมมติ</span><div class="city-frame"><div class="city-map"><img class="city-art" src="assets/city/map.webp?v=2" alt="ผังเมืองจำลองจากมุมสูง"><canvas class="city-routes" aria-hidden="true"></canvas><div class="city-markers"></div><div class="city-cast"></div></div><div class="city-camera"></div></div><aside class="city-info"><div class="city-group"></div><h3></h3><p></p><ol class="city-steps"></ol><div class="city-inset"></div></aside></div>');
  const find = selector => layout.querySelector(selector);
  const map = find('.city-map');
  const routes = find('.city-routes');
  const routeScale = 2;
  routes.width = mapWidth * routeScale;
  routes.height = mapHeight * routeScale;
  const context = routes.getContext('2d');
  const markers = find('.city-markers');
  const cast = find('.city-cast');
  const panel = find('.city-info');
  const inset = find('.city-inset');
  const steps = find('.city-steps');
  const cameraLabel = find('.city-camera');
  function setPosition(el, x, y) {
    el.style.left = x + 'px';
    el.style.top = y + 'px';
  }

  Object.entries(sites).forEach(([key, site]) => {
    const node = document.createElement('div');
    if (site.logo) {
      node.className = 'city-hub-node ' + (site.hubStyle === 'shield' ? 'city-hub-shield' : 'city-hub-thani');
      node.innerHTML = '<span class="city-hub-tag" hidden></span><div class="city-hub-orb"><img src="' + site.logo + '" alt=""></div><span class="city-hub-label"></span>';
      node.querySelector('.city-hub-label').textContent = site.name;
      site.tagEl = node.querySelector('.city-hub-tag');
    } else {
      node.className = 'city-location';
      const text = document.createElement('span');
      text.textContent = site.name;
      node.append(text);
    }
    node.dataset.site = key;
    node.hidden = true;
    setPosition(node, ...site.at);
    markers.append(node);
    site.element = node;
  });

  const castSlots = Array.from({ length: Math.max(...timeline.map(beat => beat.cast.length)) }, () => {
    const person = document.createElement('div');
    person.className = 'city-person';
    const image = document.createElement('img');
    image.alt = '';
    const role = document.createElement('span');
    role.className = 'city-person-role';
    const notice = document.createElement('span');
    notice.className = 'city-person-notice';
    person.append(image, role, notice);
    cast.append(person);
    return { person, image, role, notice };
  });

  const schoolReport = document.createElement('div');
  schoolReport.className = 'city-school-report';
  schoolReport.innerHTML = '<span>School Shield</span><span>สแกน QR Code</span>';
  const schoolPlan = document.createElement('div');
  schoolPlan.className = 'city-school-plan';
  schoolPlan.innerHTML = '<div>อาคาร A</div><div class="city-school-target">อาคาร B<span>ชั้น 2</span></div><div class="city-school-yard">ลานหน้าโรงเรียน</div>';
  const dispatchWrap = document.createElement('div');
  const dispatchMap = document.createElement('div');
  dispatchMap.className = 'city-dispatch-map';
  dispatchMap.innerHTML = '<span class="city-dispatch-incident"></span><span></span><span></span>';
  const dispatchLegend = document.createElement('div');
  dispatchLegend.className = 'city-dispatch-legend';
  dispatchLegend.innerHTML = '<span><i class="dot-incident"></i>จุดเกิดเหตุ</span><span><i class="dot-patrol"></i>สายตรวจกำลังเข้าพื้นที่</span>';
  dispatchWrap.append(dispatchMap, dispatchLegend);
  const dispatchDots = [...dispatchMap.children];
  const insetPos = (node, x, y) => {
    node.style.left = 100 * x / mapWidth + '%';
    node.style.top = 100 * y / mapHeight + '%';
  };
  insetPos(dispatchDots[0], ...sites.incident.at);

  function activate(beat) {
    layout.dataset.beat = beat.key;
    panel.dataset.side = beat.side ?? (beat.focus[0] > 905 ? 'left' : 'right');
    panel.style.setProperty('--beat-color', colors[beat.color]);
    const group = groups[beat.group];
    find('.city-group').textContent = group?.[0] ?? 'ภาพรวมชุมชน';
    panel.querySelector('h3').textContent = beat.title;
    panel.querySelector('p').textContent = beat.note;
    steps.replaceChildren(...(group?.[1] ?? []).map(title => {
      const item = document.createElement('li');
      item.textContent = title;
      return item;
    }));
    const views = { school: schoolPlan, dispatch: dispatchWrap, 'school-report': schoolReport };
    inset.replaceChildren(...(beat.inset ? [views[beat.inset]] : []));
    Object.entries(sites).forEach(([key, site]) => {
      site.element.hidden = !beat.pins.includes(key);
      if (site.tagEl) {
        const tagText = key === 'hub' ? beat.hubTag : key === 'shield' ? beat.shieldTag : '';
        site.tagEl.hidden = !tagText;
        if (tagText) {
          site.tagEl.textContent = tagText;
          site.tagEl.style.setProperty('--hub-tag-color', colors[beat.color]);
        }
      }
    });
    beat.cast.forEach((actor, i) => {
      const slot = castSlots[i];
      const path = 'assets/city/' + actor.role + '.webp';
      if (slot.image.getAttribute('src') !== path) slot.image.src = path;
      slot.person.classList.toggle('city-student', actor.role === 'student');
      slot.role.textContent = actor.who || roleNames[actor.role] || '';
      slot.notice.hidden = !actor.color;
      if (actor.color) {
        slot.notice.style.setProperty('--notice-color', colors[actor.color]);
        slot.notice.textContent = actor.label || phones[actor.color];
      }
    });
    castSlots.forEach((slot, i) => { slot.person.hidden = i >= beat.cast.length; });
  }

  function sample(path, fraction) {
    if (path.length === 1 || fraction <= 0) return path[0];
    if (fraction >= 1) return path[path.length - 1];
    const parts = path.slice(1).map((point, i) => Math.hypot(point[0] - path[i][0], point[1] - path[i][1]));
    const length = parts.reduce((sum, part) => sum + part, 0);
    let remain = fraction * length;
    let i = 0;
    while (i < parts.length - 1 && remain > parts[i]) remain -= parts[i++];
    const f = remain / parts[i];
    return [lerp(path[i][0], path[i + 1][0], f), lerp(path[i][1], path[i + 1][1], f)];
  }

  function getSmoothCurve(link) {
    if (link._curve) return link._curve;
    const raw = [];
    for (const pt of link.points) {
      const last = raw[raw.length - 1];
      if (!last || Math.hypot(pt[0] - last[0], pt[1] - last[1]) > 0.5) raw.push(pt);
    }
    const pts = [];
    const pushPt = (x, y) => {
      const prev = pts[pts.length - 1];
      const d = prev ? Math.hypot(x - prev.x, y - prev.y) : 0;
      if (!prev || d > 0.25) pts.push({ x, y, dist: prev ? prev.dist + d : 0 });
    };
    const sampleLine = (a, b) => {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const steps = Math.max(2, Math.ceil(len / 3));
      for (let i = 0; i <= steps; i++) {
        const q = i / steps;
        pushPt(lerp(a[0], b[0], q), lerp(a[1], b[1], q));
      }
    };
    const sampleQuad = (p0, p1, p2) => {
      const approx = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) + Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const steps = Math.max(8, Math.ceil(approx / 2.5));
      for (let i = 0; i <= steps; i++) {
        const q = i / steps, u = 1 - q;
        pushPt(
          u * u * p0[0] + 2 * u * q * p1[0] + q * q * p2[0],
          u * u * p0[1] + 2 * u * q * p1[1] + q * q * p2[1]
        );
      }
    };
    if (raw.length <= 2) {
      if (raw.length === 1) pushPt(raw[0][0], raw[0][1]);
      else sampleLine(raw[0], raw[1]);
    } else {
      let cur = raw[0];
      for (let i = 1; i < raw.length - 1; i++) {
        const pPrev = raw[i - 1], pCur = raw[i], pNext = raw[i + 1];
        const vx1 = pCur[0] - pPrev[0], vy1 = pCur[1] - pPrev[1];
        const vx2 = pNext[0] - pCur[0], vy2 = pNext[1] - pCur[1];
        const lenIn = Math.hypot(vx1, vy1), lenOut = Math.hypot(vx2, vy2);
        const r = Math.min(34, lenIn * 0.42, lenOut * 0.42);
        const startC = [pCur[0] - (vx1 / lenIn) * r, pCur[1] - (vy1 / lenIn) * r];
        const endC = [pCur[0] + (vx2 / lenOut) * r, pCur[1] + (vy2 / lenOut) * r];
        sampleLine(cur, startC);
        sampleQuad(startC, pCur, endC);
        cur = endC;
      }
      sampleLine(cur, raw[raw.length - 1]);
    }
    link._curve = { pts, totalLength: pts.length ? pts[pts.length - 1].dist : 0 };
    return link._curve;
  }

  function posAtDist(pts, totalLength, target) {
    const d = clamp(target, 0, totalLength);
    let lo = 0, hi = pts.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (pts[mid].dist <= d) lo = mid; else hi = mid;
    }
    const a = pts[lo], b = pts[hi];
    const span = b.dist - a.dist;
    const f = span > 1e-6 ? (d - a.dist) / span : 0;
    return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f) };
  }

  function sampleCurveAtDist(curve, d) {
    const { pts, totalLength } = curve;
    const pos = posAtDist(pts, totalLength, d);
    const delta = Math.min(6, totalLength * 0.15);
    const pBefore = posAtDist(pts, totalLength, Math.max(0, d - delta));
    const pAfter = posAtDist(pts, totalLength, Math.min(totalLength, d + delta));
    const angle = Math.atan2(pAfter.y - pBefore.y, pAfter.x - pBefore.x);
    return { x: pos.x, y: pos.y, angle };
  }

  function traceCurveRange(pts, maxDist) {
    context.beginPath();
    context.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].dist <= maxDist) {
        context.lineTo(pts[i].x, pts[i].y);
      } else {
        const a = pts[i - 1], b = pts[i];
        const span = b.dist - a.dist;
        const f = span > 1e-6 ? clamp((maxDist - a.dist) / span) : 0;
        context.lineTo(lerp(a.x, b.x, f), lerp(a.y, b.y, f));
        break;
      }
    }
  }

  function drawWireLabel(text, x, y, s, pal, labelAlpha) {
    context.save();
    context.globalAlpha = labelAlpha;
    context.font = '600 ' + (13.5 * s).toFixed(1) + 'px Prompt, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const padX = 9 * s;
    const w = context.measureText(text).width + padX * 2;
    const h = 23 * s;
    const rx = x - w / 2, ry = y - h / 2, r = h / 2;
    context.beginPath();
    context.moveTo(rx + r, ry);
    context.arcTo(rx + w, ry, rx + w, ry + h, r);
    context.arcTo(rx + w, ry + h, rx, ry + h, r);
    context.arcTo(rx, ry + h, rx, ry, r);
    context.arcTo(rx, ry, rx + w, ry, r);
    context.closePath();
    context.fillStyle = 'rgba(10, 24, 38, 0.94)';
    context.fill();
    context.lineWidth = 1.5 * s;
    context.strokeStyle = pal.main;
    context.stroke();
    context.fillStyle = pal.hi;
    context.fillText(text, x, y + 0.5 * s);
    context.restore();
  }

  function drawConnection(link, elapsed, zoom) {
    const progress = clamp((elapsed - link.from) / (link.to - link.from));
    if (progress <= 0 || progress >= 1) return;
    const curve = getSmoothCurve(link);
    if (curve.totalLength < 1 || curve.pts.length < 2) return;

    const pal = arrowPalette[link.color] || arrowPalette.teal;
    const fadeIn = clamp(progress * 14);
    const fadeOut = clamp((1 - progress) * 8);
    const alpha = Math.min(fadeIn, fadeOut, 1);
    const reveal = EASE.out(clamp(progress / 0.30));
    const tipDist = curve.totalLength * reveal;

    const s = 1 / zoom;
    const headLen = Math.min(20 * s, Math.max(11 * s, curve.totalLength * 0.24));
    const headHalfW = headLen * 0.56;
    const shaftEnd = Math.max(0, tipDist - headLen * 0.62);

    context.save();
    context.lineCap = 'round';
    context.lineJoin = 'round';

    if (shaftEnd > 0.5 * s) {
      traceCurveRange(curve.pts, shaftEnd);
      context.save();
      context.globalAlpha = alpha * 0.72;
      context.strokeStyle = 'rgba(6, 16, 28, 0.38)';
      context.lineWidth = 14.5 * s;
      context.shadowColor = 'rgba(0, 0, 0, 0.42)';
      context.shadowBlur = 7 * s;
      context.shadowOffsetY = 2.5 * s;
      context.stroke();
      context.restore();

      traceCurveRange(curve.pts, shaftEnd);
      context.globalAlpha = alpha;
      context.strokeStyle = '#0a1b2c';
      context.lineWidth = 10 * s;
      context.stroke();

      traceCurveRange(curve.pts, shaftEnd);
      context.strokeStyle = pal.main;
      context.lineWidth = 5.4 * s;
      context.stroke();

      traceCurveRange(curve.pts, shaftEnd);
      context.globalAlpha = alpha * 0.6;
      context.strokeStyle = pal.hi;
      context.lineWidth = 1.6 * s;
      context.stroke();

      const step = 34 * s;
      const flow = (elapsed * 64 * s) % step;
      context.strokeStyle = pal.hi;
      context.lineWidth = 2.2 * s;
      for (let d = flow; d <= shaftEnd - 6 * s; d += step) {
        if (d < 10 * s) continue;
        const pt = sampleCurveAtDist(curve, d);
        const edgeFade = Math.min(clamp((d - 10 * s) / (8 * s)), clamp((shaftEnd - 6 * s - d) / (8 * s)));
        context.save();
        context.globalAlpha = alpha * (0.45 + 0.45 * edgeFade);
        context.translate(pt.x, pt.y);
        context.rotate(pt.angle);
        context.beginPath();
        context.moveTo(-3.6 * s, -3.2 * s);
        context.lineTo(1.8 * s, 0);
        context.lineTo(-3.6 * s, 3.2 * s);
        context.stroke();
        context.restore();
      }
    }

    const orig = curve.pts[0];
    context.globalAlpha = alpha;
    context.beginPath();
    context.arc(orig.x, orig.y, 5.5 * s, 0, Math.PI * 2);
    context.fillStyle = '#0a1b2c';
    context.fill();
    context.beginPath();
    context.arc(orig.x, orig.y, 3.2 * s, 0, Math.PI * 2);
    context.fillStyle = pal.main;
    context.fill();

    if (tipDist >= 6 * s) {
      const tip = sampleCurveAtDist(curve, tipDist);
      context.save();
      context.globalAlpha = alpha;
      context.translate(tip.x, tip.y);
      context.rotate(tip.angle);

      context.beginPath();
      context.moveTo(0, 0);
      context.lineTo(-headLen, -headHalfW);
      context.lineTo(-headLen * 0.72, 0);
      context.lineTo(-headLen, headHalfW);
      context.closePath();
      context.strokeStyle = '#0a1b2c';
      context.lineWidth = 3.8 * s;
      context.stroke();
      context.fillStyle = pal.main;
      context.fill();

      context.beginPath();
      context.moveTo(-headLen * 0.18, 0);
      context.lineTo(-headLen * 0.84, -headHalfW * 0.44);
      context.lineTo(-headLen * 0.64, 0);
      context.closePath();
      context.globalAlpha = alpha * 0.45;
      context.fillStyle = pal.hi;
      context.fill();
      context.restore();
    }

    if (reveal >= 0.90) {
      const endPt = curve.pts[curve.pts.length - 1];
      const cycle = (elapsed * 1.15) % 1;
      const ringR = lerp(5 * s, 21 * s, cycle);
      const ringAlpha = (1 - cycle) * alpha * 0.85;
      context.save();
      context.globalAlpha = ringAlpha;
      context.beginPath();
      context.arc(endPt.x, endPt.y, ringR, 0, Math.PI * 2);
      context.strokeStyle = '#0a1b2c';
      context.lineWidth = 4.2 * s;
      context.stroke();
      context.strokeStyle = pal.main;
      context.lineWidth = 2.2 * s;
      context.stroke();
      context.restore();
    }

    if (link.label && reveal >= 0.55) {
      const mid = sampleCurveAtDist(curve, curve.totalLength * (link.labelT ?? 0.5));
      const labelAlpha = clamp((reveal - 0.55) / 0.25) * alpha;
      drawWireLabel(link.label, mid.x, mid.y - 16 * s, s, pal, labelAlpha);
    }

    context.restore();
  }

  function cameraAt(index, elapsed) {
    const current = timeline[index].focus;
    if (!index) return current;
    const previous = timeline[index - 1].focus;
    const distance = Math.hypot(previous[0] - current[0], previous[1] - current[1]);
    const duration = distance > 410 ? 2.7 : 1.85;
    const transition = clamp(elapsed / duration);
    const interpolate = (a, b, q) => a.map((value, i) => lerp(value, b[i], EASE.io(q)));
    if (distance > 410 && previous !== wide && current !== wide) {
      return transition < .5 ? interpolate(previous, wide, transition * 2) : interpolate(wide, current, transition * 2 - 1);
    }
    return interpolate(previous, current, transition);
  }

  let currentIndex = -1;
  let previousStep = -2;
  S.f(time => {
    const index = Math.max(0, timeline.findLastIndex(beat => time >= beat.time));
    const beat = timeline[index];
    const realElapsed = Math.max(0, time - beat.time);
    const elapsed = realElapsed * beat.pace;
    if (index !== currentIndex) {
      activate(beat);
      currentIndex = index;
      previousStep = -2;
    }
    const step = beat.follow && elapsed >= beat.follow[0] ? beat.follow[1] : beat.step;
    if (step !== previousStep) {
      [...steps.children].forEach((item, i) => {
        item.classList.toggle('city-step-current', step === i);
        item.classList.toggle('city-step-complete', i < step);
      });
      previousStep = step;
    }

    const introduction = index === 0 ? .85 : 0;
    const reveal = EASE.out(clamp((realElapsed - introduction) / .55));
    const untilNext = (timeline[index + 1]?.time ?? duration) - time;
    const fade = EASE.io(clamp(untilNext / .35));
    panel.style.opacity = reveal * fade;
    panel.style.transform = 'translateY(' + (18 * (1 - reveal)) + 'px)';

    const [cx, cy, zoomAtReference] = cameraAt(index, elapsed);
    const zoom = wideScale * (1 + (zoomAtReference / wide[2] - 1) * .81);
    const bound = (length, frame, position) => length < frame ? (frame - length) / 2 : Math.max(frame - length, Math.min(0, position));
    const left = bound(mapWidth * zoom, frameWidth, frameWidth / 2 - cx * zoom);
    const top = bound(mapHeight * zoom, frameHeight, frameHeight / 2 - cy * zoom);
    map.style.transform = 'translate(' + left + 'px,' + top + 'px) scale(' + zoom + ')';
    map.style.setProperty('--inverse-zoom', 1 / zoom);
    map.style.setProperty('--hub-scale', Math.pow(wideScale / zoom, .55));
    map.style.setProperty('--person-scale', Math.pow(wideScale / zoom, .25));
    const shot = zoom / wideScale < 1.07 ? 'ภาพมุมกว้าง' : 'ขยายเฉพาะจุด';
    if (cameraLabel.textContent !== shot) cameraLabel.textContent = shot;

    beat.cast.forEach((actor, i) => {
      const fraction = actor.from === actor.to ? 0 : clamp((elapsed - actor.from) / (actor.to - actor.from));
      const [x, y] = sample(actor.path, fraction);
      const slot = castSlots[i];
      const moving = fraction > 0 && fraction < 1;
      setPosition(slot.person, x, y);
      slot.person.style.zIndex = Math.round(y);
      slot.person.style.setProperty('--bob', moving ? Math.sin(elapsed * 14) * 1.8 - 1.8 + 'px' : '0px');
      const next = sample(actor.path, fraction + .018);
      slot.person.classList.toggle('city-person-left', moving && next[0] < x - .05);
      if (beat.inset === 'dispatch' && i > 0) insetPos(dispatchDots[i], x, y);
      if (actor.color) {
        const pulse = (Math.sin(elapsed * 4.5 - i * .65) + 1) * .5;
        slot.notice.style.opacity = .75 + pulse * .25;
        slot.notice.style.setProperty('--signal-glow', (4 + pulse * 9) + 'px');
      }
    });
    context.setTransform(routeScale, 0, 0, routeScale, 0, 0);
    context.clearRect(0, 0, mapWidth, mapHeight);
    beat.wires?.forEach(link => drawConnection(link, elapsed, zoom));
  });
})();
