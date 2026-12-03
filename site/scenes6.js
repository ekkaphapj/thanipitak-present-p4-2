/* เมืองจำลอง. จุดอ้างอิงทั้งหมดใช้พิกเซลบนภาพเมืองขนาด 1672 × 941 */
(function () {
  const duration = narratedDuration('city3d', 206);
  const S = scene('city3d', nextStart(duration), duration, 'mix');
  const mapWidth = 1672, mapHeight = 941;
  const frameWidth = W, frameHeight = H;
  const wide = [mapWidth / 2, mapHeight / 2, 1280 / mapWidth];
  const wideScale = Math.max(frameWidth / mapWidth, frameHeight / mapHeight);
  const sites = {
    police: { at: [214, 298], name: 'สถานีตำรวจ' },
    health: { at: [379, 108], name: 'โรงพยาบาล' },
    hub: { at: [750, 355], name: 'ธานีพิทักษ์', logo: true },
    school: { at: [1412, 454], name: 'โรงเรียน' },
    home: { at: [597, 548], name: 'บ้านที่ติดตามอาการ' },
    tip: { at: [1122, 610], name: 'บ้านตามพิกัดเบาะแส' },
    headmanOffice: { at: [876, 560], name: 'ที่ทำการผู้ใหญ่บ้าน' },
    incident: { at: [930, 729], name: 'จุดรับแจ้งเหตุ' },
    building: { at: [1378, 413], name: 'ตึก B · ชั้น 2' },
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
  const home = {
    family: [596, 682], patient: [638, 686], nurse: [546, 675], volunteer: [496, 673],
  };
  const patrolOrigin = [411, 633];
  const patrolRoute = [[411, 633], [445, 664], [552, 683], [729, 705], [863, 724]];
  const schoolGate = [1363, 751];
  const track = (role, from, to, path, color, label, who) => ({role, from, to, path, color, label, who});
  const at = (role, x, y, color, label, who) => track(role, 0, 0, [[x, y]], color, label, who);
  const wire = (from, to, color, points) => ({from, to, color, points});
  const local = {
    family: at('relative', ...home.family),
    patient: at('resident', ...home.patient),
    nurse: at('nurse', ...home.nurse),
    volunteer: at('volunteer', ...home.volunteer),
    police: at('police', 230, 440),
    responder: at('police', 414, 640, undefined, undefined, 'สายตรวจ'),
    health: at('nurse', 365, 245),
    headman: at('headman', 880, 708),
    caller: at('relative', 966, 747, undefined, undefined, 'ผู้แจ้งเหตุ'),
    teacher: at('teacher', 1288, 557),
    student: at('student', 1340, 587),
  };
  const groups = {
    data: ['ข้อมูลร่วมกัน', ['ลงข้อมูล', 'ตรวจสอบ', 'บันทึกเข้าระบบ']],
    visit: ['ตรวจเยี่ยมที่บ้าน', ['ดูข้อมูลก่อนออกเยี่ยม', 'พบผู้ป่วยและญาติ', 'บันทึกผลการเยี่ยม']],
    risk: ['ติดตามอาการในพื้นที่', ['ญาติส่งรายงาน', 'แจ้งทีมเมื่อเสี่ยงสูง', 'ตรวจเยี่ยมร่วมกัน']],
    tips: ['แจ้งเบาะแสยาเสพติด', ['รับเบาะแสหลายช่องทาง', 'เจ้าหน้าที่ตรวจสอบพิกัด', 'ผู้แจ้งติดตามผล']],
    sos: ['แจ้งเหตุในชุมชน', ['โทรและประสานตามขั้นตอน', 'ส่งพิกัดผ่าน Police Shield', 'ศูนย์เห็นสายตรวจที่กำลังไป']],
    school: ['แจ้งเหตุในโรงเรียน', ['แจ้งเหตุและเลือกอาคาร', 'ตำรวจเห็นแผนผัง', 'ประกาศพร้อมเตือนมือถือ', 'ครูพานักเรียนไปทางออก']],
    medical: ['ช่วยเหลือผู้ป่วย', ['ญาติหรือเพื่อนบ้านกดแจ้ง', 'ทีมในพื้นที่เข้าช่วย']],
  };
  const timeline = [
    {
      key: 'overview', side: 'right', focus: wide, pins: ['police', 'health', 'hub', 'school', 'headmanOffice'], color: 'teal',
      title: 'หนึ่งชุมชน หลายฝ่ายดูแล', note: 'ดูว่าแต่ละฝ่ายใช้ข้อมูลและรับแจ้งเหตุร่วมกันอย่างไร',
      cast: [local.police, local.health, local.family, local.headman, local.teacher],
    },
    {
      key: 'register', group: 'data', step: 0, focus: [598, 570, 1.05], pins: ['home'], color: 'teal',
      title: 'เริ่มที่หน้าบ้าน', note: 'ญาติ อสม. และเจ้าหน้าที่ช่วยกันลงข้อมูลเบื้องต้น',
      cast: [at('relative', ...home.family, 'teal', 'ลงข้อมูล'), local.patient, at('volunteer', ...home.volunteer, 'teal', 'ช่วยบันทึก')],
      wires: [
        wire(1.4, 7.1, 'teal', [[596, 682], [546, 680], [485, 668]]),
        wire(2.2, 7.1, 'teal', [[496, 673], [468, 662], [435, 650], [452, 575]]),
      ],
    },
    {
      key: 'verify', group: 'data', step: 1, focus: [510, 410, .94], pins: ['police', 'hub', 'headmanOffice'], color: 'teal',
      title: 'ตำรวจตรวจสอบก่อน', note: 'ข้อมูลที่ตรวจสอบแล้วจึงเข้าสู่ระบบธานีพิทักษ์',
      follow: [4.6, 2],
      cast: [at('police', 230, 440, 'teal', 'ตรวจสอบ'), local.headman],
      wires: [
        wire(.6, 3.6, 'blue', [[596, 660], [417, 649], [476, 439], [230, 440]]),
        wire(4.1, 7.4, 'teal', [[230, 440], [466, 449], [544, 410], [750, 355]]),
      ],
    },
    {
      key: 'visit', group: 'visit', step: 0, focus: [548, 620, 1.13], pins: ['home', 'hub'], color: 'teal',
      title: 'ใช้ข้อมูลชุดเดียวกัน', note: 'สาธารณสุขและ อสม. นัดหมายแล้วไปเยี่ยมผู้ป่วยและญาติ',
      follow: [4.6, 1],
      cast: [
        local.family, local.patient,
        track('nurse', 2.6, 6.9, [[448, 660], [492, 668], home.nurse]),
        track('volunteer', 3.2, 7.5, [[392, 646], [446, 660], home.volunteer]),
      ],
      wires: [
        wire(.4, 3.6, 'teal', [[750, 355], [536, 476], [470, 648], [448, 660]]),
        wire(2.5, 8.5, 'teal', [[419, 658], [472, 669], [546, 675]]),
      ],
    },
    {
      key: 'record', group: 'visit', step: 2, focus: [603, 560, 1.06], pins: ['hub', 'home'], color: 'teal',
      title: 'บันทึกผลหลังเยี่ยม', note: 'ทีมที่มีสิทธิ์เปิดดูความคืบหน้าได้จากข้อมูลชุดเดียวกัน',
      cast: [local.family, local.patient, at('nurse', ...home.nurse, 'teal', 'บันทึกผล'), local.volunteer],
      wires: [wire(1.1, 6.7, 'teal', [[546, 675], [484, 666], [536, 476], [750, 355]])],
    },
    {
      key: 'daily', group: 'risk', step: 0, focus: [610, 638, 1.21], pins: ['home', 'hub'], color: 'teal',
      title: 'รายงานจากมือถือ', note: 'ญาติส่งข้อมูลอาการประจำวันจากที่บ้าน',
      cast: [at('relative', ...home.family, 'teal', 'ส่งรายงาน'), local.patient],
      wires: [wire(1.8, 6.2, 'teal', [[596, 682], [505, 668], [536, 476], [750, 355]])],
    },
    {
      key: 'risk', group: 'risk', step: 1, focus: wide, pins: ['home', 'police', 'health', 'hub', 'headmanOffice'], color: 'red',
      title: 'พบความเสี่ยงสูง', note: 'ระบบเตือนเฉพาะตำรวจ สาธารณสุข อสม. และผู้นำชุมชนที่ดูแลพื้นที่',
      cast: [
        at('relative', ...home.family, 'red', 'เสี่ยงสูง'), local.patient,
        at('police', 230, 440, 'red', 'รับแจ้งเตือน'), at('nurse', 365, 245, 'red', 'รับแจ้งเตือน'),
        at('volunteer', 472, 661, 'red', 'รับแจ้งเตือน'), at('headman', 880, 708, 'red', 'รับแจ้งเตือน'),
      ],
      wires: [
        wire(.9, 4.8, 'red', [[596, 682], [500, 665], [536, 476], [750, 355]]),
        wire(3.0, 9.8, 'red', [[750, 355], [520, 420], [230, 440]]),
        wire(3.3, 9.8, 'red', [[750, 355], [560, 290], [365, 245]]),
        wire(3.6, 9.8, 'red', [[750, 355], [536, 476], [472, 661]]),
        wire(3.9, 9.8, 'red', [[750, 355], [815, 480], [835, 650], [880, 708]]),
      ],
    },
    {
      key: 'assemble', group: 'risk', step: 2, focus: [581, 633, 1.15], pins: ['home'], color: 'teal',
      title: 'ทีมพื้นที่มาเยี่ยมร่วมกัน', note: 'ผู้ได้รับแจ้งมาประเมินอาการและประสานการดูแล',
      cast: [
        local.family, local.patient,
        track('nurse', 1.4, 5.1, [[452, 660], [492, 668], home.nurse]),
        track('volunteer', 1.6, 5.6, [[394, 646], [448, 660], home.volunteer]),
        track('headman', 1.1, 5, [[880, 708], [760, 694], [684, 689]]),
      ],
    },
    {
      key: 'tips', group: 'tips', step: 0, focus: [1080, 598, .91], pins: ['tip', 'hub'], color: 'amber',
      title: 'เบาะแสชี้ไปบ้านหลังเดียวกัน', note: 'ผู้แจ้งส่งข้อมูลคนละช่องทาง เจ้าหน้าที่เฉพาะพื้นที่จึงเห็นเบาะแส',
      cast: [
        at('relative', 820, 704, 'amber', 'ส่งเบาะแส', 'ผู้แจ้งเบาะแส'),
        at('resident', 1198, 739, 'amber', 'ส่งเบาะแส', 'ประชาชน'),
        at('headman', 1330, 710, 'amber', 'ส่งเบาะแส', 'ผู้ใหญ่บ้าน'),
      ],
      wires: [
        wire(1.1, 7.8, 'amber', [[820, 704], [960, 722], [1095, 728], [1110, 704]]),
        wire(2.2, 8.2, 'amber', [[1198, 739], [1155, 732], [1135, 704]]),
        wire(3.3, 8.6, 'amber', [[1330, 710], [1295, 756], [1165, 744], [1122, 716]]),
        wire(4.4, 9.2, 'teal', [[1122, 695], [1068, 560], [925, 445], [750, 355]]),
      ],
    },
    {
      key: 'investigate', group: 'tips', step: 1, focus: [1053, 680, 1.11], pins: ['tip'], color: 'amber',
      title: 'ตรวจสอบก่อนดำเนินการ', note: 'เมื่อตรวจสอบข้อเท็จจริงแล้ว เจ้าหน้าที่จึงจับกุม',
      cast: [
        track('police', 1.2, 5.8, [[818, 711], [945, 728], [1037, 741], [1092, 744]], undefined, undefined, 'ตำรวจ'),
        track('police', 1.6, 6.1, [[777, 708], [910, 720], [1009, 737], [1046, 743]], undefined, undefined, 'ตำรวจ'),
        at('resident', 1140, 744, undefined, undefined, 'เป้าหมาย'),
      ],
    },
    {
      key: 'track', group: 'tips', step: 2, focus: [1043, 695, .94], pins: ['tip'], color: 'teal',
      title: 'ผู้แจ้งเปิดดูสถานะได้', note: 'รับเรื่อง → ตรวจสอบ → ดำเนินการแล้ว',
      cast: [at('relative', 820, 704, 'teal', 'ดูสถานะ', 'ผู้แจ้งเบาะแส'), at('police', 1092, 744)],
    },
    {
      key: 'legacy', group: 'sos', step: 0, focus: wide, pins: ['incident', 'police'], color: 'amber',
      title: 'เมื่อโทรแจ้งตามขั้นตอนเดิม', note: 'ศูนย์สอบถามข้อมูลและวิทยุประสานสายตรวจก่อนออกไปที่เกิดเหตุ',
      cast: [
        at('relative', 966, 747, 'amber', 'โทรแจ้งเหตุ', 'ผู้แจ้งเหตุ'),
        at('police', 230, 440, 'amber', 'วิทยุประสาน', 'ตำรวจ'),
        local.responder,
      ],
      wires: [
        wire(1, 6.4, 'amber', [[930, 729], [428, 673], [483, 446], [230, 440]]),
        wire(5.4, 9.8, 'amber', [[230, 440], [450, 446], [414, 640]]),
      ],
    },
    {
      key: 'sos', group: 'sos', step: 1, focus: [782, 628, .98], pins: ['incident', 'police'], color: 'blue',
      title: 'ส่งพิกัดถึงสายตรวจพร้อมกัน', note: 'สายตรวจที่เข้าเวรในพื้นที่ได้รับแจ้งบนมือถือและกดรับเหตุได้',
      cast: [
        at('relative', 966, 747, 'blue', 'ส่งพิกัด SOS', 'ผู้แจ้งเหตุ'),
        at('police', ...patrolOrigin, 'blue', 'รับแจ้งเหตุ', 'สายตรวจ'),
        at('police', 683, 706, 'blue', 'รับแจ้งเหตุ', 'สายตรวจ'),
        at('police', 230, 440, 'blue', 'ศูนย์สั่งการ', 'ตำรวจ'),
      ],
      wires: [
        wire(1.4, 8.8, 'blue', [[930, 729], [695, 704], [444, 664], patrolOrigin]),
        wire(1.4, 8.8, 'blue', [[930, 729], [823, 716], [683, 706]]),
        wire(1.4, 8.8, 'blue', [[930, 729], [475, 665], [483, 446], [230, 440]]),
      ],
    },
    {
      key: 'dispatch', group: 'sos', step: 2, focus: [770, 665, .95], pins: ['incident'], color: 'blue', inset: 'dispatch',
      title: 'ศูนย์เห็นเหตุและสายตรวจ', note: 'จุดสีส้มคือพิกัดเหตุ จุดสีน้ำเงินคือสายตรวจที่กำลังเดินทาง',
      cast: [
        local.caller,
        track('police', 1.2, 8.9, patrolRoute, undefined, undefined, 'สายตรวจ'),
        track('police', 1.5, 7.5, [[683, 706], [764, 718], [908, 732]], undefined, undefined, 'สายตรวจ'),
      ],
      wires: [
        wire(1.2, 10.9, 'blue', patrolRoute),
        wire(1.5, 10.5, 'blue', [[683, 706], [764, 718], [908, 732]]),
      ],
    },
    {
      key: 'school', group: 'school', step: 0, focus: [1145, 455, .90], pins: ['school', 'building', 'hub'], color: 'blue', inset: 'school-report',
      title: 'ครูและนักเรียนแจ้งเหตุได้', note: 'แจ้งจากมือถือหรือสแกนคิวอาร์โค้ด แล้วระบุอาคารที่เกิดเหตุ',
      cast: [at('teacher', 1288, 557, 'blue', 'แจ้งเหตุ'), local.student, at('student', 1425, 600)],
      wires: [
        wire(1.6, 8.7, 'blue', [[1288, 557], [1295, 488], [1378, 413]]),
        wire(3.4, 8.7, 'blue', [[1378, 413], [1060, 385], [750, 355]]),
      ],
    },
    {
      key: 'school-map', group: 'school', step: 1, focus: [1350, 419, 1.22], pins: ['building'], color: 'red', inset: 'school',
      title: 'ตำรวจรู้ตึกและชั้น', note: 'แผนผังแสดงตำแหน่ง ตึก B ชั้น 2 ให้ทีมที่เข้าช่วย',
      cast: [local.teacher, local.student],
    },
    {
      key: 'school-alert', group: 'school', step: 2, focus: [1303, 508, 1.01], pins: ['school', 'building'], color: 'amber',
      title: 'ประกาศพร้อมเตือนมือถือ', note: 'โรงเรียนใช้เสียงตามสายและส่งจุดเกิดเหตุให้ครูกับนักเรียน',
      cast: [
        at('teacher', 1288, 557, 'amber', 'รับแจ้งเตือน'),
        at('student', 1340, 587, 'amber', 'รับแจ้งเตือน'),
        at('student', 1425, 600, 'amber', 'รับแจ้งเตือน'),
      ],
      wires: [
        wire(1.4, 8.3, 'amber', [[1378, 413], [1313, 492], [1288, 557]]),
        wire(2.0, 8.7, 'amber', [[1378, 413], [1362, 505], [1340, 587]]),
        wire(2.6, 9.0, 'amber', [[1378, 413], [1405, 510], [1425, 600]]),
      ],
    },
    {
      key: 'evacuate', group: 'school', step: 3, focus: [1354, 622, 1.12], pins: ['school'], color: 'teal',
      title: 'ครูพานักเรียนออกทางลานหน้า', note: 'หลีกเลี่ยงอาคารที่เกิดเหตุ ตามแนวทาง หนี · ซ่อน · สู้',
      cast: [
        track('teacher', .8, 8, [[1288, 557], [1293, 626], [1323, 704], schoolGate]),
        track('student', 1.3, 9, [[1340, 587], [1336, 639], [1344, 705], [1389, 750]]),
        track('student', 1.7, 9.6, [[1425, 600], [1416, 658], [1412, 704], [1411, 746]]),
      ],
      wires: [wire(.8, 11, 'teal', [[1288, 557], [1293, 626], [1323, 704], schoolGate])],
    },
    {
      key: 'medical', group: 'medical', step: 0, focus: [535, 540, .94], pins: ['home', 'hub', 'police'], color: 'red',
      title: 'ญาติขอความช่วยเหลือ', note: 'กด Police Shield ส่งพิกัดเมื่อผู้ป่วยมีอาการที่อาจเป็นอันตราย',
      cast: [
        at('relative', ...home.family, 'red', 'กด SOS'), local.patient,
        at('police', 414, 640, 'blue', 'รับแจ้งเหตุ', 'สายตรวจ'),
        at('police', 230, 440, 'blue', 'รับแจ้งเหตุ', 'ตำรวจ'),
      ],
      wires: [
        wire(2.2, 10.2, 'red', [[596, 682], [464, 662], [414, 640]]),
        wire(2.6, 10.2, 'red', [[596, 682], [475, 660], [490, 450], [230, 440]]),
        wire(3.4, 10.2, 'teal', [[750, 355], [536, 476], [460, 580], [414, 640]]),
      ],
    },
    {
      key: 'medical-alert', group: 'medical', step: 1, focus: [610, 622, 1.02], pins: ['home'], color: 'teal',
      title: 'ทีมพื้นที่มาช่วยดูแล', note: 'ผู้รับผิดชอบเห็นพิกัดและข้อมูลที่จำเป็นก่อนเข้าช่วย',
      cast: [
        local.family, local.patient,
        track('police', 1.1, 6.7, [[394, 636], [456, 660], [496, 672]], 'blue', 'เข้าช่วยเหลือ', 'สายตรวจ'),
        track('nurse', 1.7, 7.3, [[446, 658], [496, 673], home.nurse]),
        track('headman', 2.1, 7.7, [[880, 708], [760, 694], [684, 689]]),
      ],
      wires: [
        wire(1.1, 9.5, 'teal', [[394, 636], [456, 660], [518, 672], [546, 675]]),
        wire(2.1, 9.5, 'teal', [[880, 708], [760, 694], [684, 689]]),
      ],
    },
    {
      key: 'closing', side: 'right', focus: wide, pins: ['police', 'health', 'hub', 'school', 'headmanOffice'], color: 'teal',
      title: 'ชุมชนเป็นสุข ประชาชนพอใจ', note: 'คนในชุมชนและเจ้าหน้าที่ช่วยกันบนข้อมูลชุดเดียวกัน',
      cast: [local.police, local.health, local.family, local.patient, local.headman, local.teacher],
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

  const layout = h('<div class="city-view"><span class="city-heading">เมืองจำลอง · ข้อมูลสมมติ</span><div class="city-frame"><div class="city-map"><img class="city-art" src="assets/city/map.webp" alt="ผังเมืองจำลองจากมุมสูง"><canvas class="city-routes" aria-hidden="true"></canvas><div class="city-markers"></div><div class="city-cast"></div></div><div class="city-camera"></div></div><aside class="city-info"><div class="city-group"></div><h3></h3><p></p><ol class="city-steps"></ol><div class="city-inset"></div></aside></div>');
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
  Object.values(sites).forEach(site => {
    const node = document.createElement('div');
    if (site.logo) {
      node.className = 'city-hub-node';
      node.innerHTML = '<div class="city-hub-orb"><img src="assets/thani-logo.png" alt=""></div><span class="city-hub-label"></span>';
      node.querySelector('.city-hub-label').textContent = site.name;
    } else {
      node.className = 'city-location';
      const text = document.createElement('span');
      text.textContent = site.name;
      node.append(text);
    }
    node.hidden = true;
    setPosition(node, ...site.at);
    markers.append(node);
    site.element = node;
  });
  const castSlots = Array.from({length: Math.max(...timeline.map(beat => beat.cast.length))}, () => {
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
    return {person, image, role, notice};
  });
  const schoolReport = document.createElement('div');
  schoolReport.className = 'city-school-report';
  schoolReport.innerHTML = '<span>แจ้งจากมือถือ</span><span>สแกน QR Code</span>';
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
    const views = {school: schoolPlan, dispatch: dispatchWrap, 'school-report': schoolReport};
    inset.replaceChildren(...(beat.inset ? [views[beat.inset]] : []));
    Object.entries(sites).forEach(([key, site]) => { site.element.hidden = !beat.pins.includes(key); });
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
      // 1. Soft dark ground shadow halo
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

      // 2. Crisp dark navy outer casing
      traceCurveRange(curve.pts, shaftEnd);
      context.globalAlpha = alpha;
      context.strokeStyle = '#0a1b2c';
      context.lineWidth = 10 * s;
      context.stroke();

      // 3. Vibrant colored inner shaft
      traceCurveRange(curve.pts, shaftEnd);
      context.strokeStyle = pal.main;
      context.lineWidth = 5.4 * s;
      context.stroke();

      // 4. Bright center sheen
      traceCurveRange(curve.pts, shaftEnd);
      context.globalAlpha = alpha * 0.6;
      context.strokeStyle = pal.hi;
      context.lineWidth = 1.6 * s;
      context.stroke();

      // 5. Animated flowing directional chevrons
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

    // 6. Origin anchor dot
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

    // 7. Stylized vector arrowhead at leading tip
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

    // 8. Destination arrival pulse ring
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
