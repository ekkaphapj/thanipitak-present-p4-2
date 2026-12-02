/* เมืองจำลอง. จุดอ้างอิงทั้งหมดใช้พิกเซลบนภาพเมืองขนาด 1672 × 941 */
(function () {
  const duration = narratedDuration('city3d', 206);
  const S = scene('city3d', nextStart(duration), duration, 'mix');
  const mapWidth = 1672, mapHeight = 941;
  const frameWidth = W, frameHeight = H;
  const wide = [mapWidth / 2, mapHeight / 2, 1280 / mapWidth];
  const wideScale = Math.max(frameWidth / mapWidth, frameHeight / mapHeight);
  const sites = {
    police: { at: [214, 351], name: 'สถานีตำรวจ' },
    health: { at: [379, 163], name: 'ศูนย์สุขภาพ' },
    hub: { at: [745, 429], name: 'ฐานข้อมูลกลาง' },
    school: { at: [1412, 454], name: 'โรงเรียน' },
    home: { at: [597, 574], name: 'บ้านที่ติดตามอาการ' },
    tip: { at: [1122, 652], name: 'บ้านตามพิกัดเบาะแส' },
    incident: { at: [930, 729], name: 'จุดรับแจ้งเหตุ' },
    building: { at: [1378, 413], name: 'ตึก B · ชั้น 2' },
  };
  const colors = { teal: '#68f1d0', blue: '#7ac7ff', amber: '#ffd382', red: '#ff947e' };
  const phones = { teal: 'ส่งข้อมูล', blue: 'รับแจ้ง', amber: 'ส่งเบาะแส', red: 'แจ้งเตือน' };
  const home = {
    family: [585, 681], patient: [618, 685], nurse: [548, 674], volunteer: [515, 675],
  };
  const patrolOrigin = [411, 633];
  const patrolRoute = [[411, 633], [445, 664], [552, 683], [729, 705], [863, 724]];
  const schoolGate = [1363, 751];
  const track = (role, from, to, path, color) => ({role, from, to, path, color});
  const at = (role, x, y, color) => track(role, 0, 0, [[x, y]], color);
  const wire = (from, to, color, points) => ({from, to, color, points});
  const local = {
    family: at('relative', ...home.family),
    patient: at('resident', ...home.patient),
    nurse: at('nurse', ...home.nurse),
    volunteer: at('volunteer', ...home.volunteer),
    police: at('police', 230, 440),
    responder: at('police', 414, 640),
    health: at('nurse', 365, 245),
    headman: at('headman', 768, 455),
    caller: at('relative', 966, 747),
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
      key: 'overview', side: 'right', focus: wide, pins: ['police', 'health', 'hub', 'school'], color: 'teal',
      title: 'หนึ่งชุมชน หลายฝ่ายดูแล', note: 'ดูว่าแต่ละฝ่ายใช้ข้อมูลและรับแจ้งเหตุร่วมกันอย่างไร',
      cast: [local.police, local.health, local.family, local.teacher],
    },
    {
      key: 'register', group: 'data', step: 0, focus: [598, 570, 1.05], pins: ['home'], color: 'teal',
      title: 'เริ่มที่หน้าบ้าน', note: 'ญาติ อสม. และเจ้าหน้าที่ช่วยกันลงข้อมูลเบื้องต้น',
      cast: [at('relative', ...home.family, 'teal'), local.patient, local.volunteer],
      wires: [wire(1.8, 7.1, 'teal', [[515, 675], [548, 682], [585, 681]])],
    },
    {
      key: 'verify', group: 'data', step: 1, focus: [510, 440, .96], pins: ['police', 'hub'], color: 'teal',
      title: 'ตำรวจตรวจสอบก่อน', note: 'ข้อมูลที่ตรวจสอบแล้วจึงเข้าสู่ฐานข้อมูลกลาง',
      follow: [4.6, 2],
      cast: [at('police', 230, 440, 'teal'), local.headman],
      wires: [
        wire(.6, 3.6, 'blue', [[589, 660], [417, 649], [476, 439], [230, 440]]),
        wire(4.1, 7.4, 'teal', [[230, 440], [466, 449], [544, 454], [745, 429]]),
      ],
    },
    {
      key: 'visit', group: 'visit', step: 0, focus: [548, 620, 1.13], pins: ['home'], color: 'teal',
      title: 'ใช้ข้อมูลชุดเดียวกัน', note: 'สาธารณสุขและ อสม. นัดหมายแล้วไปเยี่ยมผู้ป่วยและญาติ',
      follow: [4.6, 1],
      cast: [
        local.family, local.patient,
        track('nurse', 2.6, 6.9, [[433, 655], [478, 666], home.nurse]),
        track('volunteer', 3.2, 7.5, [[414, 643], [458, 655], home.volunteer]),
      ],
      wires: [wire(2.5, 8.5, 'teal', [[419, 658], [472, 669], [550, 679]])],
    },
    {
      key: 'record', group: 'visit', step: 2, focus: [603, 560, 1.06], pins: ['hub', 'home'], color: 'teal',
      title: 'บันทึกผลหลังเยี่ยม', note: 'ทีมที่มีสิทธิ์เปิดดูความคืบหน้าได้จากข้อมูลชุดเดียวกัน',
      cast: [local.family, local.patient, at('nurse', ...home.nurse, 'teal'), local.volunteer],
      wires: [wire(1.1, 6.7, 'teal', [[548, 674], [484, 666], [536, 476], [745, 429]])],
    },
    {
      key: 'daily', group: 'risk', step: 0, focus: [610, 638, 1.21], pins: ['home'], color: 'teal',
      title: 'รายงานจากมือถือ', note: 'ญาติส่งข้อมูลอาการประจำวันจากที่บ้าน',
      cast: [at('relative', ...home.family, 'teal'), local.patient],
    },
    {
      key: 'risk', group: 'risk', step: 1, focus: wide, pins: ['home', 'police', 'health', 'hub'], color: 'red',
      title: 'พบความเสี่ยงสูง', note: 'ระบบเตือนเฉพาะตำรวจ สาธารณสุข อสม. และผู้นำชุมชนที่ดูแลพื้นที่',
      cast: [
        at('relative', ...home.family, 'red'), local.patient,
        at('police', 230, 440, 'red'), at('nurse', 365, 245, 'red'),
        at('volunteer', 472, 661, 'red'), at('headman', 768, 455, 'red'),
      ],
      wires: [
        wire(2.1, 7.5, 'red', [[588, 681], [475, 660], [493, 453], [230, 440]]),
        wire(2.6, 7.8, 'red', [[588, 681], [475, 660], [545, 275], [365, 245]]),
        wire(3.2, 7.9, 'red', [[588, 681], [534, 675], [472, 661]]),
        wire(3.6, 8.7, 'red', [[588, 681], [475, 660], [535, 477], [768, 455]]),
      ],
    },
    {
      key: 'assemble', group: 'risk', step: 2, focus: [581, 633, 1.15], pins: ['home'], color: 'teal',
      title: 'ทีมพื้นที่มาเยี่ยมร่วมกัน', note: 'ผู้ได้รับแจ้งมาประเมินอาการและประสานการดูแล',
      cast: [
        local.family, local.patient,
        track('nurse', 1.4, 5.1, [[445, 655], [488, 665], home.nurse]),
        track('volunteer', 1.6, 5.6, [[415, 643], [464, 659], home.volunteer]),
        track('headman', 1.1, 5, [[724, 691], [677, 688], [654, 686]]),
      ],
    },
    {
      key: 'tips', group: 'tips', step: 0, focus: [1080, 598, .91], pins: ['tip'], color: 'amber',
      title: 'เบาะแสชี้ไปบ้านหลังเดียวกัน', note: 'ผู้แจ้งส่งข้อมูลคนละช่องทาง เจ้าหน้าที่เฉพาะพื้นที่จึงเห็นเบาะแส',
      cast: [at('relative', 820, 704, 'amber'), at('resident', 1198, 739, 'amber'), at('headman', 1330, 710, 'amber')],
      wires: [
        wire(1.1, 7.8, 'amber', [[820, 704], [949, 721], [1122, 739]]),
        wire(2.3, 8.3, 'amber', [[1198, 739], [1160, 737], [1122, 739]]),
        wire(3.6, 8.8, 'amber', [[1330, 710], [1303, 756], [1122, 739]]),
      ],
    },
    {
      key: 'investigate', group: 'tips', step: 1, focus: [1053, 680, 1.11], pins: ['tip'], color: 'amber',
      title: 'ตรวจสอบก่อนดำเนินการ', note: 'เมื่อตรวจสอบข้อเท็จจริงแล้ว เจ้าหน้าที่จึงจับกุม',
      cast: [
        track('police', 1.2, 5.8, [[818, 711], [945, 728], [1037, 741], [1092, 744]]),
        track('police', 1.6, 6.1, [[777, 708], [910, 720], [1009, 737], [1050, 743]]),
        at('resident', 1140, 744),
      ],
    },
    {
      key: 'track', group: 'tips', step: 2, focus: [1043, 695, .94], pins: ['tip'], color: 'teal',
      title: 'ผู้แจ้งเปิดดูสถานะได้', note: 'รับเรื่อง → ตรวจสอบ → ดำเนินการแล้ว',
      cast: [at('relative', 820, 704, 'teal'), at('police', 1092, 744)],
    },
    {
      key: 'legacy', group: 'sos', step: 0, focus: wide, pins: ['incident', 'police'], color: 'amber',
      title: 'เมื่อโทรแจ้งตามขั้นตอนเดิม', note: 'ศูนย์สอบถามข้อมูลและวิทยุประสานสายตรวจก่อนออกไปที่เกิดเหตุ',
      cast: [at('relative', 966, 747, 'amber'), local.police, local.responder],
      wires: [
        wire(1, 6.4, 'amber', [[930, 729], [428, 673], [483, 446], [230, 440]]),
        wire(5.4, 9.8, 'amber', [[230, 440], [450, 446], [414, 640]]),
      ],
    },
    {
      key: 'sos', group: 'sos', step: 1, focus: [782, 628, .98], pins: ['incident'], color: 'blue',
      title: 'ส่งพิกัดถึงสายตรวจพร้อมกัน', note: 'สายตรวจที่เข้าเวรในพื้นที่ได้รับแจ้งบนมือถือและกดรับเหตุได้',
      cast: [at('relative', 966, 747, 'blue'), at('police', ...patrolOrigin, 'blue'), at('police', 683, 706, 'blue')],
      wires: [
        wire(1.4, 8.8, 'blue', [[930, 729], [695, 704], [444, 664], patrolOrigin]),
        wire(1.4, 8.8, 'blue', [[930, 729], [823, 716], [683, 706]]),
      ],
    },
    {
      key: 'dispatch', group: 'sos', step: 2, focus: [770, 665, .95], pins: ['incident'], color: 'blue', inset: 'dispatch',
      title: 'ศูนย์เห็นเหตุและสายตรวจ', note: 'จุดสีส้มคือพิกัดเหตุ จุดสีน้ำเงินคือสายตรวจที่กำลังเดินทาง',
      cast: [
        local.caller,
        track('police', 1.2, 8.9, patrolRoute),
        track('police', 1.5, 7.5, [[683, 706], [764, 718], [908, 732]]),
      ],
      wires: [wire(1.2, 10.9, 'blue', patrolRoute)],
    },
    {
      key: 'school', group: 'school', step: 0, focus: [1330, 462, 1.11], pins: ['school'], color: 'blue', inset: 'school-report',
      title: 'ครูและนักเรียนแจ้งเหตุได้', note: 'แจ้งจากมือถือหรือสแกนคิวอาร์โค้ด แล้วระบุอาคารที่เกิดเหตุ',
      cast: [at('teacher', 1288, 557, 'blue'), local.student, at('student', 1396, 590)],
      wires: [wire(2, 8.7, 'blue', [[1288, 557], [1295, 488], [1378, 413]])],
    },
    {
      key: 'school-map', group: 'school', step: 1, focus: [1350, 419, 1.22], pins: ['building'], color: 'red', inset: 'school',
      title: 'ตำรวจรู้ตึกและชั้น', note: 'แผนผังแสดงตำแหน่ง ตึก B ชั้น 2 ให้ทีมที่เข้าช่วย',
      cast: [local.teacher, local.student],
    },
    {
      key: 'school-alert', group: 'school', step: 2, focus: [1303, 508, 1.01], pins: ['school', 'building'], color: 'amber',
      title: 'ประกาศพร้อมเตือนมือถือ', note: 'โรงเรียนใช้เสียงตามสายและส่งจุดเกิดเหตุให้ครูกับนักเรียน',
      cast: [at('teacher', 1288, 557, 'amber'), at('student', 1340, 587, 'amber'), at('student', 1396, 590, 'amber')],
      wires: [
        wire(1.4, 8.3, 'amber', [[1378, 413], [1313, 492], [1288, 557]]),
        wire(2.2, 9, 'amber', [[1378, 413], [1367, 505], [1340, 587]]),
      ],
    },
    {
      key: 'evacuate', group: 'school', step: 3, focus: [1354, 622, 1.12], pins: ['school'], color: 'teal',
      title: 'ครูพานักเรียนออกทางลานหน้า', note: 'หลีกเลี่ยงอาคารที่เกิดเหตุ ตามแนวทาง หนี · ซ่อน · สู้',
      cast: [
        track('teacher', .8, 8, [[1288, 557], [1293, 626], [1323, 704], schoolGate]),
        track('student', 1.3, 9, [[1340, 587], [1336, 639], [1344, 705], [1389, 750]]),
        track('student', 1.7, 9.6, [[1396, 590], [1397, 656], [1397, 702], [1411, 746]]),
      ],
      wires: [wire(.8, 11, 'teal', [[1288, 557], [1293, 626], [1323, 704], schoolGate])],
    },
    {
      key: 'medical', group: 'medical', step: 0, focus: [606, 636, 1.15], pins: ['home'], color: 'red',
      title: 'ญาติขอความช่วยเหลือ', note: 'กด Police Shield ส่งพิกัดเมื่อผู้ป่วยมีอาการที่อาจเป็นอันตราย',
      cast: [at('relative', ...home.family, 'red'), local.patient],
      wires: [wire(3.1, 10.6, 'red', [[585, 681], [464, 662], [414, 640]])],
    },
    {
      key: 'medical-alert', group: 'medical', step: 1, focus: [610, 622, 1.02], pins: ['home'], color: 'teal',
      title: 'ทีมพื้นที่มาช่วยดูแล', note: 'ผู้รับผิดชอบเห็นพิกัดและข้อมูลที่จำเป็นก่อนเข้าช่วย',
      cast: [
        local.family, local.patient,
        track('police', 1.1, 6.7, [[414, 640], [470, 662], [518, 672]], 'blue'),
        track('nurse', 1.7, 7.3, [[438, 654], [495, 673], home.nurse]),
        track('headman', 2.1, 7.7, [[733, 691], [680, 686], [654, 686]]),
      ],
      wires: [wire(1.1, 9.5, 'teal', [[414, 640], [470, 662], [518, 672], [555, 680]])],
    },
    {
      key: 'closing', side: 'right', focus: wide, pins: ['police', 'health', 'hub', 'school'], color: 'teal',
      title: 'ชุมชนเป็นสุข ประชาชนพอใจ', note: 'คนในชุมชนและเจ้าหน้าที่ช่วยกันบนข้อมูลชุดเดียวกัน',
      cast: [local.police, local.health, local.family, local.patient, local.teacher],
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
  routes.width = mapWidth;
  routes.height = mapHeight;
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
    node.className = 'city-location';
    const text = document.createElement('span');
    text.textContent = site.name;
    node.append(text);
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
    const notice = document.createElement('span');
    notice.className = 'city-person-notice';
    person.append(image, notice);
    cast.append(person);
    return {person, image, notice};
  });
  const schoolReport = document.createElement('div');
  schoolReport.className = 'city-school-report';
  schoolReport.innerHTML = '<span>แจ้งจากมือถือ</span><span>สแกน QR Code</span>';
  const schoolPlan = document.createElement('div');
  schoolPlan.className = 'city-school-plan';
  schoolPlan.innerHTML = '<div>อาคาร A</div><div class="city-school-target">อาคาร B<span>ชั้น 2</span></div><div class="city-school-yard">ลานหน้าโรงเรียน</div>';
  const dispatchMap = document.createElement('div');
  dispatchMap.className = 'city-dispatch-map';
  dispatchMap.innerHTML = '<span class="city-dispatch-incident"></span><span></span><span></span>';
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
    const views = {school: schoolPlan, dispatch: dispatchMap, 'school-report': schoolReport};
    inset.replaceChildren(...(beat.inset ? [views[beat.inset]] : []));
    Object.entries(sites).forEach(([key, site]) => { site.element.hidden = !beat.pins.includes(key); });
    beat.cast.forEach((actor, i) => {
      const slot = castSlots[i];
      const path = 'assets/city/' + actor.role + '.webp';
      if (slot.image.getAttribute('src') !== path) slot.image.src = path;
      slot.person.classList.toggle('city-student', actor.role === 'student');
      slot.notice.hidden = !actor.color;
      if (actor.color) {
        slot.notice.style.setProperty('--notice-color', colors[actor.color]);
        slot.notice.textContent = phones[actor.color];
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

  function drawConnection(link, elapsed, zoom) {
    const progress = clamp((elapsed - link.from) / (link.to - link.from));
    if (progress <= 0 || progress >= 1) return;
    const tint = colors[link.color];
    const opacity = Math.min(progress * 9, (1 - progress) * 7, 1);
    context.beginPath();
    link.points.forEach(([x, y], i) => i === 0 ? context.moveTo(x, y) : context.lineTo(x, y));
    context.setLineDash([10 / zoom, 9 / zoom]);
    context.lineDashOffset = -elapsed * 23;
    context.lineWidth = 5 / zoom;
    context.strokeStyle = '#142b42';
    context.globalAlpha = opacity * .72;
    context.stroke();
    context.lineWidth = 2.5 / zoom;
    context.strokeStyle = tint;
    context.globalAlpha = opacity;
    context.stroke();
    context.setLineDash([]);
    const [x, y] = sample(link.points, progress);
    context.beginPath();
    context.arc(x, y, 5.5 / zoom, 0, Math.PI * 2);
    context.fillStyle = tint;
    context.fill();
    context.globalAlpha = 1;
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
    context.clearRect(0, 0, mapWidth, mapHeight);
    beat.wires?.forEach(link => drawConnection(link, elapsed, zoom));
  });
})();
