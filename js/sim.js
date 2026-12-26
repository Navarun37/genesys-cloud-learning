// ระบบจำลอง: หน้าจอและการกดปุ่ม ฝั่งซ้ายเลียนแบบ Genesys Cloud ฝั่งขวาคือผู้ช่วยฝึก
(() => {
  const G = window.GC;
  let S = G.S;
  const app = document.getElementById('app'), trainer = document.getElementById('trainer');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const clock = t => new Date(t).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const stars = n => `<span class="stars" title="${n} ดาว">${'★'.repeat(n)}${'☆'.repeat(5 - n)}</span>`;
  const val = id => { const e = document.getElementById(id); return e ? e.value.trim() : ''; };
  const ui = { page: 'workspace', back: [], menu: false, drop: null, dlg: null, sel: null, qtab: 'General', tool: 'script', search: '', toast: null, cust: { who: 0, mode: 'queue', q: '', need: '' }, ivr: null, trainer: true, err: '', issues: null, dirty: false, roleEdit: null, roleView: 'All', xtab: 'All', skillcat: 'Skills' };
  const m = /m=(\w+)/.exec(location.hash); if (m && G.M[m[1]]) { S.mission = m[1]; G.save(); }

  const MENU = [
    ['User Management', [['Users', 'users'], ['Queues', 'queues'], ['Roles and Permissions', 'roles'], ['ACD Skills and Languages', 'skills'], ['User Directory', 'stub:User Directory']]],
    ['Analytics', [['Analytics Workspace', 'analytics']]],
    ['Orchestration', [['Architect', 'architect'], { sub: 'Routing' }, ['Call Routing', 'callrouting'], ['Operating Schedules', 'stub:Operating Schedules'], { sub: 'Orchestration Assets' }, ['Data Tables', 'stub:Data Tables']]],
    ['Digital and Telephony', [{ sub: 'Interactions Assets' }, ['Wrap-Up Codes', 'wrapups']]],
    ['IT and Integrations', [['Data Actions', 'stub:Data Actions']]],
    ['Contacts', [['External Contacts and Organizations', 'stub:External Contacts and Organizations']]],
  ];
  const STUB = {
    'User Directory': 'รายชื่อคนในองค์กรสำหรับค้นหาและติดต่อกัน',
    'Operating Schedules': 'ใช้ตั้งเวลาทำการและวันหยุด เรียนในวันที่ 29 ของคอร์ส',
    'Data Tables': 'ตารางที่เก็บค่าให้ flow ค้นได้ เรียนใน Phase 4 วันที่ 34–36',
    'Data Actions': 'การเรียกข้อมูลจากระบบอื่นผ่าน API เรียนใน Phase 4 วันที่ 37–43',
    'External Contacts and Organizations': 'สมุดรายชื่อลูกค้าและบริษัทภายนอก',
    Chat: 'แชตภายในสำหรับคุยกับเพื่อนร่วมงาน ไม่ใช่แชตกับลูกค้า',
    Inbox: 'กล่องรวมของตัวเอง เช่น ข้อความเสียงที่มีคนฝากไว้',
  };
  const TITLE = { queues: ['Queues', 'User Management'], users: ['Users', 'User Management'], roles: ['Roles and Permissions', 'User Management'], skills: ['ACD Skills and Languages', 'User Management'], wrapups: ['Wrap-Up Codes', 'Digital and Telephony › Interactions Assets'], analytics: ['Analytics Workspace', 'Analytics'], qact: ['Queue Activity', 'Analytics Workspace'], inter: ['Interactions', 'Analytics Workspace'], architect: ['Architect', 'Orchestration'], callrouting: ['Call Routing', 'Orchestration › Routing'] };
  const HELP = {
    workspace: 'หน้า Agent Workspace คือที่ทำงานของ agent ซ้ายคือรายการบทสนทนา กลางคือบทสนทนาที่เลือก ขวาคือเครื่องมือ เช่น Script, Notes และ Wrap-up Codes',
    queues: 'รายการ queue ทั้งหมด queue คือแถวรอของงานแต่ละประเภท พร้อมรายชื่อคนที่รับงานจากแถวนั้นได้',
    queue: 'การตั้งค่าของ queue เดียว แบ่งเป็นแท็บ: General เรื่องงานหลังวางสาย, Routing เรื่องวิธีเลือก agent, Members คือคนที่รับงานได้ และ Wrap-up Codes คือรหัสสรุปงานที่เลือกได้',
    users: 'รายชื่อผู้ใช้ใน org กด More ท้ายแถวเพื่อให้ role หรือ skill',
    user: 'หน้า Edit Person ใช้ให้ role กับผู้ใช้ role คือชุดสิทธิ์ ส่วน division คือขอบเขตที่ role นั้นมีผล',
    roles: 'รายการ role ทั้งหมด role คือชุดของ permission ที่มอบให้ผู้ใช้',
    skills: 'skill คือป้ายบอกความถนัดของ agent สร้างที่นี่ก่อน แล้วไปให้ดาวกับแต่ละคนที่หน้า Users',
    wrapups: 'wrap-up code คือรหัสที่ agent เลือกหลังจบงาน สร้างที่นี่ แล้วไปเพิ่มเข้า queue ที่แท็บ Wrap-up Codes ของ queue',
    analytics: 'จุดรวมของมุมมองรายงาน หัวหน้างานใช้ดูคิวและสายที่เกิดขึ้น',
    qact: 'Queue Activity แสดงสถานะของแต่ละ queue ในตอนนี้ และตัวเลขสะสม ของจริงเลือกคอลัมน์เองได้สูงสุด 20 คอลัมน์',
    inter: 'Interactions คือรายการสายทั้งหมด กดแถวเพื่อดูว่าสายนั้นผ่านอะไรมาบ้าง',
    architect: 'Architect คือที่สร้าง flow ซึ่งกำหนดว่าลูกค้าจะได้ยินและเลือกอะไร คอลัมน์ Checked In คือรุ่นที่บันทึกล่าสุด ส่วน Published คือรุ่นที่ลูกค้าใช้อยู่',
    flow: 'หน้าแก้ flow ลูกค้าจะได้ยิน Initial Greeting ก่อน แล้วตามด้วย Menu Prompt จากนั้นกดเลือก ระบบจำลองย่อให้เหลือเมนูเดียว ของจริงลาก action จาก Toolbox มาต่อกันได้อิสระ',
    callrouting: 'Call Routing ผูกเบอร์โทรกับ flow ถ้าไม่มี call route สายที่โทรเข้าเบอร์นั้นจะไม่รู้ว่าต้องไป flow ใด',
    stub: 'หน้านี้ยังไม่เปิดในระบบจำลอง',
  };

  /* ---------- การนำทาง ---------- */
  const pkey = () => ui.page.split(':')[0];
  function go(p) {
    if (p !== ui.page) ui.back.push(ui.page);
    ui.page = p; ui.menu = false; ui.drop = null; ui.dlg = null; ui.err = ''; ui.search = ''; ui.issues = null;
    const k = pkey(), f = { users: 'vUsers', roles: 'vRoles', analytics: 'vAnalytics', qact: 'vQact', inter: 'vInter', architect: 'vArch', user: 'editPerson' }[k];
    if (f) G.flag(f);
    if (k === 'user') ui.roleEdit = G.U(p.split(':')[1]).roles.slice();
    if (k === 'queue') ui.qtab = 'General';
  }
  const toast = msg => { ui.toast = { msg, until: G.now() + 5000 }; };
  const cur = () => S.convs.find(c => c.id === ui.sel && c.agent === S.me && c.state !== 'waiting');

  /* ---------- แถบบน ---------- */
  function topbar() {
    const mine = G.myConvs(), alerting = mine.filter(c => c.state === 'alerting').length;
    const qcls = S.notResp ? 'nr' : S.onq ? 'on' : '', qlab = S.notResp ? 'Not Responding' : S.onq ? 'On Queue' : 'Off Queue';
    const av = S.notResp ? 'nr' : S.onq ? 'onq' : (S.presence === 'Available' ? '' : (S.presence === 'Busy' || S.presence === 'Out of Office' ? 'busy' : 'away'));
    const res = ui.search ? searchResults() : '';
    let drop = '';
    if (ui.drop === 'calls') drop = `<div class="gdrop" style="right:230px"><h5>Phone Details</h5><p>Your device for calls</p>${S.phone ? `<button class="it" data-act="phone" data-arg="0"><span class="dot"></span>Smile Shop WebRTC Phone · เลือกอยู่ (กดเพื่อ Deselect Phone)</button>` : `<p>ยังไม่ได้เลือกโทรศัพท์ จึงรับสายไม่ได้</p><button class="it" data-act="phone" data-arg="1"><b>Select phone</b>&nbsp; Smile Shop WebRTC Phone</button>`}<div class="simtip">WebRTC phone คือโทรศัพท์ในเบราว์เซอร์ ของจริงต้องเลือกทุกครั้งที่เริ่มงาน</div></div>`;
    if (ui.drop === 'status') drop = `<div class="gdrop"><h5>${esc(G.U(S.me).name)} · ${S.onq ? (S.notResp ? 'Not Responding' : 'On Queue') : esc(S.presence)}</h5>${G.STATUSES.map(s => `<button class="it" data-act="status" data-arg="${s}"><span class="dot ${s === 'Available' ? '' : (s === 'Busy' || s === 'Out of Office' ? 'busy' : 'away')} ${!S.onq && S.presence === s ? 'cur' : ''}"></span>${s}</button>`).join('')}<div class="simtip">การเลือกสถานะในรายการนี้ทำให้ออกจาก On Queue ส่วน On Queue เปิดจากสวิตช์บนแถบบน</div></div>`;
    return `<div class="simnote"><span>ระบบจำลองเพื่อฝึก ไม่ใช่ Genesys Cloud จริง และไม่ได้เชื่อมกับระบบใด</span><a href="index.html">กลับไปหน้าเรียน</a><button data-act="trainer">${ui.trainer ? 'ซ่อนผู้ช่วยฝึก' : 'แสดงผู้ช่วยฝึก'}</button></div>
    <header class="gtop">
      <span class="glogo" title="โลโก้ของระบบจำลอง"></span>
      <button class="gb" data-act="menu" aria-expanded="${ui.menu}">≡ Menu</button>
      <div class="gsearch"><input id="gsearch" data-keep placeholder="Search for pages, people, groups and locations" value="${esc(ui.search)}" aria-label="Search">${res}</div>
      <span class="sp"></span>
      <button class="gb soft ${S.phone ? '' : 'red'}" data-act="drop" data-arg="calls" title="${S.phone ? 'เลือกโทรศัพท์แล้ว' : 'ยังไม่ได้เลือกโทรศัพท์'}">✆ Calls</button>
      <button class="gb soft" data-act="go" data-arg="stub:Chat">Chat</button>
      <button class="gb soft" data-act="go" data-arg="stub:Inbox">Inbox</button>
      <button class="gb aw ${ui.page === 'workspace' ? 'on' : ''}" data-act="go" data-arg="workspace">Agent Workspace${alerting ? `<span class="badge">${alerting}</span>` : ''}</button>
      <button class="gq ${qcls}" data-act="toggleq" role="switch" aria-checked="${S.onq && !S.notResp}">${qlab}<i></i></button>
      <button class="gav ${av}" data-act="drop" data-arg="status" aria-label="Profile และสถานะ">Y</button>
      ${drop}
    </header>`;
  }
  function searchResults() {
    const q = ui.search.toLowerCase(), out = [];
    MENU.forEach(([cat, items]) => items.forEach(it => { if (Array.isArray(it) && it[0].toLowerCase().includes(q)) out.push(`<button data-act="go" data-arg="${it[1]}">${esc(it[0])}<small>Page · ${esc(cat)}</small></button>`); }));
    S.users.forEach(u => { if (u.name.toLowerCase().includes(q)) out.push(`<button data-act="go" data-arg="user:${u.id}">${esc(u.name)}<small>Person · ${esc(u.title)}</small></button>`); });
    return `<div class="gresults">${out.slice(0, 7).join('') || '<button disabled>ไม่พบผลลัพธ์</button>'}</div>`;
  }
  function menuHtml() {
    return `<div class="scrim" data-act="menu"></div><nav class="gmenu" aria-label="Menu"><div class="cols">${MENU.map(([cat, items]) => `<div class="grp"><h4>${cat}</h4>${items.map(it => it.sub ? `<h6>${it.sub}</h6>` : `<button class="${it[1].startsWith('stub') ? 'stub' : ''}" data-act="go" data-arg="${it[1]}">${it[0]}</button>`).join('')}</div>`).join('')}</div>
      <div class="simtip">หมวดและชื่อหน้ามาจากทางเข้าในเอกสารทางการ แต่ลำดับของหมวดและตำแหน่งของ Architect ยังไม่ได้ยืนยัน ของจริงมีหน้ามากกว่านี้ หน้าสีเทายังไม่เปิดในระบบจำลอง</div></nav>`;
  }
  function bar() {
    const k = pkey(), id = ui.page.split(':')[1];
    let t = TITLE[k] || ['', ''];
    if (k === 'queue') t = [G.Q(id) ? G.Q(id).name : 'Queue', 'User Management › Queues'];
    if (k === 'user') t = ['Edit Person: ' + (G.U(id) || {}).name, 'User Management › Users'];
    if (k === 'flow') t = [(G.F(id) || {}).name, 'Orchestration › Architect › Inbound Call Flows'];
    if (k === 'stub') t = [id, ''];
    return `<div class="gbar"><button class="gback" data-act="back" aria-label="Back">←</button><div><div class="crumbs">${esc(t[1])}</div><h1>${esc(t[0])}</h1></div></div>`;
  }

  /* ---------- Agent Workspace ---------- */
  function workspace() {
    const mine = G.myConvs(); let c = cur();
    if (!c && mine.length) { ui.sel = mine[0].id; c = mine[0]; }
    const roster = mine.length ? mine.map(x => {
      const q = G.Q(x.q);
      if (x.state === 'alerting') return `<div class="rcard alert"><b>${esc(x.cust.name)}</b><small>${esc(q.name)} · Inbound call</small><small>รอใน queue มาแล้ว <span data-t0="${x.tEnter}"></span></small><div class="cd"><i data-bar data-a="${x.tAlert}" data-d="${q.alert * 1000}"></i></div><div class="row"><button class="btn pri sm" data-act="answer" data-arg="${x.id}">Answer</button><button class="btn sm" data-act="decline" data-arg="${x.id}">Decline</button></div></div>`;
      return `<div class="rcard ${x.id === ui.sel ? 'sel' : ''}" data-act="sel" data-arg="${x.id}"><b>${esc(x.cust.name)}</b><small>${esc(q.name)}</small><small>${x.state === 'acw' ? 'After Call Work' : x.held ? 'On hold' : 'Connected'} · <span data-t0="${x.state === 'acw' ? x.tEnd : x.tAnswer}"></span></small></div>`;
    }).join('') : `<div class="rempty">${S.notResp ? 'สถานะของคุณเป็น Not Responding<br>จะไม่มีงานใหม่เข้า<br><br><button class="btn pri sm" data-act="toggleq">Go On Queue</button>' : S.onq ? 'No active conversations<br><br>คุณ On Queue อยู่ งานใหม่จะขึ้นที่นี่' : 'Go On Queue to begin accepting new conversations<br><br><button class="btn pri sm" data-act="toggleq">Go On Queue</button>'}</div>`;
    return `<div class="ws"><aside class="roster"><div class="rh">Conversations</div>${roster}</aside>${convPanel(c)}${toolPanel(c)}</div>`;
  }
  function convPanel(c) {
    if (!c || c.state === 'alerting') return `<section class="convp"><div class="noconv"><div>${c ? 'มีสายเข้า กด <b>Answer</b> ที่ช่อง Conversations' : 'No active conversations'}<div class="simtip" style="text-align:left;max-width:330px;margin-top:14px">${c ? 'ถ้าไม่รับก่อนแถบเวลาหมด สายจะกลับเข้า queue และสถานะของคุณจะเป็น Not Responding' : 'อยากลองรับสาย ให้เปิด On Queue แล้วใช้ "โทรศัพท์ลูกค้า" ที่แผงด้านขวา'}</div></div></div></section>`;
    const q = G.Q(c.q), acw = c.state === 'acw';
    const ctl = acw ? '' : (c.consult ? `<button class="cbtn act" data-act="consultxfer">Transfer</button><button class="cbtn" data-act="consultcancel">Disconnect</button>` :
      `<button class="cbtn ${c.muted ? 'act' : ''}" data-act="mute">${c.muted ? 'Unmute' : 'Mute'}</button><button class="cbtn ${c.held ? 'act' : ''}" data-act="hold">${c.held ? 'Resume' : 'Hold'}</button><button class="cbtn" data-act="xfer" data-arg="blind">Transfer</button><button class="cbtn" data-act="xfer" data-arg="consult">Consult</button>${q.acw === 'Agent Requested' ? `<button class="cbtn ${c.reqAcw ? 'act' : ''}" data-act="reqacw">Request ACW</button>` : ''}`) + `<button class="cbtn end" data-act="end">End Call</button>`;
    let body = '';
    if (acw) body = `<div class="banner blue"><b>สายจบแล้ว · After Call Work</b><br>${c.xfer ? 'คุณโอนสายนี้ไปแล้ว (' + esc(c.xfer) + ') ' : ''}เลือก wrap-up code ที่แผงขวา แล้วกด Done${G.isBoxed(q) ? ` ภายใน <span data-left="${c.tEnd + q.acwTimeout * 1000}"></span>` : ''}</div>`;
    if (c.consult) body += `<div class="banner"><b>กำลังปรึกษากับ ${esc(G.U(c.consult).name)}</b><br>ลูกค้าถูกพักสายอยู่ เล่าเรื่องให้ปลายทางฟัง แล้วกด Transfer เพื่อโอน หรือกด Disconnect เพื่อยกเลิกแล้วกลับไปคุยกับลูกค้า</div>`;
    if (c.held && !c.consult) body += `<div class="banner"><b>On hold</b> ลูกค้ากำลังฟังเสียงรอสาย เวลานี้นับรวมใน handle time กด Resume เพื่อคุยต่อ</div>`;
    if (c.muted) body += `<div class="banner">ไมค์ปิดอยู่ ลูกค้าไม่ได้ยินคุณ แต่คุณยังได้ยินลูกค้า</div>`;
    body += `<div class="bub sys">สิ่งที่ลูกค้าพูด แสดงเป็นข้อความเพราะระบบจำลองไม่มีเสียง ลองพูดตอบออกเสียงจริงตาม Script ทางขวา</div>` + c.cust.lines.slice(0, c.shown).map(l => `<div class="bub"><small>${esc(c.cust.name)}</small>${esc(l)}</div>`).join('');
    return `<section class="convp"><div class="chead"><div class="who"><b>${esc(c.cust.name)}</b><span>${esc(c.cust.num)} · ${acw ? 'ACW ' : ''}<span data-t0="${acw ? c.tEnd : c.tAnswer}"></span></span></div><div class="ctl">${ctl}</div></div><div class="cbody">${body}</div></section>`;
  }
  function toolPanel(c) {
    const tabs = [['script', 'Script'], ['profile', 'Profile'], ['notes', 'Notes'], ['wrap', 'Wrap-up Codes']];
    let b = '<p style="color:var(--g-muted)">เลือกบทสนทนาทางซ้ายก่อน</p>';
    if (c && c.state !== 'alerting') {
      const q = G.Q(c.q);
      if (ui.tool === 'script') b = `<div class="scriptbox"><h4>Smile Shop · รับสายทั่วไป</h4><ol><li>ทักทาย: "สวัสดีค่ะ/ครับ Smile Shop ยินดีให้บริการ ดิฉัน/ผม [ชื่อ] รับสายค่ะ/ครับ"</li><li>ถามเรื่อง และขอเลขคำสั่งซื้อ</li><li>ทวนสิ่งที่ลูกค้าบอก ก่อนเริ่มแก้ปัญหา</li><li>ถ้าต้องหาข้อมูล ให้ขออนุญาตก่อนพักสาย</li><li>สรุปสิ่งที่จะเกิดขึ้นต่อ แล้วขอบคุณ</li></ol><div class="field"><label for="ord">เลขคำสั่งซื้อ</label><input type="text" id="ord" data-keep placeholder="เช่น SM-1042"></div></div>`;
      if (ui.tool === 'profile') b = `<h4>Conversation Details</h4><dl class="kv"><dt>ชื่อ</dt><dd>${esc(c.cust.name)}</dd><dt>ANI (เบอร์ผู้โทร)</dt><dd>${esc(c.cust.num)}</dd><dt>DNIS (เบอร์ที่กด)</dt><dd>${G.NUMBER}</dd><dt>Queue</dt><dd>${esc(q.name)}</dd><dt>Skill ที่ต้องการ</dt><dd>${c.need.map(s => (G.SK(s) || {}).name).filter(Boolean).join(', ') || 'ไม่มี'}</dd><dt>รอใน queue</dt><dd>${fmt(c.tAnswer - c.tEnter)}</dd><dt>เส้นทาง</dt><dd>${c.path.map(esc).join('<br>')}</dd></dl>`;
      if (ui.tool === 'notes') b = `<h4>Notes</h4><textarea class="inp" id="notes" data-keep data-bind="notes" rows="7" placeholder="จดสิ่งที่ลูกค้าขอ และสิ่งที่ทำไปแล้ว">${esc(c.notes)}</textarea>`;
      if (ui.tool === 'wrap') {
        const codes = q.wrapups.map(G.W).filter(Boolean), noExit = q.acw === G.ACW[3];
        b = `<h4>Wrap-up Codes</h4><input class="inp" id="wfind" data-keep placeholder="Find wrap-up code" data-act-input="wfind"><div class="wlist">${codes.length ? codes.map(w => `<label data-wname="${esc(w.name.toLowerCase())}"><input type="radio" name="wrap" value="${w.id}" ${c.wrap === w.id ? 'checked' : ''} data-change="wrap">${esc(w.name)}</label>`).join('') : '<div class="empty">queue นี้ยังไม่มี wrap-up code<br>เพิ่มได้ที่แท็บ Wrap-up Codes ของ queue</div>'}</div>
        <button class="btn pri" data-act="done" ${c.state === 'acw' ? '' : 'disabled'}>${noExit ? 'Save' : 'Done'}</button>
        <div class="simtip">After Call Work ของ queue นี้คือ <b>${esc(q.acw)}</b>${c.state === 'acw' ? '' : ' · ปุ่มจะกดได้หลังสายจบ'}</div>`;
      }
    }
    return `<section class="tools"><div class="ttabs" role="tablist">${tabs.map(t => `<button role="tab" aria-selected="${ui.tool === t[0]}" data-act="tool" data-arg="${t[0]}">${t[1]}</button>`).join('')}</div><div class="tbody">${b}</div></section>`;
  }

  /* ---------- หน้าตั้งค่า ---------- */
  const skillPills = u => Object.keys(u.skills).map(G.SK).filter(Boolean).map(s => `<span class="pill">${esc(s.name)} ${stars(u.skills[s.id])}</span>`).join('') || '<span style="color:var(--g-muted)">ไม่มี</span>';
  const uStatus = u => u.id === S.me ? (S.notResp ? 'Not Responding' : S.onq ? 'On Queue' : S.presence) : (u.onq ? (u.busyUntil > G.now() ? 'On Queue · Interacting' : 'On Queue · Idle') : 'Available (Off Queue)');
  function queues() {
    return `<div class="gpad"><div class="toolbar"><button class="btn pri" data-act="dlg" data-arg="createQueue">Create Queue</button></div>
    <table class="g"><thead><tr><th>Name</th><th>Division</th><th>Members</th><th>Evaluation Method</th><th>After Call Work</th><th></th></tr></thead><tbody>${S.queues.map(q => `<tr><td><button class="link" data-act="go" data-arg="queue:${q.id}">${esc(q.name)}</button></td><td>${q.division}</td><td>${q.members.length}</td><td>${q.eval}</td><td>${q.acw}</td><td><button class="link" data-act="delq" data-arg="${q.id}">Delete</button></td></tr>`).join('')}</tbody></table>
    <div class="simtip">queue ชื่อ Training มีมาให้สำหรับฝึกรับสาย ส่วน Sales, Support และ Billing ของ Smile Shop คุณจะสร้างเองในภารกิจของวันที่ 7</div></div>`;
  }
  function queue(id) {
    const q = G.Q(id); if (!q) return '<div class="gpad"><div class="empty">ไม่พบ queue นี้</div></div>';
    const tabs = ['General', 'Routing', 'Members', 'Wrap-up Codes', 'Voice'];
    let b = '';
    if (ui.qtab === 'General') b = `<div class="field"><label>Name</label><input type="text" value="${esc(q.name)}" disabled></div><div class="field"><label for="qdiv">Division</label><select id="qdiv" data-keep><option>Home</option></select></div>
      <div class="field"><label for="qacw">After Call Work</label><select id="qacw" data-keep data-rerender>${G.ACW.map(a => `<option ${a === (ui.acwPick || q.acw) ? 'selected' : ''}>${a}</option>`).join('')}</select><small>${{ 'Optional': 'agent จะเลือกรหัสหรือไม่ก็ได้', 'Mandatory, Discretionary': 'ต้องเลือกรหัส ใช้เวลาเท่าใดก็ได้', 'Mandatory, Time-boxed': 'ต้องเลือกรหัสภายในเวลาที่กำหนด และจบก่อนได้', 'Mandatory, Time-boxed no early exit': 'ต้องรอจนครบเวลา ปุ่มของ agent จะเป็น Save', 'Agent Requested': 'กลับไปรับงานทันที เว้นแต่ agent กด Request ACW ระหว่างสาย' }[ui.acwPick || q.acw]}</small></div>
      ${(ui.acwPick || q.acw).includes('Time-boxed') || (ui.acwPick || q.acw) === 'Agent Requested' ? `<div class="field"><label for="qacwt">After Call Work Timeout (Seconds)</label><input type="number" id="qacwt" data-keep min="1" max="3600" value="${q.acwTimeout}"><small>สูงสุด 3600 วินาที</small></div>` : ''}
      <button class="btn pri" data-act="saveq" data-arg="general">Save</button>`;
    if (ui.qtab === 'Routing') { G.flag('vRouting'); b = `<div class="field"><label for="qscore">Scoring Method</label><select id="qscore" data-keep>${['Conversation score', 'Priority score'].map(a => `<option ${a === q.score ? 'selected' : ''}>${a}</option>`).join('')}</select><small>ใช้ตัดสินว่างานไหนถูกหยิบก่อนเมื่อมีงานรอหลายงาน ระบบจำลองยังไม่ได้ใช้ค่านี้</small></div>
      <div class="field"><label for="qmethod">Routing Method</label><select id="qmethod" data-keep><option>Standard routing</option><option disabled>Bullseye routing (ยังไม่มีในระบบจำลอง)</option><option disabled>Preferred agent routing (ยังไม่มีในระบบจำลอง)</option><option disabled>Conditional group routing (ยังไม่มีในระบบจำลอง)</option><option disabled>Predictive routing (ยังไม่มีในระบบจำลอง)</option></select></div>
      <div class="flabel">Evaluation Method</div>${[['All skills matching', 'เฉพาะคนที่มีครบทุก skill แล้วเลือกคนที่ว่างนานที่สุด'], ['Best available skills', 'เฉพาะคนที่มี skill ที่ต้องการ แล้วเลือกคนที่คะแนนเฉลี่ยสูงสุด'], ['Disregard skills, next agent', 'ไม่ดู skill เลือกคนที่ว่างนานที่สุด']].map(e => `<label class="radio"><input type="radio" name="qeval" value="${e[0]}" ${q.eval === e[0] ? 'checked' : ''}><span>${e[0]}<br><small style="color:var(--g-muted)">${e[1]}</small></span></label>`).join('')}
      <p><button class="btn pri" data-act="saveq" data-arg="routing">Save</button></p>`; }
    if (ui.qtab === 'Members') b = `<div class="toolbar"><button class="btn pri" data-act="dlg" data-arg="addUser">Add User</button></div>${q.members.length ? `<table class="g"><thead><tr><th>Name</th><th>ACD Skills</th><th>Status</th><th>Action</th></tr></thead><tbody>${q.members.map(G.U).filter(Boolean).map(u => `<tr><td>${esc(u.name)}</td><td>${skillPills(u)}</td><td>${uStatus(u)}</td><td><button class="link" data-act="rmmember" data-arg="${u.id}" aria-label="Remove">✕</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">queue นี้ยังไม่มีสมาชิก สายที่เข้ามาจะรอจนกว่าจะมีคนรับ<br>กด Add User เพื่อเพิ่ม</div>'}`;
    if (ui.qtab === 'Wrap-up Codes') { const rest = S.wrapups.filter(w => !q.wrapups.includes(w.id)); b = `<div class="toolbar"><select id="qwsel" data-keep class="inp" style="max-width:260px" aria-label="Select new wrap-up codes">${rest.length ? rest.map(w => `<option value="${w.id}">${esc(w.name)}</option>`).join('') : '<option value="">ไม่มีรหัสให้เพิ่มแล้ว</option>'}</select><button class="btn pri" data-act="addqw" ${rest.length ? '' : 'disabled'}>Add</button></div>${q.wrapups.length ? `<table class="g"><thead><tr><th>Name</th><th></th></tr></thead><tbody>${q.wrapups.map(G.W).filter(Boolean).map(w => `<tr><td>${esc(w.name)}</td><td><button class="link" data-act="rmqw" data-arg="${w.id}">Remove</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">ยังไม่มี wrap-up code ใน queue นี้ agent จะไม่มีรหัสให้เลือกหลังจบสาย</div>'}<div class="simtip">ถ้ายังไม่มีรหัสที่ต้องการ ให้สร้างที่ Menu > Digital and Telephony > Wrap-Up Codes ก่อน</div>`; }
    if (ui.qtab === 'Voice') b = `<div class="field"><label for="qalert">Alerting Timeout (Seconds)</label><input type="number" id="qalert" data-keep min="7" max="59" value="${q.alert}"><small>เวลาที่สายดังรอให้ agent รับ ก่อนกลับเข้า queue</small></div><button class="btn pri" data-act="saveq" data-arg="voice">Save</button><div class="simtip">เอกสารที่อ่านไม่ได้ระบุค่าเริ่มต้นของช่องนี้ ระบบจำลองตั้งไว้ 15 วินาที แท็บ Voice ของจริงยังมีช่องอื่น เช่น In-Queue Flow, Default Script และ Hold Audio</div>`;
    return `<div class="gtabs" role="tablist">${tabs.map(t => `<button role="tab" aria-selected="${ui.qtab === t}" data-act="qtab" data-arg="${t}">${t}</button>`).join('')}</div><div class="gpad" style="padding-top:0">${ui.err ? `<p class="err">${esc(ui.err)}</p>` : ''}${b}</div>`;
  }
  function users() {
    return `<div class="gpad"><table class="g"><thead><tr><th>Name</th><th>Email</th><th>Division</th><th>Roles</th><th>ACD Skills</th><th>Status</th><th></th></tr></thead><tbody>${S.users.map(u => `<tr><td>${esc(u.name)}</td><td>${u.email}</td><td>${u.division}</td><td>${u.roles.map(r => `<span class="pill">${r}</span>`).join('')}</td><td>${skillPills(u)}</td><td>${uStatus(u)}</td><td><button class="btn sm" data-act="dlg" data-arg="more:${u.id}">More</button></td></tr>`).join('')}</tbody></table>
    <div class="simtip">Mali, Somchai และ Nok คือเพื่อนร่วมทีมจำลอง เปิดปิด On Queue ของแต่ละคนได้ที่แผงผู้ช่วยฝึกด้านขวา อีเมลทั้งหมดสมมติขึ้น</div></div>`;
  }
  function user(id) {
    const u = G.U(id), list = G.ROLES.filter(r => ui.roleView === 'All' || ui.roleEdit.includes(r[0]));
    return `<div class="gtabs"><button aria-selected="true">Roles</button></div><div class="gpad" style="padding-top:0"><div class="toolbar"><label class="flabel" for="rview">View</label><select id="rview" class="inp" style="width:130px" data-keep data-change="roleview"><option ${ui.roleView === 'All' ? 'selected' : ''}>All</option><option ${ui.roleView === 'Assigned' ? 'selected' : ''}>Assigned</option></select></div>
    <table class="g"><thead><tr><th>Role</th><th>ทำอะไรได้</th><th>Assigned</th><th>Divisions</th></tr></thead><tbody>${list.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><button class="sw" role="switch" aria-checked="${ui.roleEdit.includes(r[0])}" aria-label="Assigned ${r[0]}" data-act="roletoggle" data-arg="${r[0]}" ${r[0] === 'Employee' ? 'disabled title="ถอดออกไม่ได้"' : ''}></button></td><td>${ui.roleEdit.includes(r[0]) ? 'Home' : ''}</td></tr>`).join('')}</tbody></table>
    <p><button class="btn pri" data-act="saveroles" data-arg="${u.id}">Save</button> <button class="btn" data-act="back">Cancel</button></p>
    <div class="simtip">ของจริง role หนึ่งมี permission หลายสิบข้อ และเลือก division ได้ทีละ role ระบบจำลองมี division เดียวชื่อ Home</div></div>`;
  }
  function roles() {
    return `<div class="gpad"><table class="g"><thead><tr><th>Role</th><th>ทำอะไรได้</th><th>Members</th><th>Actions</th></tr></thead><tbody>${G.ROLES.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${S.users.filter(u => u.roles.includes(r[0])).length}</td><td><button class="btn sm" data-act="dlg" data-arg="members:${r[0]}">More</button></td></tr>`).join('')}</tbody></table>
    <div class="simtip">ชื่อ role เริ่มต้นตามหน้า Roles and permissions overview ผู้ดูแลสร้าง role ของบริษัทเองได้ permission เขียนเป็นลำดับสามส่วน เช่น Routing > Queue > Join</div></div>`;
  }
  function skills() {
    const lang = ui.skillcat === 'Languages';
    return `<div class="gpad"><div class="toolbar"><select class="inp" style="width:150px" data-change="skillcat" aria-label="Category"><option ${lang ? '' : 'selected'}>Skills</option><option ${lang ? 'selected' : ''}>Languages</option></select><button class="btn pri" data-act="dlg" data-arg="addSkill" ${lang ? 'disabled' : ''}>Add Skill</button></div>
    ${lang ? '<div class="empty">ระบบจำลองยังไม่มีส่วนของภาษา<br>ของจริงตั้งภาษาแยกจาก ACD skill และ agent ที่ไม่มีภาษาที่งานต้องการจะไม่ได้รับงานนั้น</div>' : (S.skills.length ? `<table class="g"><thead><tr><th>Name</th><th>Division</th><th>Users</th><th></th></tr></thead><tbody>${S.skills.map(s => `<tr><td>${esc(s.name)}</td><td>Home</td><td>${S.users.filter(u => u.skills[s.id] !== undefined).length}</td><td><button class="link" data-act="delskill" data-arg="${s.id}">Delete</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">ยังไม่มี ACD skill<br>กด Add Skill เพื่อสร้าง เช่น Refund หรือ VIP</div>')}
    <div class="simtip">สร้าง skill แล้วยังไม่มีผล จนกว่าจะให้ดาวกับผู้ใช้ที่หน้า Users (More > Assign Skills) ผู้ใช้หนึ่งคนมีได้สูงสุด 50 skill</div></div>`;
  }
  function wrapups() {
    return `<div class="gpad"><div class="toolbar"><button class="btn pri" data-act="dlg" data-arg="addWrap">Add Wrap-up Code</button></div><table class="g"><thead><tr><th>Name</th><th>Description</th><th>ใช้ใน queue</th><th></th></tr></thead><tbody>${S.wrapups.map(w => `<tr><td>${esc(w.name)}</td><td>${esc(w.desc)}</td><td>${S.queues.filter(q => q.wrapups.includes(w.id)).map(q => `<span class="pill">${esc(q.name)}</span>`).join('') || '<span style="color:var(--g-muted)">ยังไม่ได้ใช้</span>'}</td><td><button class="link" data-act="delwrap" data-arg="${w.id}">Delete</button></td></tr>`).join('')}</tbody></table>
    <div class="simtip">รหัสที่สร้างแล้วต้องเพิ่มเข้า queue ที่แท็บ Wrap-up Codes ของ queue นั้น agent จึงจะเลือกได้</div></div>`;
  }

  /* ---------- Analytics ---------- */
  function analytics() {
    return `<div class="gpad"><div class="card" style="max-width:520px"><div class="flabel" style="margin-bottom:8px">Default</div><p><button class="link" data-act="go" data-arg="qact">Queue Activity</button><br><span style="color:var(--g-muted)">สถานะของแต่ละ queue ในตอนนี้</span></p><p><button class="link" data-act="go" data-arg="inter">Interactions</button><br><span style="color:var(--g-muted)">รายการสายทั้งหมด พร้อมรายละเอียด</span></p></div><div class="simtip">ของจริงมีมุมมองอีกหลายสิบแบบ และค้นหาด้วยชื่อได้ ระบบจำลองมี 2 มุมมองที่ใช้ในคอร์ส</div></div>`;
  }
  const pct = (a, b) => b ? Math.round(a / b * 1000) / 10 + '%' : '–';
  function qact() {
    const t = G.now();
    const rows = S.queues.map(q => {
      const h = S.history.filter(x => x.q === q.name), live = S.convs.filter(c => c.q === q.id);
      const ans = h.filter(x => !x.abandoned), abn = h.filter(x => x.abandoned), off = h.length + live.length;
      const onq = q.members.map(G.U).filter(Boolean).filter(u => u.id === S.me ? (S.onq && !S.notResp) : u.onq).length;
      const inter = live.filter(c => c.state === 'connected').length + q.members.map(G.U).filter(u => u && u.bot && u.busyUntil > t).length;
      const aht = ans.length ? fmt(ans.reduce((a, x) => a + x.tTalk + x.tHeld + x.tAcw, 0) / ans.length) : '–';
      const asa = ans.length ? fmt(ans.reduce((a, x) => a + x.tWait, 0) / ans.length) : '–';
      return `<tr><td><b>${esc(q.name)}</b></td><td>${live.filter(c => c.state === 'waiting' || c.state === 'alerting').length}</td><td>${inter}</td><td>${onq}</td><td>${off}</td><td>${ans.length}</td><td>${abn.length}</td><td>${pct(ans.length, off)}</td><td>${pct(abn.length, off)}</td><td>${asa}</td><td>${aht}</td></tr>`;
    }).join('');
    return `<div class="gpad"><div class="toolbar"><button class="btn" data-act="noop">Refresh</button></div><div class="xscroll"><table class="g"><thead><tr><th>Queue</th><th>Waiting</th><th>Interacting</th><th>On Queue</th><th>Offer</th><th>Answer</th><th>Abandon</th><th>Answer %</th><th>Abandon %</th><th>ASA</th><th>Avg Handle</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="simtip">Waiting คือสายที่รออยู่ตอนนี้ Interacting คือ agent ที่กำลังคุย On Queue คือ agent ที่เปิดรับงาน ตัวเลขของเพื่อนร่วมทีมจำลองเป็นค่าสุ่ม ชื่อคอลัมน์ตามหน้า Metric definitions แต่ชุดคอลัมน์เริ่มต้นของจริงไม่ได้ระบุในเอกสารที่อ่าน</div></div>`;
  }
  function inter() {
    return `<div class="gpad"><div class="toolbar"><button class="btn" data-act="noop">Refresh</button><span style="color:var(--g-muted)">${S.history.length} interactions</span></div>${S.history.length ? `<table class="g"><thead><tr><th>Date</th><th>Users</th><th>Remote</th><th>Queue</th><th>Direction</th><th>Wait</th><th>Handle</th><th>Wrap-up</th></tr></thead><tbody>${S.history.map(x => `<tr class="click" data-act="dlg" data-arg="detail:${x.id}"><td>${clock(x.t)}</td><td>${esc(x.agent) || '<span style="color:var(--g-red)">Abandoned</span>'}</td><td>${esc(x.cust)}</td><td>${esc(x.q)}</td><td>${x.dir}</td><td>${fmt(x.tWait)}</td><td>${x.abandoned ? '–' : fmt(x.tTalk + x.tHeld + x.tAcw)}</td><td>${esc(x.wrap) || '–'}</td></tr>`).join('')}</tbody></table>` : '<div class="empty">ยังไม่มีสาย<br>ลองรับสายในหน้า Agent Workspace แล้วกลับมาดูที่นี่</div>'}<div class="simtip">กดแถวเพื่อดูรายละเอียด ของจริงกรองตามวันที่ queue และ wrap-up ได้ และเปิดฟังเสียงที่บันทึกไว้ได้ถ้ามีสิทธิ์</div></div>`;
  }

  /* ---------- Architect ---------- */
  function architect() {
    return `<div class="gtabs"><button aria-selected="true">Flows</button><button disabled title="ยังไม่มีในระบบจำลอง">Prompts</button></div><div class="gpad" style="padding-top:0"><div class="toolbar"><span class="flabel">Inbound call</span><button class="btn pri" data-act="dlg" data-arg="createFlow">Add</button><button class="btn" data-act="noop">Refresh</button></div>
    ${S.flows.length ? `<table class="g"><thead><tr><th>Name</th><th>Locked</th><th>Checked In</th><th>Published</th><th>Description</th><th></th></tr></thead><tbody>${S.flows.map(f => `<tr><td><button class="link" data-act="go" data-arg="flow:${f.id}">${esc(f.name)}</button></td><td></td><td>${f.ver ? f.ver + '.0' : ''}</td><td>${f.pubVer ? f.pubVer + '.0' : ''}</td><td>${esc(f.desc)}</td><td><button class="link" data-act="delflow" data-arg="${f.id}">Delete</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">ยังไม่มี Inbound call flow<br>กด Add เพื่อสร้าง flow แรก</div>'}
    <div class="simtip">ของจริงมี flow อีกหลายประเภท เช่น In-queue call, Common module และ Bot flow ระบบจำลองมีเฉพาะ Inbound call ที่ใช้ใน Phase 3</div></div>`;
  }
  function flow(id) {
    const f = G.F(id); if (!f) return '<div class="gpad"><div class="empty">ไม่พบ flow นี้</div></div>';
    const d = f.draft, qopts = sel => `<option value="">เลือก queue</option>` + S.queues.map(q => `<option value="${q.id}" ${q.id === sel ? 'selected' : ''}>${esc(q.name)}</option>`).join('');
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '*', '#'];
    const is = ui.issues;
    return `<div class="archbar"><button class="btn ${ui.dirty ? 'pri' : ''}" data-act="fsave">Save${ui.dirty ? ' •' : ''}</button><span class="pill">Version ${f.ver || 0}.0</span><button class="btn" data-act="fvalidate">Validate${is ? `<span class="n ${is.length ? '' : 'ok'}">${is.length}</span>` : ''}</button><button class="btn" data-act="fpublish">Publish</button><span style="color:var(--g-muted)">${f.pubVer ? 'Published ' + f.pubVer + '.0' : 'ยังไม่ได้ publish'}</span></div>
    <div class="arch" style="height:calc(100% - 50px)"><aside class="toolbox"><h5>Toolbox</h5><div class="cat">Audio<span>Play Audio</span></div><div class="cat">Data<span>Update Data, Call Data Action</span></div><div class="cat">Menu<span>Jump to Menu</span></div><div class="cat">Transfer</div><button data-act="addopt" data-arg="acd">+ Transfer to ACD</button><div class="cat">Disconnect</div><button data-act="addopt" data-arg="disc">+ Disconnect</button><div class="simtip" style="margin:10px 8px">ของจริงลาก action มาวางในเมนู ระบบจำลองใช้การกด และเปิดเฉพาะ 2 action นี้</div></aside>
    <div class="canvas">${is ? `<div class="issues ${is.length ? '' : 'ok'}">${is.length ? '<b>Validate พบ ' + is.length + ' ข้อ</b><br>' + is.map(esc).join('<br>') : '<b>Validate ผ่าน</b> ไม่มีข้อผิดพลาด กด Publish เพื่อเปิดใช้'}</div>` : ''}
      <div class="node start">Start</div><div class="wire"></div>
      <div class="node"><h6>Starting Menu · Main Menu</h6><div class="nb"><div class="field" style="max-width:none"><label for="fgreet">Initial Greeting (Text To Speech)</label><textarea id="fgreet" class="inp" rows="2" data-keep data-flow="greet" placeholder="เช่น Thank you for calling Smile Shop.">${esc(d.greet)}</textarea></div><div class="field" style="max-width:none;margin:0"><label for="fprompt">Menu Prompt</label><textarea id="fprompt" class="inp" rows="2" data-keep data-flow="prompt" placeholder="เช่น Press 1 for Sales, 2 for Support, 3 for Billing.">${esc(d.prompt)}</textarea></div></div></div>
      <div class="wire"></div>
      <div class="opts">${d.opts.length ? d.opts.map((o, i) => `<div class="node"><h6>${o.type === 'acd' ? 'Transfer to ACD' : 'Disconnect'}<span class="sp"></span><button class="link" data-act="delopt" data-arg="${i}">Delete</button></h6><div class="nb"><div class="opt2"><div class="field"><label>DTMF</label><select class="inp" data-opt="${i}:key">${keys.map(k => `<option ${k === o.key ? 'selected' : ''}>${k}</option>`).join('')}</select></div><div class="field"><label>Name</label><input type="text" class="inp" id="on${i}" data-keep data-opt="${i}:label" value="${esc(o.label)}" placeholder="เช่น Sales"></div>${o.type === 'acd' ? `<div class="field"><label>Queue</label><select class="inp" data-opt="${i}:queue">${qopts(o.queue)}</select></div>` : '<div></div>'}</div>
        ${o.type === 'acd' ? `<div class="opt2" style="grid-template-columns:1fr 1fr;margin-top:8px"><div class="field"><label>ACD Skill (ไม่บังคับ)</label><select class="inp" data-opt="${i}:skill"><option value="">ไม่กำหนด</option>${S.skills.map(s => `<option value="${s.id}" ${s.id === o.skill ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></div><div class="field"><label>Pre-Transfer Audio</label><input type="text" class="inp" id="oa${i}" data-keep data-opt="${i}:audio" value="${esc(o.audio)}" placeholder="เช่น Please hold."></div></div>` : `<div class="field" style="margin:8px 0 0;max-width:none"><label>Audio ก่อนวางสาย</label><input type="text" class="inp" id="oa${i}" data-keep data-opt="${i}:audio" value="${esc(o.audio)}" placeholder="เช่น Goodbye."></div>`}</div></div>`).join('') : '<div class="empty">Main Menu ยังไม่มีตัวเลือก<br>กด "+ Transfer to ACD" ใน Toolbox ทางซ้าย</div>'}</div>
      <div class="simtip" style="max-width:560px;margin:14px auto 0">ภาษาเริ่มต้นของ flow นี้คือ English (United States) เพราะเสียงอ่านภาษาไทยมีเฉพาะใน enhanced TTS พิมพ์ข้อความเป็นภาษาใดก็ได้เพื่อฝึก</div>
    </div></div>`;
  }
  function callrouting() {
    return `<div class="gpad"><div class="toolbar"><button class="btn pri" data-act="dlg" data-arg="addRoute">Add Call Route</button></div>${S.routes.length ? `<table class="g"><thead><tr><th>Name</th><th>Inbound Numbers</th><th>Open: Route to</th><th></th></tr></thead><tbody>${S.routes.map(r => `<tr><td>${esc(r.name)}</td><td>${G.NUMBER}</td><td>${G.F(r.flow) ? esc(G.F(r.flow).name) + (G.F(r.flow).pub ? '' : ' <span style="color:var(--g-red)">(ยังไม่ได้ publish)</span>') : '<span style="color:var(--g-red)">flow ถูกลบ</span>'}</td><td><button class="link" data-act="delroute" data-arg="${r.id}">Delete</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">ยังไม่มี call route<br>สายที่โทรเข้าเบอร์ ' + G.NUMBER + ' ยังไม่รู้ว่าต้องไป flow ใด</div>'}
    <div class="simtip">ของจริงเลือกได้ว่าจะใช้ flow ใดในเวลาทำการ นอกเวลา และวันหยุด โดยผูกกับ schedule group ระบบจำลองมีแบบ "Always" อย่างเดียว เบอร์ ${G.NUMBER} สมมติขึ้นสำหรับฝึก</div></div>`;
  }
  function stub(name) { return `<div class="gpad"><div class="empty"><b>${esc(name)}</b><br>หน้านี้ยังไม่เปิดในระบบจำลอง<br>${esc(STUB[name] || '')}</div></div>`; }

  /* ---------- กล่องโต้ตอบ ---------- */
  function dialog() {
    const d = ui.dlg; if (!d) return '';
    const [type, arg] = d.split(':'), err = ui.err ? `<p class="err">${esc(ui.err)}</p>` : '';
    const wrap = (title, body, foot) => `<div class="gmodalwrap" data-act="closedlg"><div class="gmodal" role="dialog" aria-modal="true" aria-label="${esc(title)}" data-stop><h3>${esc(title)}</h3><div class="body">${body}</div><div class="foot">${foot}</div></div></div>`;
    const cancel = '<button class="btn" data-act="closedlg" data-force>Cancel</button>';
    if (type === 'createQueue') return wrap('Create Queue', `${err}<div class="field"><label for="dname">Name</label><input type="text" id="dname" data-keep autofocus><small>ต้องไม่ซ้ำ และไม่มีอักขระพิเศษ</small></div><div class="field"><label for="ddiv">Division</label><select id="ddiv" data-keep><option>Home</option></select></div><div class="field"><label for="dcopy">Copy settings and members from</label><select id="dcopy" data-keep><option value="">ไม่คัดลอก</option>${S.queues.map(q => `<option value="${q.id}">${esc(q.name)}</option>`).join('')}</select></div>`, cancel + '<button class="btn pri" data-act="createq">Save</button>');
    if (type === 'addUser') { const q = G.Q(ui.page.split(':')[1]), rest = S.users.filter(u => !q.members.includes(u.id)); return wrap('Add User', rest.length ? rest.map(u => `<label class="radio"><input type="checkbox" name="au" value="${u.id}"><span>${esc(u.name)}<br><small style="color:var(--g-muted)">${skillPills(u)}</small></span></label>`).join('') : 'ทุกคนเป็นสมาชิกของ queue นี้แล้ว', cancel + `<button class="btn pri" data-act="addmembers" ${rest.length ? '' : 'disabled'}>Add Selected</button>`); }
    if (type === 'addSkill') return wrap('Add Skill', `${err}<div class="field"><label for="dname">New ACD Skill</label><input type="text" id="dname" data-keep autofocus></div><div class="field"><label>Division</label><select><option>Home</option></select></div>`, cancel + '<button class="btn pri" data-act="createskill">Save</button>');
    if (type === 'addWrap') return wrap('Add Wrap-up Code', `${err}<div class="field"><label for="dname">Name</label><input type="text" id="dname" data-keep maxlength="256" autofocus><small>สูงสุด 256 ตัวอักษร</small></div><div class="field"><label for="ddesc">Description</label><input type="text" id="ddesc" data-keep></div>`, cancel + '<button class="btn pri" data-act="createwrap">Save</button>');
    if (type === 'more') { const u = G.U(arg); return wrap(u.name, `<p><button class="link" data-act="go" data-arg="user:${u.id}">Edit Person</button><br><span style="color:var(--g-muted)">ให้หรือถอด role</span></p><p><button class="link" data-act="dlg" data-arg="assignSkills:${u.id}">Assign Skills</button><br><span style="color:var(--g-muted)">ให้ ACD skill และคะแนนความถนัด</span></p>`, cancel); }
    if (type === 'assignSkills') { const u = G.U(arg); return wrap('Assign Skills', `<p class="flabel">Selected user: ${esc(u.name)}</p>${S.skills.length ? `<table class="g"><thead><tr><th>Skill</th><th>Assigned</th><th>Proficiency</th></tr></thead><tbody>${S.skills.map(s => `<tr><td>${esc(s.name)}</td><td><input type="checkbox" id="as${s.id}" ${u.skills[s.id] !== undefined ? 'checked' : ''} aria-label="Assigned ${esc(s.name)}"></td><td><select id="ap${s.id}" class="inp" style="width:120px" aria-label="Proficiency ${esc(s.name)}">${[0, 1, 2, 3, 4, 5].map(n => `<option value="${n}" ${(u.skills[s.id] === undefined ? 3 : u.skills[s.id]) === n ? 'selected' : ''}>${n} ดาว</option>`).join('')}</select></td></tr>`).join('')}</tbody></table><div class="simtip">0 คือถนัดน้อย 5 คือถนัดมาก การเปลี่ยนแปลงมีผลทันที</div>` : '<div class="empty">ยังไม่มี ACD skill<br>สร้างก่อนที่ Menu > User Management > ACD Skills and Languages</div>'}`, cancel + `<button class="btn pri" data-act="saveskills" data-arg="${u.id}" ${S.skills.length ? '' : 'disabled'}>Complete</button>`); }
    if (type === 'members') return wrap('Change Membership: ' + arg, `<table class="g"><tbody>${S.users.filter(u => u.roles.includes(arg)).map(u => `<tr><td>${esc(u.name)}</td></tr>`).join('') || '<tr><td>ยังไม่มีผู้ใช้ใน role นี้</td></tr>'}</tbody></table><div class="simtip">ของจริงเพิ่มหรือถอดคนจากหน้านี้ได้ ในระบบจำลองให้แก้ที่หน้า Users > More > Edit Person</div>`, cancel);
    if (type === 'createFlow') return wrap('Create Flow', `${err}<div class="field"><label for="dname">Name</label><input type="text" id="dname" data-keep maxlength="200" autofocus><small>สูงสุด 200 ตัวอักษร และไม่ซ้ำใน flow ประเภทเดียวกัน</small></div><div class="field"><label for="ddesc">Description</label><input type="text" id="ddesc" data-keep></div><div class="field"><label>Default Language</label><select><option>English (United States)</option></select></div><div class="field"><label>Divisions</label><select><option>Home</option></select></div>`, cancel + '<button class="btn pri" data-act="createflow">Create Flow</button>');
    if (type === 'addRoute') return wrap('Add Call Route', `${err}<div class="field"><label for="dname">Name</label><input type="text" id="dname" data-keep autofocus value="Smile Shop Main Line"></div><div class="field"><label>Inbound Numbers</label><select><option>${G.NUMBER}</option></select></div><div class="flabel">When is this call route open?</div><label class="radio"><input type="radio" checked><span>Always</span></label><label class="radio"><input type="radio" disabled><span style="color:var(--g-muted)">Based on a schedule group (ยังไม่มีในระบบจำลอง)</span></label><div class="field" style="margin-top:10px"><label for="dflow">Route to</label><select id="dflow" data-keep><option value="">เลือก call flow</option>${S.flows.map(f => `<option value="${f.id}">${esc(f.name)}${f.pub ? '' : ' (ยังไม่ได้ publish)'}</option>`).join('')}</select></div>`, cancel + '<button class="btn pri" data-act="createroute">Save</button>');
    if (type === 'xfer') {
      const c = cur(), consult = arg === 'consult', tabs = ['All', 'User', 'Queue', 'External Contact'];
      const us = S.users.filter(u => u.bot).map(u => ({ k: 'User', id: u.id, n: u.name, s: G.botFree(u) ? 'On Queue · Idle' : u.onq ? 'ติดสายอยู่' : 'Off Queue', ok: G.botFree(u) }));
      const qs = S.queues.filter(q => q.id !== c.q).map(q => ({ k: 'Queue', id: q.id, n: q.name, s: q.members.length + ' members', ok: !consult }));
      const list = us.concat(qs).filter(x => ui.xtab === 'All' || ui.xtab === x.k);
      return wrap(consult ? 'Consult' : 'Transfer', `<div class="gtabs" style="padding:0">${tabs.map(t => `<button aria-selected="${ui.xtab === t}" data-act="xtab" data-arg="${t}">${t}</button>`).join('')}</div>${ui.xtab === 'External Contact' ? '<div class="empty">ระบบจำลองยังไม่มี External Contact</div>' : (list.length ? `<table class="g"><tbody>${list.map(x => `<tr><td><b>${esc(x.n)}</b><br><span style="color:var(--g-muted)">${x.k} · ${x.s}</span></td><td style="text-align:right"><button class="btn sm pri" data-act="doxfer" data-arg="${arg}:${x.k}:${x.id}" ${x.ok ? '' : 'disabled'}>${consult ? 'Consult' : 'Transfer'}</button></td></tr>`).join('')}</tbody></table>` : '<div class="empty">ไม่มีปลายทาง<br>สร้าง queue เพิ่ม หรือเปิด On Queue ให้เพื่อนร่วมทีมที่แผงขวา</div>')}<div class="simtip">${consult ? 'Consult: คุยกับปลายทางก่อน ลูกค้าถูกพักสายไว้ ระบบจำลองปรึกษาได้เฉพาะกับคนที่ On Queue และว่างอยู่' : 'Blind transfer: โอนทันทีโดยไม่คุยกับปลายทาง โอนไป queue ได้เสมอ ส่วนโอนไปหาคน ปลายทางต้อง On Queue และว่างอยู่'}</div>`, cancel);
    }
    if (type === 'detail') { const x = S.history.find(h => h.id === arg); if (!x) return ''; G.flag('vDetail'); return wrap('Interaction · ' + x.cust, `<dl class="kv"><dt>เริ่ม</dt><dd>${clock(x.t)}</dd><dt>Remote (ANI)</dt><dd>${esc(x.cust)} · ${esc(x.num)}</dd><dt>เรื่อง</dt><dd>${esc(x.topic)}</dd><dt>เส้นทาง</dt><dd>${x.path.map(esc).join('<br>')}</dd><dt>Queue</dt><dd>${esc(x.q)}</dd><dt>Skill ที่ต้องการ</dt><dd>${x.need.join(', ') || 'ไม่มี'}</dd><dt>รอใน queue</dt><dd>${fmt(x.tWait)}</dd><dt>ผล</dt><dd>${x.abandoned ? 'Abandoned: ลูกค้าวางก่อนถึง agent' : 'รับโดย ' + esc(x.agent)}</dd>${x.abandoned ? '' : `<dt>Talk</dt><dd>${fmt(x.tTalk)}</dd><dt>Hold</dt><dd>${fmt(x.tHeld)}</dd><dt>ACW</dt><dd>${fmt(x.tAcw)}</dd><dt>Handle รวม</dt><dd>${fmt(x.tTalk + x.tHeld + x.tAcw)}</dd><dt>Wrap-up</dt><dd>${esc(x.wrap) || 'ไม่ได้เลือก'}</dd><dt>การโอน</dt><dd>${esc(x.xfer) || 'ไม่มี'}</dd><dt>Notes</dt><dd>${esc(x.notes) || 'ไม่มี'}</dd>`}</dl>`, '<button class="btn pri" data-act="closedlg" data-force>Close</button>'); }
    if (type === 'reset') return wrap('ล้างข้อมูลระบบจำลอง', '<p style="line-height:1.7;font-family:var(--th)">จะลบ queue, skill, wrap-up code, flow, ประวัติสาย และความคืบหน้าของภารกิจทั้งหมดในระบบจำลอง แล้วเริ่มใหม่เหมือนวันแรก การกระทำนี้ย้อนกลับไม่ได้ ความคืบหน้าในหน้าเรียนไม่ถูกลบ</p>', cancel + '<button class="btn danger" data-act="doreset">ล้างข้อมูลทั้งหมด</button>');
    return '';
  }

  /* ---------- ผู้ช่วยฝึก ---------- */
  function trainerHtml() {
    const mk = S.mission, ms = G.M[mk], done = ms.steps.map(G.stepDone), ci = done.indexOf(false), t = G.now();
    const k = pkey(), live = S.convs;
    const hear = c => c.state === 'waiting' || c.state === 'alerting' ? 'เสียงรอสายของ queue' : c.state === 'acw' ? 'สายจบแล้ว' : c.consult ? 'เสียงรอสาย เพราะ agent กำลังปรึกษาคนอื่น' : c.held ? 'เสียงรอสาย เพราะ agent กด Hold' : c.muted ? 'ความเงียบ เพราะ agent ปิดไมค์' : 'เสียงของ agent';
    const stateTh = c => ({ waiting: 'รอใน queue ' + G.Q(c.q).name, alerting: 'กำลังดังที่หน้าจอของคุณ', connected: 'กำลังคุยกับคุณ', acw: 'สายจบแล้ว คุณกำลังปิดงาน' }[c.state]);
    const ivr = ui.ivr;
    return `<div class="t-head"><b>ผู้ช่วยฝึก</b><a href="index.html#/day/${ms.day}">กลับไปบทเรียนวันที่ ${ms.day}</a></div>
    <div class="tbox"><h3>ภารกิจ <small>${done.filter(Boolean).length}/${ms.steps.length}</small></h3><select data-change="mission" aria-label="เลือกภารกิจ">${Object.keys(G.M).map(x => `<option value="${x}" ${x === mk ? 'selected' : ''}>${esc(window.MISSION_NAME[x])} · วันที่ ${G.M[x].day}</option>`).join('')}</select>
      <ol class="steps">${ms.steps.map((s, i) => `<li class="${done[i] ? 'ok' : ''} ${i === ci ? 'cur' : ''}"><i class="ck">${done[i] ? '✓' : ''}</i><span>${esc(s.t)}</span></li>`).join('')}</ol>
      ${ci >= 0 ? `<div class="hint"><b>ขั้นถัดไป ทำอย่างไร</b>${esc(ms.steps[ci].h)}</div>` : `<div class="hint"><b>ทำครบทุกขั้นแล้ว</b>กลับไปทำแท็บ "ทบทวน" ของบทเรียน หรือเลือกภารกิจอื่น</div>`}
      <div class="trow"><button class="tbtn ghost sm" data-act="resetmission">เริ่มภารกิจนี้ใหม่</button></div></div>
    <div class="tbox"><h3>หน้านี้คืออะไร</h3>${esc(HELP[k] || '')}${k === 'stub' ? ' ' + esc(STUB[ui.page.split(':')[1]] || '') : ''}</div>
    <div class="tbox"><h3>โทรศัพท์ลูกค้า <small>คุณเล่นเป็นลูกค้าเอง</small></h3>
      <span class="tlabel">ลูกค้าและเรื่องที่โทรมา</span><select data-change="cwho">${G.CUSTS.map((c, i) => `<option value="${i}" ${i === ui.cust.who ? 'selected' : ''}>${esc(c.name)} · ${esc(c.topic)}</option>`).join('')}</select>
      <span class="tlabel">วิธีโทร</span><select data-change="cmode"><option value="queue" ${ui.cust.mode === 'queue' ? 'selected' : ''}>เข้า queue โดยตรง (ข้าม IVR)</option><option value="ivr" ${ui.cust.mode === 'ivr' ? 'selected' : ''}>โทรเข้าเบอร์ ${G.NUMBER} ผ่าน IVR</option></select>
      ${ui.cust.mode === 'queue' ? `<span class="tlabel">queue ปลายทาง</span><select data-change="cq">${S.queues.map(q => `<option value="${q.id}" ${q.id === ui.cust.q ? 'selected' : ''}>${esc(q.name)} (${q.members.length} คน)</option>`).join('')}</select><span class="tlabel">skill ที่สายนี้ต้องการ</span><select data-change="cneed"><option value="">ไม่ต้องการ skill</option>${S.skills.map(s => `<option value="${s.id}" ${s.id === ui.cust.need ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>` : ''}
      <div class="trow"><button class="tbtn" data-act="call">โทรเข้า</button><small style="color:var(--tmuted)">ลูกค้าจะวางเองถ้ารอเกิน 90 วินาที</small></div>
      ${ivr ? `<div class="heard" id="heard">${ivr.heard.map(h => `<div>${h[0] === 'sys' ? '<b>ระบบพูด:</b> ' : h[0] === 'you' ? '<b>ลูกค้า:</b> ' : '<i style="color:var(--tmuted)">'}${esc(h[1])}${h[0] === 'note' ? '</i>' : ''}</div>`).join('')}</div>${ivr.done ? '<div class="trow"><button class="tbtn ghost sm" data-act="ivrclose">ปิด</button></div>' : `<div class="keypad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(x => `<button data-act="key" data-arg="${x}">${x}</button>`).join('')}</div><div class="trow"><button class="tbtn ghost sm" data-act="ivrclose">วางสาย</button></div>`}` : ''}
      ${live.map(c => `<div class="live"><b>${esc(c.cust.name)}</b>${esc(stateTh(c))} · <span data-t0="${c.state === 'connected' ? c.tAnswer : c.state === 'acw' ? c.tEnd : c.tEnter}"></span><br><span class="hear">ลูกค้าได้ยิน: ${hear(c)}</span>${c.state === 'waiting' ? `<br><small style="color:var(--tmuted)">จะวางเองใน <span data-left="${c.tEnter + G.PATIENCE}"></span></small>` : ''}${c.state !== 'acw' ? `<div class="trow" style="margin-top:4px"><button class="tbtn ghost sm" data-act="hangup" data-arg="${c.id}">ลูกค้าวางสาย</button></div>` : ''}</div>`).join('')}</div>
    <div class="tbox"><h3>ACD ทำอะไรไป <small>ของจริงไม่แสดงให้เห็น</small></h3><div class="log">${S.log.length ? S.log.slice(0, 12).map(l => `<div><time>${clock(l.t)}</time><br>${esc(l.m)}</div>`).join('') : '<span style="color:var(--tmuted)">ยังไม่มีเหตุการณ์ ลองโทรเข้าดู</span>'}</div></div>
    <div class="tbox"><h3>เพื่อนร่วมทีมจำลอง <small>รับสายแทนคุณได้</small></h3><div class="team">${S.users.filter(u => u.bot).map(u => `<div><span><b>${esc(u.short)}</b><small>${Object.keys(u.skills).map(G.SK).filter(Boolean).map(s => s.name + ' ' + u.skills[s.id] + '★').join(' · ') || 'ยังไม่มี skill'} · queue: ${S.queues.filter(q => q.members.includes(u.id)).map(q => q.name).join(', ') || 'ยังไม่อยู่ใน queue ใด'}${u.busyUntil > t ? ' · ติดสายอีก ' + Math.ceil((u.busyUntil - t) / 1000) + ' วิ' : ''}</small></span><span style="white-space:nowrap;font-size:12px">${u.onq ? 'On Queue' : 'Off Queue'} <button class="sw" role="switch" aria-checked="${!!u.onq}" aria-label="On Queue ${esc(u.short)}" data-act="botq" data-arg="${u.id}"></button></span></div>`).join('')}</div>${S.users.some(u => u.bot && u.busyUntil > t) ? '<div class="trow"><button class="tbtn ghost sm" data-act="freebots">ให้ทุกคนว่างทันที</button></div>' : ''}</div>
    <div class="trow" style="justify-content:center"><button class="tbtn ghost sm" data-act="dlg" data-arg="reset">ล้างข้อมูลระบบจำลอง</button></div>`;
  }

  /* ---------- วาดหน้าจอ ---------- */
  function pageHtml() {
    const k = pkey(), id = ui.page.split(':')[1];
    return ({ workspace, queues, users, roles, skills, wrapups, analytics, qact, inter, architect, callrouting }[k] || ({ queue, user, flow, stub }[k]) || workspace)(id);
  }
  function render() {
    S = G.S;
    const keep = {}, act = document.activeElement, actId = act && act.id, pos = act && act.selectionStart;
    document.querySelectorAll('[data-keep][id]').forEach(e => { keep[e.id] = e.type === 'checkbox' ? e.checked : e.value; });
    const sc = {}; ['.gmain', '.canvas', '.cbody', '.tbody', '.gmenu'].forEach(s => { const e = app.querySelector(s); if (e) sc[s] = e.scrollTop; });
    const tsc = trainer.scrollTop, checks = [...app.querySelectorAll('input[name=au]:checked')].map(e => e.value);
    document.body.classList.toggle('notrainer', !ui.trainer);
    const ws = ui.page === 'workspace';
    app.innerHTML = topbar() + (ws ? '' : bar()) + `<div class="gmain">${ui.menu ? menuHtml() : ''}${pageHtml()}</div>${dialog()}${ui.toast ? `<div class="toast" role="status">${esc(ui.toast.msg)}</div>` : ''}`;
    trainer.innerHTML = trainerHtml();
    Object.keys(keep).forEach(id => { const e = document.getElementById(id); if (e && e.hasAttribute('data-keep') && !e.hasAttribute('data-fresh')) { if (e.type === 'checkbox') e.checked = keep[id]; else if (e.tagName !== 'SELECT' || [...e.options].some(o => o.value === keep[id])) e.value = keep[id]; } });
    checks.forEach(v => { const e = app.querySelector(`input[name=au][value="${v}"]`); if (e) e.checked = true; });
    Object.keys(sc).forEach(s => { const e = app.querySelector(s); if (e) e.scrollTop = sc[s]; });
    trainer.scrollTop = tsc;
    const h = document.getElementById('heard'); if (h) h.scrollTop = h.scrollHeight;
    if (actId) { const e = document.getElementById(actId); if (e) { e.focus(); if (pos != null && e.setSelectionRange) try { e.setSelectionRange(pos, pos); } catch (x) { /* บางช่องไม่รองรับ */ } } }
    else { const a = app.querySelector('.gmodal [autofocus]'); if (a) a.focus(); }
    timers();
  }
  function timers() {
    const t = G.now();
    document.querySelectorAll('[data-t0]').forEach(e => { e.textContent = fmt(t - +e.dataset.t0); });
    document.querySelectorAll('[data-left]').forEach(e => { e.textContent = fmt(+e.dataset.left - t); });
    document.querySelectorAll('[data-bar]').forEach(e => { e.style.width = Math.max(0, 100 - (t - +e.dataset.a) / +e.dataset.d * 100) + '%'; });
  }
  const commit = () => { G.save(); render(); };

  /* ---------- การกดปุ่ม ---------- */
  const nameOk = n => /^[\p{L}\p{N} _-]+$/u.test(n);
  const A = {
    noop() { toast('รีเฟรชแล้ว'); },
    trainer() { ui.trainer = !ui.trainer; },
    menu() { ui.menu = !ui.menu; ui.drop = null; if (ui.menu) G.flag('menu'); },
    drop(a) { ui.drop = ui.drop === a ? null : a; ui.menu = false; },
    go(a) { go(a); },
    back() { ui.page = ui.back.pop() || 'workspace'; ui.dlg = null; ui.err = ''; ui.menu = false; ui.issues = null; if (pkey() === 'user') ui.roleEdit = G.U(ui.page.split(':')[1]).roles.slice(); },
    phone(a) { S.phone = a === '1'; ui.drop = null; toast(S.phone ? 'เลือก Smile Shop WebRTC Phone แล้ว ไอคอน Calls ไม่เป็นสีแดงแล้ว' : 'ยกเลิกการเลือกโทรศัพท์แล้ว'); if (!S.phone && S.onq) { S.onq = false; } },
    toggleq() {
      if (S.notResp) { S.notResp = false; S.onq = true; G.flag('recovered'); toast('กลับมา On Queue แล้ว'); return; }
      if (!S.onq && !S.phone) { toast('ยังไม่ได้เลือกโทรศัพท์ กด Calls บนแถบบนแล้วเลือกก่อน (ระบบจำลองบังคับให้เลือกก่อนเปิด On Queue)'); return; }
      S.onq = !S.onq; if (S.onq) { G.flag('onq'); toast('On Queue: ACD ส่งงานจาก queue ที่คุณเป็นสมาชิกมาได้แล้ว'); } else toast('Off Queue: กลับไปเป็นสถานะ ' + S.presence + ' งานที่ทำค้างอยู่ยังทำต่อได้');
    },
    status(a) { S.presence = a; S.onq = false; S.notResp = false; ui.drop = null; if (a === 'Break') G.flag('stBreak'); toast('สถานะ: ' + a + (a === 'Available' ? ' (ออนไลน์ แต่ยังไม่รับงานจาก queue)' : ' (ไม่รับงานจาก queue)')); },
    sel(a) { ui.sel = a; },
    tool(a) { ui.tool = a; },
    answer(a) { const c = S.convs.find(x => x.id === a); if (c && c.state === 'alerting') { G.answer(c); ui.sel = a; ui.tool = 'script'; } },
    decline(a) { const c = S.convs.find(x => x.id === a); if (c) { G.noAnswer(c, true); toast('คุณกด Decline สายกลับเข้า queue และสถานะของคุณเป็น Not Responding'); } },
    mute() { const c = cur(); if (c) c.muted = !c.muted; },
    hold() { const c = cur(); if (c) G.toggleHold(c); },
    reqacw() { const c = cur(); if (c) c.reqAcw = !c.reqAcw; },
    end() { const c = cur(); if (!c) return; const q = G.Q(c.q); G.endCall(c); if (S.convs.includes(c)) ui.tool = 'wrap'; else toast('queue นี้ตั้ง After Call Work เป็น Agent Requested และคุณไม่ได้กด Request ACW จึงกลับไปรับงานทันที'); void q; },
    done() {
      const c = cur(); if (!c || c.state !== 'acw') return; const q = G.Q(c.q);
      if (G.isMand(q) && !c.wrap) { toast('queue นี้ตั้ง After Call Work เป็น "' + q.acw + '" ต้องเลือก wrap-up code ก่อน'); return; }
      if (q.acw === G.ACW[3]) { toast('บันทึกรหัสแล้ว แต่ queue นี้ไม่ให้จบก่อนเวลา ต้องรอจนเวลา ACW หมด'); return; }
      const had = c.wrap; G.finish(c); ui.sel = null; ui.tool = 'script'; toast(had ? 'ปิดงานแล้ว คุณพร้อมรับสายถัดไป' : 'ปิดงานโดยไม่ได้เลือกรหัส ทำได้เพราะ queue นี้ตั้ง After Call Work เป็น ' + q.acw);
    },
    xfer(a) { ui.dlg = 'xfer:' + a; ui.xtab = 'All'; },
    xtab(a) { ui.xtab = a; },
    doxfer(a) {
      const [mode, kind, id] = a.split(':'), c = cur(); if (!c) return; ui.dlg = null;
      if (kind === 'Queue') { G.transferQueue(c, id); ui.tool = 'wrap'; toast('โอนแบบ blind ไป queue ' + G.Q(id).name + ' แล้ว ส่วนของคุณจบ เหลือเลือก wrap-up code'); }
      else if (mode === 'consult') { c.consult = id; if (!c.held) { c.held = true; c.heldSince = G.now(); } }
      else { G.transferUser(c, id, false); ui.tool = 'wrap'; toast('โอนแบบ blind ไปที่ ' + G.U(id).name + ' แล้ว'); }
    },
    consultxfer() { const c = cur(); if (c && c.consult) { const u = c.consult; G.transferUser(c, u, true); ui.tool = 'wrap'; toast('โอนแบบ consult ไปที่ ' + G.U(u).name + ' แล้ว ลูกค้าไม่ต้องเล่าเรื่องใหม่'); } },
    consultcancel() { const c = cur(); if (c) { c.consult = null; toast('ยกเลิกการปรึกษาแล้ว ลูกค้ายังถูกพักสายอยู่ กด Resume เพื่อคุยต่อ'); } },
    dlg(a) { ui.dlg = a; ui.err = ''; },
    closedlg() { ui.dlg = null; ui.err = ''; },
    qtab(a) { ui.qtab = a; ui.err = ''; ui.acwPick = null; },
    createq() {
      const n = val('dname'), copy = G.Q(val('dcopy'));
      if (!n) return void (ui.err = 'ใส่ชื่อ queue ก่อน');
      if (!nameOk(n)) return void (ui.err = 'ชื่อ queue มีอักขระพิเศษไม่ได้ ใช้ตัวอักษร ตัวเลข ช่องว่าง ขีดกลาง และขีดล่างได้');
      if (G.qn(n)) return void (ui.err = 'มี queue ชื่อนี้แล้ว ชื่อต้องไม่ซ้ำ');
      const q = { id: G.newId('q'), name: n, division: 'Home', acw: copy ? copy.acw : G.ACW[0], acwTimeout: copy ? copy.acwTimeout : 30, score: copy ? copy.score : 'Conversation score', method: 'Standard routing', eval: copy ? copy.eval : G.EVAL[0], alert: copy ? copy.alert : 15, members: copy ? copy.members.slice() : [], wrapups: copy ? copy.wrapups.slice() : [] };
      S.queues.push(q); ui.dlg = null; go('queue:' + q.id); toast('สร้าง queue ' + n + ' แล้ว' + (copy ? ' โดยคัดลอกการตั้งค่าและสมาชิกจาก ' + copy.name : ' ขั้นต่อไปคือเพิ่มสมาชิกที่แท็บ Members'));
    },
    delq(a) { if (S.queues.length < 2) return toast('ต้องมีอย่างน้อย 1 queue'); if (S.convs.some(c => c.q === a)) return toast('queue นี้มีสายค้างอยู่ ปิดงานให้เสร็จก่อนลบ'); const q = G.Q(a); S.queues = S.queues.filter(x => x.id !== a); toast('ลบ queue ' + q.name + ' แล้ว'); },
    saveq(a) {
      const q = G.Q(ui.page.split(':')[1]);
      if (a === 'general') { q.acw = val('qacw'); const t = +val('qacwt'); if (document.getElementById('qacwt')) { if (!(t >= 1 && t <= 3600)) return void (ui.err = 'After Call Work Timeout ต้องอยู่ระหว่าง 1 ถึง 3600 วินาที'); q.acwTimeout = t; } ui.acwPick = null; }
      if (a === 'routing') { q.score = val('qscore'); const e = document.querySelector('input[name=qeval]:checked'); if (e) q.eval = e.value; if (q.eval === G.EVAL[1]) G.flag('setBest'); }
      if (a === 'voice') { const t = +val('qalert'); if (!(t >= 7 && t <= 59)) return void (ui.err = 'Alerting Timeout ต้องอยู่ระหว่าง 7 ถึง 59 วินาที'); q.alert = t; }
      ui.err = ''; toast('Saved: บันทึกการตั้งค่าของ ' + q.name + ' แล้ว');
    },
    addmembers() { const q = G.Q(ui.page.split(':')[1]); const ids = [...document.querySelectorAll('input[name=au]:checked')].map(e => e.value); if (!ids.length) return toast('เลือกอย่างน้อย 1 คน'); q.members.push(...ids); ui.dlg = null; toast('เพิ่มสมาชิก ' + ids.length + ' คนเข้า ' + q.name + ' แล้ว'); },
    rmmember(a) { const q = G.Q(ui.page.split(':')[1]); q.members = q.members.filter(x => x !== a); },
    addqw() { const q = G.Q(ui.page.split(':')[1]), w = val('qwsel'); if (w) q.wrapups.push(w); },
    rmqw(a) { const q = G.Q(ui.page.split(':')[1]); q.wrapups = q.wrapups.filter(x => x !== a); },
    createskill() { const n = val('dname'); if (!n) return void (ui.err = 'ใส่ชื่อ skill ก่อน'); if (G.skn(n)) return void (ui.err = 'มี skill ชื่อนี้แล้ว'); S.skills.push({ id: G.newId('s'), name: n }); ui.dlg = null; toast('สร้าง skill ' + n + ' แล้ว ขั้นต่อไปคือให้ดาวกับผู้ใช้ที่หน้า Users'); },
    delskill(a) { S.skills = S.skills.filter(s => s.id !== a); S.users.forEach(u => delete u.skills[a]); },
    saveskills(a) { const u = G.U(a); S.skills.forEach(s => { if (document.getElementById('as' + s.id).checked) u.skills[s.id] = +document.getElementById('ap' + s.id).value; else delete u.skills[s.id]; }); ui.dlg = null; toast('บันทึก skill ของ ' + u.name + ' แล้ว มีผลทันที'); },
    createwrap() { const n = val('dname'); if (!n) return void (ui.err = 'ใส่ชื่อรหัสก่อน'); if (S.wrapups.some(w => w.name.toLowerCase() === n.toLowerCase())) return void (ui.err = 'มีรหัสชื่อนี้แล้ว'); S.wrapups.push({ id: G.newId('w'), name: n, desc: val('ddesc') }); ui.dlg = null; toast('สร้างรหัส "' + n + '" แล้ว อย่าลืมเพิ่มเข้า queue'); },
    delwrap(a) { S.wrapups = S.wrapups.filter(w => w.id !== a); S.queues.forEach(q => { q.wrapups = q.wrapups.filter(x => x !== a); }); },
    roletoggle(a) { const i = ui.roleEdit.indexOf(a); if (i >= 0) ui.roleEdit.splice(i, 1); else ui.roleEdit.push(a); },
    saveroles(a) { const u = G.U(a); u.roles = G.ROLES.map(r => r[0]).filter(r => ui.roleEdit.includes(r)); toast('Saved: ' + u.name + ' มี role ' + u.roles.join(', ')); },
    createflow() { const n = val('dname'); if (!n) return void (ui.err = 'ใส่ชื่อ flow ก่อน'); if (S.flows.some(f => f.name.toLowerCase() === n.toLowerCase())) return void (ui.err = 'มี flow ประเภทนี้ชื่อเดียวกันแล้ว'); const f = { id: G.newId('f'), name: n, desc: val('ddesc'), ver: 0, pubVer: 0, pub: null, draft: { greet: '', prompt: '', opts: [] } }; S.flows.push(f); ui.dlg = null; ui.dirty = true; go('flow:' + f.id); },
    delflow(a) { S.flows = S.flows.filter(f => f.id !== a); },
    addopt(a) { const f = G.F(ui.page.split(':')[1]), used = f.draft.opts.map(o => o.key), k = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].find(x => !used.includes(x)) || '1'; f.draft.opts.push({ key: k, label: '', type: a, queue: '', skill: '', audio: '' }); ui.dirty = true; ui.issues = null; },
    delopt(a) { const f = G.F(ui.page.split(':')[1]); f.draft.opts.splice(+a, 1); ui.dirty = true; ui.issues = null; },
    fsave() { const f = G.F(ui.page.split(':')[1]); f.ver++; ui.dirty = false; toast('Saved: เก็บเป็นรุ่น ' + f.ver + '.0 แล้ว ลูกค้ายังไม่ได้ยินรุ่นนี้จนกว่าจะ Publish'); },
    fvalidate() { const f = G.F(ui.page.split(':')[1]); ui.issues = G.validate(f); if (!ui.issues.length) G.flag('validOk'); },
    fpublish() { const f = G.F(ui.page.split(':')[1]); ui.issues = G.validate(f); if (ui.issues.length) return toast('Publish ไม่ได้ เพราะ Validate ยังพบข้อผิดพลาด ' + ui.issues.length + ' ข้อ'); G.flag('validOk'); f.ver++; f.pubVer = f.ver; f.pub = JSON.parse(JSON.stringify(f.draft)); ui.dirty = false; toast('Published: รุ่น ' + f.pubVer + '.0 เปิดใช้แล้ว' + (S.routes.some(r => r.flow === f.id) ? '' : ' ขั้นต่อไปคือผูกเบอร์กับ flow ที่ Call Routing')); },
    createroute() { const n = val('dname'), fl = val('dflow'); if (!n) return void (ui.err = 'ใส่ชื่อก่อน'); if (!fl) return void (ui.err = 'เลือก call flow ที่จะใช้'); S.routes = [{ id: G.newId('r'), name: n, flow: fl }]; ui.dlg = null; toast('ผูกเบอร์ ' + G.NUMBER + ' กับ flow แล้ว'); },
    delroute(a) { S.routes = S.routes.filter(r => r.id !== a); },
    call() {
      const cust = G.CUSTS[ui.cust.who];
      if (ui.cust.mode === 'ivr') { ui.ivr = G.dial(ui, cust); return; }
      const q = G.Q(ui.cust.q) || S.queues[0]; ui.cust.q = q.id;
      G.placeCall({ cust, q: q.id, need: ui.cust.need && G.SK(ui.cust.need) ? [ui.cust.need] : [] });
    },
    key(a) { if (ui.ivr && !ui.ivr.done) G.press(ui.ivr, a); },
    ivrclose() { ui.ivr = null; },
    hangup(a) { const c = S.convs.find(x => x.id === a); if (c) { G.custHangup(c); if (c.state === 'acw') ui.tool = 'wrap'; } },
    botq(a) { const u = G.U(a); u.onq = !u.onq; if (u.onq && !S.queues.some(q => q.members.includes(u.id))) toast(u.short + ' เปิด On Queue แล้ว แต่ยังไม่ได้เป็นสมาชิกของ queue ใด จึงยังไม่ได้รับสาย'); },
    freebots() { G.freeBots(); },
    resetmission() { G.resetMission(S.mission); toast('เริ่มภารกิจนี้ใหม่ ขั้นที่ดูจากของที่สร้างไว้แล้วจะยังติ๊กอยู่'); },
    doreset() { G.resetAll(); S = G.S; ui.page = 'workspace'; ui.back = []; ui.dlg = null; ui.sel = null; ui.ivr = null; toast('ล้างข้อมูลแล้ว เริ่มใหม่เหมือนวันแรก'); },
  };

  document.addEventListener('click', e => {
    const stop = e.target.closest('[data-stop]'), t = e.target.closest('[data-act]');
    if (!t) { if (ui.drop && !e.target.closest('.gdrop')) { ui.drop = null; render(); } return; }
    if (t.disabled) return;
    const act = t.dataset.act;
    if (act === 'closedlg' && stop && !t.hasAttribute('data-force')) return; // กดในกล่อง ไม่ปิดกล่อง
    if (t.classList.contains('gmodalwrap') && e.target !== t) return;
    if (A[act]) { A[act](t.dataset.arg); commit(); }
  });
  document.addEventListener('change', e => {
    const t = e.target, c = t.dataset.change;
    if (c === 'mission') { S.mission = t.value; return commit(); }
    if (c === 'cwho') { ui.cust.who = +t.value; return; }
    if (c === 'cmode') { ui.cust.mode = t.value; ui.ivr = null; return render(); }
    if (c === 'cq') { ui.cust.q = t.value; return; }
    if (c === 'cneed') { ui.cust.need = t.value; return; }
    if (c === 'wrap') { const x = cur(); if (x) { x.wrap = t.value; G.save(); } return; }
    if (c === 'roleview') { ui.roleView = t.value; return render(); }
    if (c === 'skillcat') { ui.skillcat = t.value; return render(); }
    if (t.id === 'qacw') { ui.acwPick = t.value; return render(); }
    if (t.dataset.opt) { const [i, k] = t.dataset.opt.split(':'), f = G.F(ui.page.split(':')[1]); f.draft.opts[+i][k] = t.value; ui.dirty = true; ui.issues = null; G.save(); if (t.tagName === 'SELECT') render(); }
  });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'gsearch') { ui.search = t.value; ui.menu = false; render(); return; }
    if (t.dataset.bind === 'notes') { const c = cur(); if (c) { c.notes = t.value; G.save(); } }
    if (t.dataset.flow) { const f = G.F(ui.page.split(':')[1]); f.draft[t.dataset.flow] = t.value; G.save(); if (!ui.dirty || ui.issues) { ui.dirty = true; ui.issues = null; render(); } }
    if (t.dataset.opt && t.tagName === 'INPUT') { const [i, k] = t.dataset.opt.split(':'), f = G.F(ui.page.split(':')[1]); f.draft.opts[+i][k] = t.value; G.save(); if (!ui.dirty || ui.issues) { ui.dirty = true; ui.issues = null; render(); } }
    if (t.id === 'wfind') { const q = t.value.trim().toLowerCase(); document.querySelectorAll('.wlist label').forEach(l => { l.hidden = !l.dataset.wname.includes(q); }); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (ui.dlg || ui.menu || ui.drop || ui.search) { ui.dlg = null; ui.menu = false; ui.drop = null; ui.search = ''; ui.err = ''; render(); } }
    if (e.key === 'Enter' && ui.dlg && e.target.tagName === 'INPUT') { const b = app.querySelector('.gmodal .foot .btn.pri'); if (b && !b.disabled) b.click(); }
  });
  setInterval(() => {
    let ch = G.tick();
    const ring = S.convs.find(c => c.state === 'alerting' && c.agent === S.me);
    if (ring && ring.id !== ui.rang) { ui.rang = ring.id; if (ui.page !== 'workspace') toast('มีสายเข้าจาก queue ' + G.Q(ring.q).name + ' กด Agent Workspace บนแถบบนเพื่อรับสาย'); ch = true; }
    if (ui.toast && G.now() > ui.toast.until) { ui.toast = null; ch = true; }
    if (ch) commit(); else timers();
  }, 500);
  ui.cust.q = S.queues[0].id;
  render();
})();
