// ระบบจำลอง: ข้อมูล กติกา ACD และภารกิจ (ไม่เกี่ยวกับการวาดหน้าจอ)
// กติกาที่ตรงกับของจริงอ้างจาก help.genesys.cloud ส่วนค่าที่ระบบจำลองกำหนดเองมีหมายเหตุ "ค่าของระบบจำลอง"
(() => {
  const KEY = 'gcsim.v2';
  const now = () => Date.now();
  const NUMBER = '+66 2 000 0100';
  const EVAL = ['All skills matching', 'Best available skills', 'Disregard skills, next agent'];
  const ACW = ['Optional', 'Mandatory, Discretionary', 'Mandatory, Time-boxed', 'Mandatory, Time-boxed no early exit', 'Agent Requested'];
  const STATUSES = ['Available', 'Busy', 'Away', 'Break', 'Meal', 'Meeting', 'Training', 'Out of Office'];
  const ROLES = [
    ['Employee', 'ระดับต่ำสุด ทุกคนได้อัตโนมัติและถอดออกไม่ได้'],
    ['User', 'สำหรับ agent ที่ทำงานกับลูกค้า'],
    ['Supervisor', 'สำหรับหัวหน้างานที่ดูแลทีมและดูรายงาน'],
    ['Admin', 'ควบคุมได้ทั้งระบบ'],
    ['Telephony Admin', 'ดูแลการตั้งค่าโทรศัพท์'],
    ['Quality Evaluator', 'ประเมินคุณภาพการสนทนา'],
    ['People Admin', 'ดูแลผู้ใช้และกลุ่ม'],
  ];
  // ค่าของระบบจำลอง: ระยะเวลาเหล่านี้ย่อให้สั้นเพื่อการฝึก
  const PATIENCE = 90000, BOT_TALK = 25000, LINE_GAP = 7000;
  const CUSTS = [
    { name: 'วิภา ส.', num: '+66 81 555 0142', topic: 'ถามสถานะพัสดุ', lines: ['สวัสดีค่ะ สั่งของไปตั้งแต่วันจันทร์ ยังไม่ได้รับเลยค่ะ', 'เลขคำสั่งซื้อ SM-1042 ค่ะ', 'ได้ค่ะ รอได้ค่ะ', 'ขอบคุณมากค่ะ'] },
    { name: 'ธนากร พ.', num: '+66 82 555 0177', topic: 'ขอคืนเงิน', lines: ['สวัสดีครับ ผมได้ของผิดสี อยากขอคืนเงินครับ', 'คำสั่งซื้อ SM-2210 ครับ สั่งสีดำ แต่ได้สีเทา', 'คืนเข้าบัตรใบเดิมได้ไหมครับ', 'โอเคครับ ขอบคุณครับ'] },
    { name: 'Emma W.', num: '+66 83 555 0119', topic: 'ถามราคาและโปรโมชัน', lines: ['Hi, I saw a bag on your website. Is the discount still on?', 'The Smile Tote, in green.', 'Great, I will order it today. Thanks!'] },
    { name: 'สมศรี ก.', num: '+66 84 555 0105', topic: 'ใบเสร็จผิด', lines: ['สวัสดีค่ะ ใบเสร็จที่ได้ ชื่อบริษัทสะกดผิดค่ะ', 'เลขคำสั่งซื้อ SM-3077 ค่ะ ต้องใช้ยื่นภาษี', 'ส่งมาทางอีเมลเดิมได้เลยค่ะ ขอบคุณค่ะ'] },
    { name: 'ปกรณ์ ว.', num: '+66 85 555 0163', topic: 'ลูกค้าไม่พอใจ ของส่งช้า', lines: ['ผมรอของมาสองอาทิตย์แล้วนะครับ ทำไมยังไม่ได้', 'โทรมาสามรอบแล้ว ต้องเล่าใหม่ทุกครั้ง', 'ขอให้หัวหน้าโทรกลับภายในวันนี้ได้ไหมครับ'] },
  ];

  function seed() {
    const t = now();
    return {
      v: 2, me: 'u0', n: 1001,
      users: [
        { id: 'u0', name: 'คุณ (ผู้เรียน)', short: 'คุณ', email: 'you@smileshop.example', title: 'Trainee', roles: ['Employee', 'User', 'Supervisor', 'Admin'], division: 'Home', skills: {}, last: t - 60000 },
        { id: 'u1', name: 'Mali Srisuk', short: 'Mali', email: 'mali@smileshop.example', title: 'Agent', roles: ['Employee', 'User'], division: 'Home', skills: {}, bot: true, onq: false, busyUntil: 0, last: t - 9 * 60000 },
        { id: 'u2', name: 'Somchai Jaidee', short: 'Somchai', email: 'somchai@smileshop.example', title: 'Agent', roles: ['Employee', 'User'], division: 'Home', skills: {}, bot: true, onq: false, busyUntil: 0, last: t - 4 * 60000 },
        { id: 'u3', name: 'Nok Thongdee', short: 'Nok', email: 'nok@smileshop.example', title: 'Agent', roles: ['Employee', 'User'], division: 'Home', skills: {}, bot: true, onq: false, busyUntil: 0, last: t - 15 * 60000 },
      ],
      skills: [],
      wrapups: [{ id: 'w1', name: 'ตอบคำถามแล้ว', desc: 'รหัสตัวอย่างสำหรับฝึก' }, { id: 'w2', name: 'โอนต่อ', desc: 'รหัสตัวอย่างสำหรับฝึก' }],
      queues: [{ id: 'q1', name: 'Training', division: 'Home', acw: ACW[0], acwTimeout: 30, score: 'Conversation score', method: 'Standard routing', eval: EVAL[0], alert: 15, members: ['u0'], wrapups: ['w1', 'w2'] }],
      flows: [], routes: [],
      phone: false, presence: 'Available', onq: false, notResp: false,
      convs: [], history: [], log: [], flags: {}, mission: 'first',
    };
  }
  let S = null;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
  if (!S || S.v !== 2) S = seed();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ใช้ต่อได้แม้เก็บไม่ได้ */ } };

  const U = id => S.users.find(u => u.id === id);
  const Q = id => S.queues.find(q => q.id === id);
  const W = id => S.wrapups.find(w => w.id === id);
  const SK = id => S.skills.find(s => s.id === id);
  const F = id => S.flows.find(f => f.id === id);
  const qn = name => S.queues.find(q => q.name.toLowerCase() === name.toLowerCase());
  const skn = name => S.skills.find(s => s.name.toLowerCase() === name.toLowerCase());
  const newId = p => p + (S.n++);
  const flag = k => { S.flags[k] = 1; };
  const log = m => { S.log.unshift({ t: now(), m }); S.log.length = Math.min(S.log.length, 40); };
  const myConvs = () => S.convs.filter(c => c.agent === S.me && c.state !== 'waiting');
  const isMand = q => q.acw.startsWith('Mandatory');
  const isBoxed = q => q.acw.includes('Time-boxed');

  /* ---------- ACD: เลือก agent ตาม Evaluation Method ของ queue ---------- */
  function evaluate(c) {
    const q = Q(c.q), t = now(), need = (c.need || []).filter(SK);
    const rows = q.members.map(U).filter(Boolean).map(u => {
      const r = { u, ok: true, why: '', avg: 0, idle: t - (u.last || 0) };
      if (u.id === S.me) {
        if (S.notResp) { r.ok = false; r.why = 'เป็น Not Responding'; }
        else if (!S.onq) { r.ok = false; r.why = 'Off Queue (สถานะ ' + S.presence + ')'; }
        else if (myConvs().length) { r.ok = false; r.why = 'ติดงานอื่นอยู่ สายรับได้ครั้งละ 1'; }
      } else if (!u.onq) { r.ok = false; r.why = 'Off Queue'; }
      else if (u.busyUntil > t) { r.ok = false; r.why = 'ติดสายอยู่'; }
      if (r.ok && q.eval !== EVAL[2] && need.length) {
        const miss = need.filter(s => u.skills[s] === undefined);
        if (miss.length) { r.ok = false; r.why = 'ไม่มี skill ' + miss.map(s => SK(s).name).join(', '); }
        else r.avg = need.reduce((a, s) => a + u.skills[s], 0) / need.length;
      }
      return r;
    });
    const ok = rows.filter(r => r.ok), out = rows.filter(r => !r.ok);
    const outTxt = out.length ? ' คนที่ไม่ได้: ' + out.map(r => r.u.short + ' ' + r.why).join(' · ') : '';
    let pick = null, reason;
    if (!rows.length) reason = 'queue นี้ยังไม่มีสมาชิก';
    else if (!ok.length) reason = 'ยังไม่มีใครรับได้ →' + outTxt.replace(' คนที่ไม่ได้:', '');
    else if (q.eval === EVAL[1] && need.length) {
      ok.sort((a, b) => b.avg - a.avg || b.idle - a.idle); pick = ok[0];
      reason = `${pick.u.short} ได้สาย เพราะคะแนนเฉลี่ยของ skill ที่ต้องการสูงสุด ตามวิธี Best available skills. เทียบกัน: ${ok.map(r => r.u.short + ' ' + r.avg.toFixed(1) + ' ดาว').join(', ')}.${outTxt}`;
    } else {
      ok.sort((a, b) => b.idle - a.idle); pick = ok[0];
      const mins = r => { const m = Math.round(r.idle / 60000); return m < 1 ? 'ไม่ถึง 1 นาที' : m + ' นาที'; };
      reason = `${pick.u.short} ได้สาย เพราะว่างนานที่สุดในกลุ่มที่รับได้ ตามวิธี ${q.eval}. เทียบกัน: ${ok.map(r => r.u.short + ' ว่าง ' + mins(r)).join(', ')}.${outTxt}`;
    }
    return { pick, rows, reason, need };
  }
  function record(c, o) {
    const q = Q(c.q) || { name: '(queue ถูกลบ)' };
    S.history.unshift(Object.assign({
      id: c.id, t: c.tEnter, q: q.name, cust: c.cust.name, num: c.cust.num, topic: c.cust.topic, dir: 'Inbound', agent: '',
      tWait: 0, tTalk: 0, tHeld: 0, tAcw: 0, wrap: '', abandoned: false, xfer: '', path: c.path || [], need: (c.need || []).map(s => (SK(s) || {}).name).filter(Boolean), notes: c.notes || '',
    }, o));
    S.history.length = Math.min(S.history.length, 200);
    S.convs = S.convs.filter(x => x !== c);
  }
  function botTake(c, u, reason) {
    const t = now();
    u.busyUntil = t + BOT_TALK; u.last = u.busyUntil;
    log(`${c.cust.name} → ${Q(c.q).name}: ${reason} (เพื่อนร่วมทีมจำลองจะติดสาย 25 วินาที)`);
    record(c, { agent: u.name, tWait: t - c.tEnter, tTalk: 60000 + Math.round(Math.random() * 120) * 1000, tHeld: 0, tAcw: 20000, wrap: (W(Q(c.q).wrapups[0]) || {}).name || '' });
  }
  function route(c) {
    const q = Q(c.q); if (!q) { record(c, { abandoned: true, tWait: now() - c.tEnter }); return true; }
    const e = evaluate(c);
    if (!e.pick) {
      if (c.why !== e.reason) {
        c.why = e.reason; log(`${c.cust.name} รอใน queue ${q.name}: ${e.reason}`);
        if (e.rows.some(r => r.u.id === S.me && r.why.startsWith('Off Queue'))) flag('waitedOff');
        return true;
      }
      return false;
    }
    if (e.need.length) flag('skillRouted');
    if (q.eval === EVAL[1] && e.need.length) flag('bestPicked');
    if (q.eval === EVAL[2]) flag('disregardPicked');
    if (e.pick.u.id === S.me) {
      c.state = 'alerting'; c.agent = S.me; c.tAlert = now(); c.why = '';
      log(`${c.cust.name} → ${q.name}: ${e.reason}`);
    } else botTake(c, e.pick.u, e.reason);
    return true;
  }
  function placeCall(o) {
    const cust = o.cust, q = Q(o.q);
    const c = { id: newId('c'), cust: { name: cust.name, num: cust.num, topic: cust.topic, lines: cust.lines }, q: o.q, need: o.need || [], state: 'waiting', agent: null, tEnter: now(), path: o.path || ['โทรเข้า queue ' + q.name + ' โดยตรง (ข้าม IVR)'], shown: 0, tHeld: 0, held: false, muted: false, notes: '', wrap: null };
    S.convs.push(c); flag('called');
    log(`${cust.name} เข้า queue ${q.name}${c.need.length ? ' ต้องการ skill ' + c.need.map(s => (SK(s) || {}).name).join(', ') : ''}`);
    route(c);
    return c;
  }
  function answer(c) { c.state = 'connected'; c.tAnswer = now(); c.shown = 1; flag('answered'); log(`คุณรับสายของ ${c.cust.name} หลังรอ ${Math.round((c.tAnswer - c.tEnter) / 1000)} วินาที`); }
  function noAnswer(c, declined) {
    c.state = 'waiting'; c.agent = null; c.why = ''; S.notResp = true; flag('notResp');
    log(`คุณ${declined ? 'กด Decline' : 'ไม่ได้รับสายในเวลาที่กำหนด'} สายของ ${c.cust.name} กลับเข้า queue และสถานะของคุณเป็น Not Responding`);
  }
  function toggleHold(c) {
    if (!c.held) { c.held = true; c.heldSince = now(); flag('held'); }
    else { c.tHeld += now() - c.heldSince; c.held = false; flag('resumed'); }
  }
  function finish(c, timeout) {
    const q = Q(c.q), t = now(), w = c.wrap ? (W(c.wrap) || {}).name : (timeout && isMand(q) ? 'ININ-WRAP-UP-TIMEOUT' : '');
    U(S.me).last = t; flag('wrapped'); if (c.wrap) flag('wrappedCode'); if (isMand(q) && c.wrap) flag('mandatoryDone');
    record(c, { agent: U(S.me).name, tWait: c.tAnswer - c.tEnter, tTalk: c.tEnd - c.tAnswer - c.tHeld, tHeld: c.tHeld, tAcw: t - c.tEnd, wrap: w || '', xfer: c.xfer || '' });
  }
  function endCall(c, xfer) {
    if (c.held) { c.tHeld += now() - c.heldSince; c.held = false; }
    c.consult = null; c.tEnd = now(); c.xfer = xfer || ''; flag('ended');
    if (Q(c.q).acw === 'Agent Requested' && !c.reqAcw) { finish(c); return; }
    c.state = 'acw';
  }
  function abandon(c, why) { log(`${c.cust.name} วางสายก่อนถึง agent (${why}) นับเป็น abandon ของ queue ${Q(c.q).name}`); record(c, { abandoned: true, tWait: now() - c.tEnter }); }
  function custHangup(c) {
    if (c.state === 'connected') { log(`${c.cust.name} วางสายเอง`); endCall(c); }
    else if (c.state === 'acw') return;
    else abandon(c, 'ลูกค้าวางเอง');
  }
  function transferQueue(c, qid) {
    const q2 = Q(qid), cust = c.cust, path = c.path.concat([`${U(S.me).short} โอนแบบ blind ไป queue ${q2.name}`]);
    endCall(c, 'Blind → queue ' + q2.name); flag('blind');
    const n = placeCall({ cust, q: qid, need: [], path }); n.shown = 0;
  }
  function freeBots() { const t = now(); S.users.forEach(u => { if (u.bot && u.busyUntil > t) { u.busyUntil = 0; u.last = t; } }); }
  const botFree = u => u.bot && u.onq && u.busyUntil <= now();
  function transferUser(c, uidv, consult) {
    const u = U(uidv), t = now();
    endCall(c, (consult ? 'Consult → ' : 'Blind → ') + u.name); flag(consult ? 'consult' : 'blind');
    u.busyUntil = t + BOT_TALK; u.last = u.busyUntil;
    log(`${c.cust.name} ถูกโอนแบบ ${consult ? 'consult' : 'blind'} ไปที่ ${u.short}`);
    S.history.unshift({ id: newId('c'), t, q: Q(c.q).name, cust: c.cust.name, num: c.cust.num, topic: c.cust.topic, dir: 'Inbound', agent: u.name, tWait: 0, tTalk: 90000, tHeld: 0, tAcw: 20000, wrap: '', abandoned: false, xfer: 'รับโอนจาก ' + U(S.me).short, path: c.path.concat(['โอนไปที่ ' + u.name]), need: [], notes: '' });
  }

  /* ---------- นาฬิกาของระบบ ---------- */
  function tick() {
    let ch = false; const t = now();
    S.users.forEach(u => { if (u.bot && u.busyUntil && u.busyUntil <= t) { u.busyUntil = 0; ch = true; } });
    for (const c of S.convs.slice()) {
      if (c.state === 'waiting') {
        if (route(c)) ch = true;
        else if (t - c.tEnter > PATIENCE) { abandon(c, 'รอเกิน 90 วินาที'); ch = true; }
      } else if (c.state === 'alerting') {
        if (t - c.tAlert > (Q(c.q).alert || 15) * 1000) { noAnswer(c, false); ch = true; }
      } else if (c.state === 'connected') {
        const due = Math.min(c.cust.lines.length, 1 + Math.floor((t - c.tAnswer) / LINE_GAP));
        if (due > c.shown && !c.held) { c.shown = due; ch = true; }
      } else if (c.state === 'acw') {
        const q = Q(c.q);
        if (isBoxed(q) && t - c.tEnd > q.acwTimeout * 1000) { finish(c, true); ch = true; }
      }
    }
    return ch;
  }

  /* ---------- Architect ---------- */
  function validate(f) {
    const d = f.draft, out = [];
    if (!d.greet.trim()) out.push('Initial Greeting ยังว่าง ลูกค้าจะไม่ได้ยินคำทักทาย');
    if (!d.prompt.trim()) out.push('Menu Prompt ยังว่าง ลูกค้าจะไม่รู้ว่าต้องกดอะไร');
    if (!d.opts.length) out.push('Main Menu ยังไม่มีตัวเลือก');
    const seen = {};
    d.opts.forEach((o, i) => {
      const n = `ตัวเลือกที่ ${i + 1}`;
      if (seen[o.key]) out.push(`${n}: DTMF ${o.key} ซ้ำกับตัวเลือกอื่น`); seen[o.key] = 1;
      if (!o.label.trim()) out.push(`${n}: ยังไม่มีชื่อ`);
      if (o.type === 'acd' && !Q(o.queue)) out.push(`${n}: Transfer to ACD ยังไม่ได้เลือก Queue`);
    });
    return out;
  }
  function dial(ui, cust) {
    const r = S.routes.find(x => F(x.flow)), f = r && F(r.flow);
    if (!r) return { heard: [['note', `เบอร์ ${NUMBER} ยังไม่ได้ผูกกับ flow ใด ต้องสร้าง call route ก่อน (ภารกิจ IVR)`]], done: true };
    if (!f.pub) return { heard: [['note', `flow "${f.name}" ยังไม่ได้ publish ลูกค้าจึงยังไม่ได้ยินอะไร`]], done: true };
    return { flow: f.id, cust, tries: 0, done: false, heard: [['sys', f.pub.greet], ['sys', f.pub.prompt]] };
  }
  function press(ivr, k) {
    const f = F(ivr.flow), o = f.pub.opts.find(x => x.key === k);
    ivr.heard.push(['you', 'กด ' + k]);
    if (!o) {
      ivr.tries++; flag('ivrInvalid');
      if (ivr.tries >= 3) { ivr.heard.push(['sys', 'ขออภัย ระบบไม่ได้รับตัวเลือกที่ถูกต้อง สายถูกตัด'], ['note', 'จำนวนครั้งที่ให้ลองใหม่เป็นค่าของระบบจำลอง ของจริงตั้งได้ใน flow']); ivr.done = true; }
      else ivr.heard.push(['sys', 'ตัวเลือกไม่ถูกต้อง'], ['sys', f.pub.prompt]);
    } else if (o.type === 'acd') {
      ivr.heard.push(['sys', o.audio || 'กรุณารอสักครู่'], ['note', `Transfer to ACD → queue ${Q(o.queue) ? Q(o.queue).name : '(ถูกลบ)'}`]); ivr.done = true;
      if (Q(o.queue)) { flag('ivrRouted'); placeCall({ cust: ivr.cust, q: o.queue, need: o.skill && SK(o.skill) ? [o.skill] : [], path: ['โทรเข้า ' + NUMBER, 'Flow: ' + f.name + ' (v' + f.pubVer + '.0)', `กด ${k}: ${o.label}`, 'Transfer to ACD → ' + Q(o.queue).name] }); }
    } else { ivr.heard.push(['sys', o.audio || 'ขอบคุณที่ใช้บริการ'], ['note', 'Disconnect: สายจบที่ IVR']); ivr.done = true; }
  }

  /* ---------- ภารกิจ ---------- */
  const bots = () => S.users.filter(u => u.bot);
  const smile = () => ['Sales', 'Support', 'Billing'].map(qn);
  const M = {
    first: { day: 1, steps: [
      { t: 'เปิด Menu ดูว่ามีหมวดอะไร', h: 'กดปุ่ม Menu ที่มุมซ้ายบน ไล่ดูชื่อหมวด แล้วกดที่ว่างเพื่อปิด', f: 'menu' },
      { t: 'เลือกโทรศัพท์', h: 'กด Calls บนแถบบน ตอนนี้เป็นสีแดงเพราะยังไม่ได้เลือก แล้วกด Select phone', ok: () => S.phone },
      { t: 'เปิด On Queue', h: 'กดสวิตช์ Off Queue ที่มุมขวาบน ให้เปลี่ยนเป็น On Queue', f: 'onq' },
      { t: 'ให้ลูกค้าจำลองโทรเข้า', h: 'ที่แผง "โทรศัพท์ลูกค้า" ด้านขวา เลือก queue Training แล้วกด "โทรเข้า"', f: 'called' },
      { t: 'กด Answer เพื่อรับสาย', h: 'สายขึ้นที่ช่อง Conversations ทางซ้าย กด Answer ก่อนแถบเวลาหมด', f: 'answered' },
      { t: 'พักสาย แล้วกลับมาคุยต่อ', h: 'กด Hold แล้วดูที่แผงขวาว่าลูกค้าได้ยินอะไร จากนั้นกด Resume', f: 'resumed' },
      { t: 'วางสาย', h: 'กดปุ่ม End Call สีแดง', f: 'ended' },
      { t: 'เลือก wrap-up code แล้วกด Done', h: 'แผง Wrap-up Codes ทางขวาเปิดให้เอง เลือกหนึ่งรหัส แล้วกด Done ถ้าเผลอกด Done โดยไม่เลือกรหัส ให้รับสายใหม่อีกสาย', f: 'wrappedCode' },
      { t: 'หาสายของตัวเองในมุมหัวหน้างาน', h: 'Menu > Analytics > Analytics Workspace แล้วเปิด Interactions', f: 'vInter' },
    ] },
    people: { day: 4, steps: [
      { t: 'เปิดหน้า Users', h: 'Menu > User Management > Users', f: 'vUsers' },
      { t: 'เปิด Edit Person ของ Mali', h: 'กด More ท้ายแถวของ Mali แล้วเลือก Edit Person', f: 'editPerson' },
      { t: 'ให้ role Supervisor กับ Mali แล้ว Save', h: 'ที่แท็บ Roles เปิดสวิตช์ในคอลัมน์ Assigned ของ Supervisor แล้วกด Save', ok: () => U('u1').roles.includes('Supervisor') },
      { t: 'ดูว่าแต่ละ role ทำอะไรได้', h: 'Menu > User Management > Roles and Permissions', f: 'vRoles' },
    ] },
    status: { day: 14, steps: [
      { t: 'เลือกสถานะ Break', h: 'กดรูปของคุณที่มุมขวาบน แล้วเลือก Break', f: 'stBreak' },
      { t: 'ให้ลูกค้าโทรเข้าขณะที่คุณไม่ได้ On Queue', h: 'กด "โทรเข้า" ที่แผงขวา แล้วอ่าน "ACD ทำอะไรไป" ว่าทำไมสายไม่เข้า', f: 'waitedOff' },
      { t: 'เปิด On Queue แล้วปล่อยให้สายดังจนหมดเวลา', h: 'เปิด On Queue สายจะเข้ามา อย่ากด Answer รอจนแถบเวลาหมด', f: 'notResp' },
      { t: 'กลับมา On Queue จาก Not Responding', h: 'กดสวิตช์ที่มุมขวาบนอีกครั้ง สายที่รออยู่จะกลับมาหาคุณ', f: 'recovered' },
    ] },
    queues: { day: 7, steps: [
      { t: 'สร้าง queue ชื่อ Sales', h: 'Menu > User Management > Queues แล้วกด Create Queue', ok: () => !!qn('Sales') },
      { t: 'สร้าง queue ชื่อ Support', h: 'ลองใช้ Copy settings and members from เพื่อคัดลอกจาก Sales', ok: () => !!qn('Support') },
      { t: 'สร้าง queue ชื่อ Billing', h: 'กด Create Queue อีกครั้ง', ok: () => !!qn('Billing') },
      { t: 'เพิ่มสมาชิกให้ครบทั้ง 3 queue', h: 'เปิด queue ไปที่แท็บ Members กด Add User เลือกคน แล้วกด Add Selected', ok: () => smile().every(q => q && q.members.length) },
      { t: 'ให้ตัวคุณเป็นสมาชิกของ Support', h: 'เพิ่ม "คุณ (ผู้เรียน)" ในแท็บ Members ของ Support', ok: () => !!qn('Support') && qn('Support').members.includes(S.me) },
    ] },
    skills: { day: 8, steps: [
      { t: 'สร้าง skill ชื่อ Refund', h: 'Menu > User Management > ACD Skills and Languages แล้วกด Add Skill', ok: () => !!skn('Refund') },
      { t: 'สร้าง skill ชื่อ VIP', h: 'กด Add Skill อีกครั้ง', ok: () => !!skn('VIP') },
      { t: 'ให้ Refund กับ 2 คน ด้วยดาวไม่เท่ากัน', h: 'หน้า Users กด More ท้ายแถว เลือก Assign Skills ตั้งดาว แล้วกด Complete', ok: () => { const s = skn('Refund'); if (!s) return false; const v = S.users.map(u => u.skills[s.id]).filter(x => x !== undefined); return new Set(v).size >= 2; } },
      { t: 'เปิด On Queue ให้เพื่อนร่วมทีมอย่างน้อย 1 คน', h: 'ที่แผงขวา หัวข้อ "เพื่อนร่วมทีมจำลอง" เปิดสวิตช์ของคนที่มี Refund และต้องเป็นสมาชิกของ queue ที่จะโทรเข้า', ok: () => bots().some(u => u.onq) },
      { t: 'โทรเข้าแบบต้องการ skill Refund', h: 'ที่ "โทรศัพท์ลูกค้า" เลือก queue และเลือก skill ที่ต้องการเป็น Refund แล้วกด "โทรเข้า" จากนั้นอ่านเหตุผลใน "ACD ทำอะไรไป"', f: 'skillRouted' },
    ] },
    eval: { day: 9, steps: [
      { t: 'เปิดแท็บ Routing ของ queue', h: 'หน้า Queues กดชื่อ queue แล้วเลือกแท็บ Routing', f: 'vRouting' },
      { t: 'ตั้ง queue เป็น Best available skills', h: 'เลือก Evaluation Method แล้วกด Save ใช้ queue ที่มีสมาชิกหลายคน เช่น Support', f: 'setBest' },
      { t: 'โทรเข้า queue นั้นแบบต้องการ skill', h: 'เปิด On Queue ให้หลายคนที่ดาวไม่เท่ากัน แล้วอ่านบรรทัด "เทียบกัน" ใน "ACD ทำอะไรไป" ถ้ายังไม่มี skill ให้ทำภารกิจวันที่ 8 ก่อน', f: 'bestPicked' },
      { t: 'เปลี่ยนเป็น Disregard skills แล้วโทรอีกครั้ง', h: 'ถ้าเพื่อนร่วมทีมยังติดสาย กด "ให้ทุกคนว่างทันที" ที่แผงขวาก่อน ผลควรเปลี่ยนเป็นคนที่ว่างนานที่สุด โดยไม่ดู skill', f: 'disregardPicked' },
    ] },
    wrapup: { day: 10, steps: [
      { t: 'สร้าง wrap-up code เพิ่มอย่างน้อย 4 รหัส', h: 'Menu > Digital and Telephony > Wrap-Up Codes แล้วกด Add Wrap-up Code', ok: () => S.wrapups.length >= 6 },
      { t: 'เพิ่มรหัสให้ Sales, Support และ Billing อย่างน้อย queue ละ 2', h: 'เปิด queue ไปที่แท็บ Wrap-up Codes เลือกรหัส แล้วกด Add', ok: () => smile().every(q => q && q.wrapups.length >= 2) },
      { t: 'ตั้ง After Call Work ของ queue หนึ่งเป็น Mandatory', h: 'แท็บ General ของ queue เลือกแบบที่ขึ้นต้นด้วย Mandatory แล้วกด Save', ok: () => S.queues.some(isMand) },
      { t: 'รับสายใน queue นั้นแล้วปิดงานด้วยรหัส', h: 'ลองกด Done โดยไม่เลือกรหัสก่อน เพื่อดูว่าเกิดอะไรขึ้น', f: 'mandatoryDone' },
    ] },
    transfer: { day: 16, steps: [
      { t: 'รับสายหนึ่งสาย', h: 'เปิด On Queue แล้วให้ลูกค้าจำลองโทรเข้า queue ที่คุณเป็นสมาชิก', f: 'answered' },
      { t: 'โอนแบบ blind ไปอีก queue หนึ่ง', h: 'กด Transfer เลือกแท็บ Queue แล้วเลือกปลายทาง ถ้ายังมี queue เดียว ให้สร้างเพิ่มก่อน', f: 'blind' },
      { t: 'รับอีกสาย แล้วโอนแบบ consult ไปหาเพื่อนร่วมทีม', h: 'เปิด On Queue ให้เพื่อนร่วมทีมก่อน กด Consult เลือกคน คุยกันก่อน แล้วกด Transfer', f: 'consult' },
    ] },
    super: { day: 19, steps: [
      { t: 'เปิด Analytics Workspace', h: 'Menu > Analytics > Analytics Workspace', f: 'vAnalytics' },
      { t: 'เปิด Queue Activity', h: 'อยู่ในหมวด Default ดูว่าแต่ละ queue มีสายรอและมีคน On Queue กี่คน', f: 'vQact' },
      { t: 'เปิด Interactions', h: 'ย้อนกลับ แล้วเปิด Interactions เพื่อดูรายการสาย', f: 'vInter' },
      { t: 'เปิดรายละเอียดของสายหนึ่งสาย', h: 'กดแถวใดก็ได้ ถ้ายังไม่มีสาย ให้ทำภารกิจวันแรกก่อน', f: 'vDetail' },
    ] },
    ivr: { day: 24, steps: [
      { t: 'เปิด Architect', h: 'Menu > Orchestration > Architect', f: 'vArch' },
      { t: 'สร้าง Inbound call flow', h: 'กด Add ใส่ Name แล้วกด Create Flow', ok: () => S.flows.length > 0 },
      { t: 'เพิ่มตัวเลือกเมนู 3 ข้อไปยัง 3 queue', h: 'ใน Toolbox กด Transfer to ACD เพื่อเพิ่มตัวเลือก ตั้ง DTMF ชื่อ และ Queue ถ้ายังไม่มี 3 queue ให้ทำภารกิจสร้าง queue ก่อน', ok: () => S.flows.some(f => f.draft.opts.filter(o => o.type === 'acd' && Q(o.queue)).length >= 3) },
      { t: 'กด Validate ให้ไม่มีข้อผิดพลาด', h: 'ถ้ามีรายการสีแดง แก้ทีละข้อแล้วกด Validate อีกครั้ง', f: 'validOk' },
      { t: 'กด Publish', h: 'Save เก็บเป็นร่าง ส่วน Publish คือเปิดใช้กับลูกค้า', ok: () => S.flows.some(f => f.pub) },
      { t: 'ผูกเบอร์กับ flow', h: 'Menu > Orchestration > Call Routing กด Add Call Route แล้วเลือก flow', ok: () => S.routes.some(r => F(r.flow)) },
      { t: 'โทรเข้าเบอร์ แล้วกดเลือกเมนู', h: 'ที่ "โทรศัพท์ลูกค้า" เลือก "โทรเข้าเบอร์ผ่าน IVR" กด "โทรเข้า" แล้วกดปุ่มตัวเลข', f: 'ivrRouted' },
      { t: 'ลองกดเลขที่ไม่มีในเมนู', h: 'โทรเข้าอีกครั้ง แล้วกดเลขที่ไม่ได้ตั้งไว้ ดูว่าลูกค้าได้ยินอะไร', f: 'ivrInvalid' },
    ] },
  };
  const stepDone = st => (!st.f || !!S.flags[st.f]) && (!st.ok || !!st.ok());
  function resetMission(k) { M[k].steps.forEach(st => { if (st.f) delete S.flags[st.f]; }); }
  function resetAll() { S = seed(); GC.S = S; save(); }

  const GC = window.GC = {
    get S() { return S; }, set S(v) { S = v; },
    save, now, NUMBER, EVAL, ACW, STATUSES, ROLES, CUSTS, PATIENCE, M,
    U, Q, W, SK, F, qn, skn, newId, flag, log, myConvs, isMand, isBoxed, botFree,
    evaluate, route, placeCall, answer, noAnswer, toggleHold, finish, endCall, custHangup, transferQueue, transferUser,
    freeBots, tick, validate, dial, press, stepDone, resetMission, resetAll,
  };
})();
