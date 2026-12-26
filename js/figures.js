// ภาพประกอบ: แผนภาพที่วาดเอง (flow chart, mind map, infographic) และภาพหน้าจอจริงจากเอกสารทางการ
// ภาพจริงไม่ได้เก็บไว้ในเครื่อง หน้าเว็บดึงจากเซิร์ฟเวอร์ของ Genesys ตอนเปิดดู จึงต้องต่ออินเทอร์เน็ต
(() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const UP = 'https://help.mypurecloud.com/wp-content/uploads/', H = 'https://help.genesys.cloud/';
  const ext = (t, u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
  const term = (k, shown) => (window.GLOSSARY || []).some(t => t.k === k) ? `<button class="term" data-k="${esc(k)}">${esc(shown || k)}</button>` : esc(shown || k);

  /* ---------- ภาพหน้าจอจริง (ตรวจด้วยตาเมื่อ 26 ธันวาคม 2026) ---------- */
  const SHOTS = {
    ws: { f: '2025/07/Agent-Workspace-view.png', t: 'Agent Workspace ในเมนูแบบใหม่', era: 'เมนูแบบใหม่', page: ['Explore the Genesys Cloud interface', H + 'articles/explore-the-genesys-cloud-interface/'],
      pins: [[6.9, 8.7, 'ปุ่ม Menu เปิดเมนูหลักของทั้งระบบ'], [77, 3.7, 'ช่อง Search หาหน้า คน กลุ่ม และสถานที่'], [85.3, 8.2, 'ไอคอน Agent Workspace (ลูกศรแดงในภาพชี้อยู่)'], [91.3, 8.7, 'สวิตช์ On Queue'], [98.8, 3.7, 'รูปโปรไฟล์ กดเพื่อเปลี่ยนสถานะ'], [42.6, 10.5, 'ช่อง Conversations แสดงงานที่ถืออยู่'], [64, 19.5, 'แผงของสายที่กำลังคุย'], [80, 19.7, 'แผง Profile ของลูกค้า']],
      sim: 'ของจริงใช้ไอคอนบนแถบบน ส่วนระบบจำลองเขียนเป็นคำว่า Calls, Chat และ Inbox เพื่อให้มือใหม่อ่านออก ตำแหน่งเรียงเหมือนกัน' },
    profile: { f: '2025/07/New-navigation-access-profile-1024x572.png', t: 'เมนูหลัก รายการสถานะ และการเลือกโทรศัพท์', era: 'เมนูแบบใหม่', page: ['Explore the Genesys Cloud interface', H + 'articles/explore-the-genesys-cloud-interface/'],
      pins: [[15.5, 47.7, 'เมนูหลักเรียงเป็นหมวดทางซ้าย เช่น Analytics, Orchestration และ User Management'], [61, 31, 'รายการสถานะ: Available, Busy, Away, Break, Meal, Meeting, Training'], [81, 58, 'ช่องเลือกโทรศัพท์ ในภาพคือ WebRTC'], [88, 9.6, 'สวิตช์ Off Queue / On Queue'], [98.6, 9.3, 'รูปโปรไฟล์ที่กดเปิดหน้าต่างนี้']] },
    onq: { f: '2025/07/Manage-queue-status.png', t: 'สวิตช์ On Queue บนแถบบน', era: 'เมนูแบบใหม่', page: ['Explore the Genesys Cloud interface', H + 'articles/explore-the-genesys-cloud-interface/'],
      look: ['กรอบแดงคือสวิตช์ที่ใช้เปิดและปิดการรับงานจาก queue', 'เมื่อเปิดอยู่ ข้อความข้างสวิตช์เป็น On Queue', 'แผงด้านขวาในภาพคือ Collaborate ซึ่งเป็นแชตภายในบริษัท'] },
    answer: { f: '2024/12/Interaction-panel.png', t: 'งานเข้า พร้อมปุ่ม Answer และ Decline', era: 'เมนูแบบเก่า', page: ['ประกาศ: Enhanced control for external contacts and organizations by division', H + 'announcements/enhanced-control-for-external-contacts-and-organizations-by-division/'],
      look: ['การ์ดบนสุดในช่อง Conversations คืองานที่กำลังดัง มีชื่อลูกค้าและชื่อ queue', 'ปุ่ม Answer ใช้รับงาน ส่วน Decline ใช้ปฏิเสธ', 'การ์ดด้านล่างคืองานอีเมลที่ถืออยู่แล้ว', 'แถบบนสีเข้มที่มี Activity, Directory, Documents, Performance และ Admin คือเมนูแบบเก่า'],
      sim: 'ภาพนี้ยืนยันว่าปุ่มปฏิเสธงานชื่อ Decline ตรงกับที่ระบบจำลองใช้' },
    wrap: { f: '2025/01/After-1.png', t: 'แผงเลือก wrap-up code หลังจบสาย', era: 'ไม่ขึ้นกับเมนู', narrow: true, page: ['ประกาศ: Improved Wrap-up Panel UI', H + 'announcements/improved-wrap-up-panel-ui/'],
      look: ['หัวแผงบอกชนิดของ After Call Work ในภาพคือ Optional และมีเวลาที่นับอยู่', 'ช่อง Find wrap-up code ใช้พิมพ์ค้นหารหัส', 'รายการด้านล่างคือรหัสที่ queue นี้อนุญาตให้เลือก'] },
    acwq: { f: '2025/05/acw-queue-settings-view.png', t: 'หน้าตั้งค่า queue และตัวเลือก After Call Work', era: 'ไม่ขึ้นกับเมนู', page: ['Wrap-up code administration for Unified Experience from Genesys integration', H + 'articles/wrap-up-code-administration-for-unified-experience-from-genesys-integration/'],
      look: ['แถวแท็บของ queue: General, Routing, Members, Wrap-up Codes, Voice และแท็บของช่องทางอื่น', 'ช่อง After Call Work เปิดอยู่ เห็นตัวเลือกครบ 5 แบบ', 'ช่อง After Call Work Timeout อยู่ทางขวา ใช้กับแบบที่จำกัดเวลา'],
      sim: 'ระบบจำลองมี 5 แท็บแรกของหน้านี้' },
    roles: { f: '2015/03/roles-permissions-overview.png', t: 'แท็บ Roles ของผู้ใช้หนึ่งคน', era: 'ภาพเก่า', page: ['Roles and permissions overview', H + 'articles/about-roles-permissions/'],
      look: ['แต่ละแถวคือหนึ่ง role พร้อมคำอธิบายและ division ที่มีผล', 'สวิตช์ในคอลัมน์ Assigned ใช้ให้หรือถอด role', 'ตัวเลือก View ด้านบนใช้กรองให้เห็นเฉพาะ role ที่ให้แล้ว'] },
    consult: { f: '2023/06/acd-voice-consult.png', t: 'หน้าต่าง Consult ตอนเลือกปลายทาง', era: 'ไม่ขึ้นกับเมนู', narrow: true, page: ['Transfer a voice interaction', H + 'articles/transfer-voice-interaction/'],
      look: ['ช่องค้นหาด้านบนใช้พิมพ์ชื่อปลายทาง', 'ไอคอนใต้ช่องค้นหาใช้กรองตามชนิด: ทั้งหมด ผู้ใช้ queue และ external contact', 'ผลลัพธ์บอกชนิดและสถานะของแต่ละปลายทาง เช่น Available'] },
    callctl: { f: '2023/06/callcontrols25.jpg', t: 'ปุ่มควบคุมระหว่างปรึกษา (consult)', era: 'ไม่ขึ้นกับเมนู', page: ['Transfer a voice interaction', H + 'articles/transfer-voice-interaction/'],
      look: ['แถวบนคือลูกค้า มีป้าย On hold by host เพราะถูกพักสายระหว่างปรึกษา', 'แถวล่างคือคนที่เรากำลังปรึกษา', 'ปุ่ม Transfer ใช้โอนสายให้ปลายทาง ส่วน Disconnect ใช้ยกเลิกการปรึกษา'] },
    acdflow: { f: '2014/07/flow21-1024x221.png', t: 'แผนภาพทางการ: ACD ทำงาน 4 ขั้น', era: 'แผนภาพ', page: ['Genesys Cloud ACD processing', H + 'articles/genesys-cloud-acd-processing/'],
      look: ['Generate a list of agents: ทำรายชื่อ agent', 'Filter the list of agents: คัดคนที่ไม่ผ่านเงื่อนไขออก', 'Evaluate agent score and proficiency: ให้คะแนนคนที่เหลือ', 'Select best agent based on queue settings: เลือกคนตามการตั้งค่าของ queue'] },
    routing: { f: '2014/07/WorkWithArchitect.png', t: 'แผนภาพทางการ: เส้นทางของสายแบบง่าย', era: 'แผนภาพ', narrow: true, page: ['Architect overview', H + 'articles/architect-overview/'],
      look: ['ครึ่งซ้ายคือสิ่งที่ตั้งค่าในส่วน Admin ครึ่งขวาคือสิ่งที่สร้างใน Architect', 'เบอร์โทร (DID) ผูกกับ call route ซึ่งใช้ schedule group ตัดสินว่าเปิดหรือปิดทำการ', 'เวลาเปิดไป inbound call flow ชุดหนึ่ง เวลาปิดไปอีกชุดหนึ่ง', 'flow ส่งสายเข้า queue แล้วระบบเลือก agent ตาม skill และวิธี routing'] },
    arch: { f: '2023/05/example-inbound-call-flow-for-ASR.png', t: 'หน้าแก้ Inbound Call Flow ใน Architect', era: 'ไม่ขึ้นกับเมนู', page: ['Create a bot flow and use third-party ASR grammar quick start guide', H + 'articles/create-a-bot-flow-and-use-third-party-asr-grammar-quick-start-guide/'],
      look: ['แถบบนมีปุ่ม Save, Version, Validate และ Publish', 'ด้านซ้ายคือโครงของ flow: Starting Task, Settings, Resources, Reusable Menus และ Reusable Tasks', 'ตรงกลางคือผังของ action ที่ต่อกันจากบนลงล่าง', 'ด้านขวาคือค่าของ action ที่เลือกอยู่'],
      sim: 'ระบบจำลองย่อหน้านี้ให้เหลือคำทักทาย เมนูเดียว และตัวเลือกกดเลข' },
    archnew: { f: '2026/03/architect_newUI_light_mode.png', t: 'Architect หน้าตาใหม่ (ตัวอย่างเป็น bot flow)', era: 'หน้าตาใหม่', page: ['Switch between light and dark modes in Architect', H + 'articles/switch-between-light-and-dark-modes-in-architect/'],
      look: ['โครงยังเหมือนเดิม: ซ้ายคือโครงของ flow กลางคือผัง ขวาคือค่าของสิ่งที่เลือก', 'กล่องในผังแตกกิ่งตามเงื่อนไข แล้วกลับมารวมกันด้านล่าง'] },
    menuopt: { f: '2015/03/Transfer-to-Grooming-Salon.png', t: 'ค่าของตัวเลือกเมนูหนึ่งข้อ', era: 'ภาพเก่า', narrow: true, page: ['Lesson 2: Create the initial flow and add a starting menu', H + 'articles/lesson-2-create-initial-flow-add-starting-menu/'],
      look: ['ช่อง DTMF คือเลขที่ลูกค้าต้องกด ในภาพคือ 3', 'Speech Recognition คือคำที่ลูกค้าพูดแทนการกดได้', 'Pre-Transfer Audio คือเสียงที่เล่นก่อนโอน', 'Failed Transfer Audio คือเสียงที่เล่นเมื่อโอนไม่สำเร็จ'] },
    qact: { f: '2018/12/queues_activity_detail_view-1024x522.png', t: 'Queues Activity Detail ของ queue เดียว', era: 'ภาพเก่า', page: ['Queues Activity Detail view', H + 'articles/queues-activity-detail-view/'],
      look: ['ซ้ายบน: จำนวนงานที่ Waiting, Interacting และ Alerting แยกตามช่องทาง', 'ถัดลงมา: Service Level, Abandon % และ ASA', 'ขวาบน: จำนวน agent ที่ On Queue และ Off Queue และที่กำลัง Interacting, Communicating, Idle และ Not Responding', 'ตารางขวา: agent แต่ละคน พร้อมสถานะ เวลาที่อยู่ในสถานะนั้น และ skill'],
      sim: 'ภาพนี้ถ่ายตั้งแต่ปี 2018 สีและการจัดวางในระบบปัจจุบันอาจต่างไป แต่ชื่อของตัวเลขยังใช้ชุดเดิม' },
    inter: { f: '2024/07/Interactions-detail-view.png', t: 'รายละเอียดของ interaction หนึ่งรายการ', era: 'เมนูแบบเก่า', page: ['ประกาศ: Navigate to the interaction details view from the customer journey tab', H + 'announcements/navigate-to-the-interaction-details-view-from-the-customer-journey-tab/'],
      look: ['ด้านบนซ้ายบอกผู้ร่วมสนทนา ฝั่ง internal คือ agent และฝั่ง external คือลูกค้า', 'แถวแท็บ: Details, Timeline, Quality Summary, Transcript, Audit Trail และ Customer Journey', 'ส่วน Details บอกชนิด เวลาเริ่มและจบ ระยะเวลา ทิศทาง และ queue'] },
    script: { f: '2022/06/ScriptEditorOverviewUI.png', t: 'Script editor ที่ใช้สร้างบทพูดของ agent', era: 'ไม่ขึ้นกับเมนู', page: ['Script editor overview', H + 'articles/script-editor/'],
      look: ['หมายเลข 1 คือแถบเครื่องมือ', 'หมายเลข 3 คือพื้นที่วางหน้าจอที่ agent จะเห็น', 'หมายเลข 4 คือรายการ component เช่น Text, Button, Input และ Dropdown', 'หมายเลข 5 คือค่าของ component ที่เลือก'] },
  };

  /* ---------- วิดีโอทางการ (ชื่อเรื่องจากรายการวิดีโอของ Resource Center ยังไม่ได้เปิดดูเนื้อหา) ---------- */
  const VIDEOS = {
    ws: ['Navigate the Agent Workspace', 'interaction-roster-overview', 'พาดูหน้า Agent Workspace'],
    agentui: ['Agent UI and workflow improvements', 'agent-ui-and-workflow-improvements', 'การปรับปรุงหน้าจอของ agent'],
    xfer: ['Workspace transfer', 'workspace-transfer', 'การโอนงานจากหน้า workspace'],
    queues: ['Activate and deactivate queues', 'activate-and-deactivate-queues', 'agent เลือก queue ที่จะรับงาน'],
    people: ['New people view for administrator: UI tour', 'new-people-view-for-administrator-ui-tour', 'หน้าจัดการผู้ใช้แบบใหม่'],
    phone: ['Genesys Cloud free trial tutorial: Set up your phone number', 'genesys-cloud-free-trial-tutorial-set-up-your-phone-number', 'ตั้งค่าเบอร์โทรใน org ทดลอง'],
    email: ['Genesys Cloud free trial tutorial: Work with an email interaction', 'genesys-cloud-free-trial-tutorial-work-with-an-email-interaction', 'รับงานอีเมลใน org ทดลอง'],
    web: ['Genesys Cloud free trial tutorial: Work with a web interaction', 'genesys-cloud-free-trial-tutorial-work-with-a-web-interaction', 'รับงานจากเว็บใน org ทดลอง'],
    callflow: ['Genesys Cloud free trial tutorial: Customize a call flow', 'gcnow-customize-a-call-flow', 'ปรับ call flow ใน org ทดลอง'],
    createflow: ['Create the call flow', 'create-the-call-flow', 'สร้าง call flow'],
    mainmenu: ['Create a main menu', 'create-a-main-menu', 'สร้างเมนูหลักของ IVR'],
    prompt: ['Record the main menu prompt', 'record-the-main-menu-prompt', 'อัดเสียง prompt ของเมนู'],
    upload: ['Upload a pre-recorded prompt', 'upload-a-pre-recorded-prompt', 'อัปโหลดไฟล์เสียงที่อัดไว้'],
    replay: ['Introduction to replay mode', 'introduction-to-replay-mode', 'ไล่ดูว่าสายเดินผ่าน flow อย่างไร'],
    dash: ['Create and edit an Analytics dashboard', 'add-and-edit-performance-dashboards', 'สร้างและแก้ dashboard'],
    wstabs: ['Workspace tabs in Analytics', 'analytics-workspace-tabs-update', 'แท็บใน Analytics Workspace'],
    listen: ['Listen to an interaction overview', 'listen-to-an-interaction-overview', 'ฟังเสียงที่บันทึกของ interaction'],
    cgr: ['Overview of Conditional group routing', 'conditional-group-routing-overview', 'ภาพรวม Conditional group routing'],
    da: ['Prepare the integration and data actions', 'prepare-the-integration-and-data-actions', 'เตรียม integration และ data action'],
    bot: ['Create a bot for an inbound flow', 'create-a-bot-for-an-inbound-flow', 'สร้าง bot ให้ inbound flow'],
    kb: ['Set up knowledge articles', 'set-up-knowledge-articles', 'ตั้งค่าบทความใน knowledge base'],
    guides: ['Introduction to AI Guides', 'introduction-to-ai-guides', 'แนะนำ AI Guides'],
  };

  /* ---------- ตัวช่วยวาด SVG ---------- */
  const C = { ink: '#0e1a20', mut: '#55666e', line: '#8fa9a7', white: '#fff', mint: '#dff4ec', mintS: '#2a9d8f', sky: '#e1ebfb', skyS: '#4a78c8', warm: '#fdefd3', warmS: '#c98a1e', red: '#fde7e2', redS: '#c0563f', grey: '#f3f7f7' };
  const LH = 19;
  const DEFS = '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#55666e"/></marker></defs>';
  const tx = (x, y, lines, o = {}) => { const lh = o.lh || LH; return `<text x="${x}" y="${y - (lines.length - 1) * lh / 2}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 14}" font-weight="${o.w || 400}" fill="${o.f || C.ink}" dominant-baseline="central">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}"${i === 0 && o.b ? ' font-weight="600"' : ''}>${esc(l)}</tspan>`).join('')}</text>`; };
  const KIND = { step: [C.white, C.line, C.ink], sys: [C.mint, C.mintS, C.ink], agent: [C.sky, C.skyS, C.ink], start: [C.ink, C.ink, '#fff'], end: [C.ink, C.ink, '#fff'], bad: [C.red, C.redS, C.ink], note: [C.grey, C.line, C.mut], q: [C.warm, C.warmS, C.ink] };
  const rect = (x, y, w, h, lines, k = 'step', o = {}) => { const c = KIND[k], r = k === 'start' || k === 'end' ? h / 2 : 9; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.3"${k === 'note' ? ' stroke-dasharray="4 3"' : ''}/>${tx(x + w / 2, y + h / 2, lines, Object.assign({ f: c[2] }, o))}`; };
  const hexa = (x, y, w, h, lines) => `<polygon points="${x + 18},${y} ${x + w - 18},${y} ${x + w},${y + h / 2} ${x + w - 18},${y + h} ${x + 18},${y + h} ${x},${y + h / 2}" fill="${C.warm}" stroke="${C.warmS}" stroke-width="1.3"/>${tx(x + w / 2, y + h / 2, lines, { b: 1 })}`;
  const arr = (d, o = {}) => `<path d="${d}" fill="none" stroke="#55666e" stroke-width="1.4"${o.dash ? ' stroke-dasharray="4 3"' : ''}${o.noHead ? '' : ' marker-end="url(#ah)"'}${o.both ? ' marker-start="url(#ah)"' : ''}/>`;
  const lab = (x, y, t, o = {}) => tx(x, y, [t], Object.assign({ s: 12, f: C.mut, w: 600 }, o));
  // แต่ละผังต้องมี id หัวลูกศรของตัวเอง ถ้าใช้ร่วมกันแล้วผังแรกถูกย่อ หัวลูกศรของผังอื่นจะหาย
  let sid = 0;
  const svg = (w, h, body, label) => { const id = 'ah' + (++sid); return `<svg class="fsvg" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${esc(label)}">${(DEFS + body).replace('id="ah"', `id="${id}"`).replace(/url\(#ah\)/g, `url(#${id})`)}</svg>`; };

  // ผังแนวตั้ง: แกนหลักอยู่ซ้าย กิ่งที่แยกออกอยู่ขวา
  function vflow(nodes, label) {
    const CX = 190, MW = 300, SX = 415, SW = 205; let y = 12, out = '';
    nodes.forEach(n => { n.h = (n.k === 'q' ? 30 : 22) + n.l.length * LH; n.y = y; y += n.h + (n.gap || 40); });
    const Ht = y - 40 + 12;
    nodes.forEach((n, i) => {
      const cy = n.y + n.h / 2;
      out += n.k === 'q' ? hexa(CX - MW / 2, n.y, MW, n.h, n.l) : rect(CX - MW / 2, n.y, MW, n.h, n.l, n.k || 'step', { b: n.l.length > 1 });
      if (i < nodes.length - 1) { const ny = nodes[i + 1].y; out += arr(`M${CX} ${n.y + n.h}V${ny - 2}`); if (n.d) out += lab(CX + 9, (n.y + n.h + ny) / 2, n.d, { a: 'start' }); }
      if (n.s) {
        const sh = 18 + n.s.l.length * 17;
        out += rect(SX, cy - sh / 2, SW, sh, n.s.l, n.s.k || 'note', { s: 12.5, lh: 17 });
        out += arr(`M${CX + MW / 2} ${cy}H${SX - 2}`, n.s.a ? {} : { dash: 1, noHead: 1 });
        if (n.s.a) out += lab((CX + MW / 2 + SX) / 2, cy - 10, n.s.a);
      }
    });
    return svg(632, Ht, out, label);
  }
  const legend = items => `<div class="fleg">${items.map(i => `<span><i style="background:${i[0]};border-color:${i[1]}"></i>${esc(i[2])}</span>`).join('')}</div>`;

  /* ---------- แผนภาพ ---------- */
  const FIGS = {
    overview: { t: 'Genesys Cloud ทั้งระบบในภาพเดียว', cap: 'อ่านจากซ้ายไปขวาตามเส้นทางของลูกค้า แถบล่างคือสิ่งที่ผู้ดูแลตั้งค่าไว้ให้ทุกขั้นทำงานได้', wide: true, body: () => {
      const st = [
        ['1', 'ลูกค้าติดต่อเข้ามา', ['โทรศัพท์', 'แชตและข้อความ', 'อีเมล'], 'Channel', 'วันที่ 1–2', 'c1'],
        ['2', 'ทางเข้าและระบบตอบรับ', ['เบอร์โทรผูกกับ flow', 'IVR ทักทายและให้กดเลือก', 'bot ตอบเรื่องง่ายให้จบ'], 'IVR', 'วันที่ 5, 21–33, 44–51', 'c2'],
        ['3', 'แถวรอและการจ่ายงาน', ['queue แยกตามทีม', 'ACD เลือก agent', 'ดู skill และเวลาที่ว่าง'], 'ACD', 'วันที่ 6–9', 'c3'],
        ['4', 'agent รับเรื่อง', ['รับ คุย พักสาย โอน', 'ใช้ script และบันทึก', 'ปิดงานด้วย wrap-up code'], 'Agent Workspace', 'วันที่ 13–20', 'c4'],
        ['5', 'วัดผลและปรับปรุง', ['ดูสายที่รอและคนที่ว่าง', 'เปิดดูทีละ interaction', 'Service Level และ AHT'], 'Service Level', 'วันที่ 11 และ 19', 'c5'],
      ];
      const base = [['คนและสิทธิ์', ['Role', 'Permission', 'Division']], ['การจ่ายงาน', ['Queue', 'Skill', 'Evaluation method', 'Wrap-up code']], ['โทรศัพท์', ['WebRTC phone', 'DID', 'Call route']], ['Architect', ['Flow', 'Prompt', 'Schedule', 'Data Table', 'Data Action']]];
      return `<div class="ov"><div class="ov-row">${st.map((s, i) => `<div class="ov-card ${s[5]}"><span class="num">${s[0]}</span><h5>${s[1]}</h5><ul>${s[2].map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="ov-meta">คำหลัก ${term(s[3])}<br>${s[4]}</div></div>${i < 4 ? '<div class="ov-arrow" aria-hidden="true">→</div>' : ''}`).join('')}</div>
        <div class="ov-up" aria-hidden="true"><span>↑</span><span>↑</span><span>↑</span><span>↑</span><span>↑</span></div>
        <div class="ov-base"><h5>สิ่งที่ผู้ดูแลตั้งค่าไว้ข้างหลัง</h5><div class="ov-groups">${base.map(g => `<div><b>${g[0]}</b>${g[1].map(k => term(k)).join(' ')}</div>`).join('')}</div></div>
        <div class="ov-who"><div><b>${term('Agent')}</b> ทำงานในขั้นที่ 4</div><div><b>${term('Supervisor')}</b> ดูขั้นที่ 5 แล้วปรับทีม</div><div><b>${term('Admin')}</b> ตั้งค่าขั้นที่ 2, 3 และแถบล่าง</div></div></div>`;
    } },
    roadmap: { t: 'คอร์ส 60 วันในภาพเดียว', cap: 'ความกว้างของแต่ละช่องเทียบกับจำนวนวัน กดที่ phase เพื่อไปวันแรกของ phase นั้น', wide: true, body: () => {
      const P = window.PHASES || [], col = ['#bfe8dc', '#cfe0fa', '#fde6bd', '#e4defa', '#f9d3cc', '#c9e9f2'];
      return `<div class="rm"><div class="rm-bar">${P.map((p, i) => `<a href="#/day/${p.from}" style="flex:${p.to - p.from + 1};background:${col[i]}" title="Phase ${p.n}"><b>${p.n}</b></a>`).join('')}</div>
        <div class="rm-grid">${P.map((p, i) => `<a class="rm-card" href="#/day/${p.from}"><span class="dot" style="background:${col[i]}"></span><small>Phase ${p.n} · วันที่ ${p.from}–${p.to} · ${p.hours} ชั่วโมง</small><h5>${esc(p.th)}</h5><em>${esc(p.name)}</em><p>${esc(p.goal)}</p></a>`).join('')}</div></div>`;
    } },
    mindmap: { t: 'แผนที่ความคิด: คำศัพท์จัดเป็นกลุ่ม', cap: 'กดคำใดก็ได้เพื่อดูความหมาย แต่ละกลุ่มตอบหนึ่งคำถามเกี่ยวกับระบบ', wide: true, body: () => {
      const B = [
        ['g1', 'คนและสิทธิ์', 'ใครทำอะไรได้', ['Org', 'Agent', 'Supervisor', 'Admin', 'Role', 'Permission', 'Division']],
        ['g2', 'ช่องทาง', 'ลูกค้าเข้ามาทางไหน', ['Channel', 'Voice', 'Digital', 'Inbound', 'Outbound', 'Callback']],
        ['g3', 'การจ่ายงาน', 'ใครได้งานนี้', ['Queue', 'ACD', 'Skill', 'Proficiency', 'Evaluation method', 'Utilization', 'Priority']],
        ['g4', 'หน้าจอของ agent', 'รับเรื่องอย่างไร', ['Agent Workspace', 'On Queue', 'Presence', 'Not Responding', 'Hold', 'Blind transfer', 'Consult transfer', 'ACW', 'Wrap-up code']],
        ['g5', 'ตัวชี้วัด', 'ทำได้ดีแค่ไหน', ['Offered', 'Abandon', 'Answer %', 'AHT', 'ASA', 'Service Level']],
        ['g6', 'ข้อมูล บอต และ AI', 'ให้ระบบฉลาดขึ้น', ['Data Table', 'Data Action', 'API', 'Bot flow', 'Intent', 'Slot', 'Knowledge base', 'Agent Copilot']],
        ['g7', 'Architect และ IVR', 'ระบบตอบรับทำอะไร', ['Architect', 'Flow', 'Menu', 'Prompt', 'DTMF', 'Schedule', 'Transfer to ACD', 'Publish']],
        ['g8', 'โทรศัพท์', 'สายเดินทางอย่างไร', ['WebRTC phone', 'DID', 'ANI', 'DNIS', 'Call route', 'SIP', 'BYOC Cloud']],
      ];
      const card = b => `<div class="mm-b ${b[0]}"><h5>${b[1]}</h5><small>${b[2]}</small><div>${b[3].map(k => term(k)).join('')}</div></div>`;
      // ลำดับช่องในตาราง 3x3: บนซ้าย บนกลาง บนขวา / ซ้าย กลาง ขวา / ล่างซ้าย ล่างกลาง ล่างขวา
      const order = [B[0], B[1], B[2], B[7], null, B[3], B[6], B[5], B[4]];
      return `<div class="mm"><svg class="mm-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${[[17, 17], [50, 14], [83, 17], [17, 50], [83, 50], [17, 83], [50, 86], [83, 83]].map(p => `<line x1="50" y1="50" x2="${p[0]}" y2="${p[1]}"/>`).join('')}</svg>
        ${order.map(b => b ? card(b) : '<div class="mm-c"><b>Genesys Cloud</b><span>ศูนย์บริการลูกค้าบนคลาวด์</span></div>').join('')}</div>`;
    } },
    callflow: { t: 'Flow chart: เส้นทางของสายโทรเข้าหนึ่งสาย', cap: 'กล่องสีเหลืองคือจุดตัดสินใจ กิ่งทางขวาคือสิ่งที่เกิดเมื่อคำตอบไม่เป็นไปตามทางหลัก', body: () => vflow([
      { k: 'start', l: ['ลูกค้ากดเบอร์ของบริษัท'] },
      { k: 'q', l: ['เบอร์นี้ผูกกับ flow แล้วหรือยัง', '(call route)'], d: 'ผูกแล้ว', s: { a: 'ยัง', k: 'bad', l: ['สายไปต่อไม่ได้', 'ต้องสร้าง call route ก่อน'] } },
      { k: 'q', l: ['ตอนนี้อยู่ในเวลาทำการไหม', '(schedule ของ call route)'], d: 'อยู่', s: { a: 'ไม่อยู่', l: ['ไป flow นอกเวลาทำการ', 'เช่น แจ้งเวลาเปิด แล้วจบสาย'] } },
      { k: 'sys', l: ['IVR ทักทาย แล้วอ่านเมนู', 'flow ที่สร้างใน Architect'] },
      { k: 'q', l: ['ลูกค้ากดเลขที่มีในเมนูไหม'], d: 'มี', s: { a: 'ไม่มี', l: ['แจ้งว่าไม่ถูกต้อง', 'แล้วอ่านเมนูซ้ำ'] } },
      { k: 'sys', l: ['Transfer to ACD', 'ส่งสายเข้า queue ของทีม'] },
      { k: 'q', l: ['มี agent ที่รับได้ไหม', '(On Queue, ว่าง, ผ่านเงื่อนไข skill)'], d: 'มี', s: { a: 'ยังไม่มี', l: ['รอใน queue ฟังเสียงรอสาย', 'วางก่อนถึงคน นับเป็น abandon'] } },
      { k: 'agent', l: ['สายดังที่หน้าจอของ agent', 'ช่วงนี้เรียกว่า alerting'] },
      { k: 'q', l: ['agent กดรับทันเวลาไหม'], d: 'ทัน', s: { a: 'ไม่ทัน', k: 'bad', l: ['agent เป็น Not Responding', 'สายกลับไปรอใน queue'] } },
      { k: 'agent', l: ['คุยกับลูกค้า', 'พักสาย หรือโอนต่อได้'] },
      { k: 'agent', l: ['วางสาย แล้วทำงานหลังสาย (ACW)', 'จดบันทึก และเลือก wrap-up code'] },
      { k: 'end', l: ['ข้อมูลของสายไปอยู่ในรายงาน'] },
    ], 'ผังเส้นทางของสายโทรเข้า') + legend([[C.warm, C.warmS, 'จุดตัดสินใจ'], [C.mint, C.mintS, 'ระบบทำเอง'], [C.sky, C.skyS, 'agent ทำ'], [C.red, C.redS, 'ปัญหาที่ต้องแก้']]),
      src: [['Architect overview', H + 'articles/architect-overview/'], ['ACD processing', H + '3195']] },
    acd: { t: 'Flow chart: ACD เลือก agent อย่างไร', cap: 'ACD คัดคนออกทีละเงื่อนไขก่อน แล้วจึงเลือกหนึ่งคนจากกลุ่มที่เหลือ ตามวิธีที่ตั้งไว้ใน queue', body: () => vflow([
      { k: 'start', l: ['มีงานรออยู่ใน queue'] },
      { k: 'sys', l: ['ทำรายชื่อสมาชิกของ queue นี้'] },
      { k: 'q', l: ['คนนี้ On Queue อยู่ไหม'], d: 'อยู่', s: { a: 'ไม่', l: ['ตัดออก', 'Off Queue ไม่ได้รับงาน'] } },
      { k: 'q', l: ['รับงานเพิ่มได้ไหม', '(utilization: สายรับได้ครั้งละ 1)'], d: 'ได้', s: { a: 'ไม่', l: ['ตัดออก', 'กำลังติดงานอื่นอยู่'] } },
      { k: 'q', l: ['ผ่านเงื่อนไขภาษาและ skill ไหม', '(ตาม Evaluation Method ของ queue)'], d: 'ผ่าน', s: { a: 'ไม่', l: ['ตัดออก', 'ยกเว้นวิธี Disregard skills', 'ซึ่งไม่ดู skill เลย'] } },
      { k: 'q', l: ['เหลือคนที่รับได้อย่างน้อย 1 คนไหม'], d: 'เหลือ', s: { a: 'ไม่เหลือ', l: ['งานรอใน queue ต่อ', 'แล้วตรวจใหม่เมื่อมีคนว่าง'] } },
      { k: 'sys', l: ['ให้คะแนนคนที่เหลือ', 'แล้วเลือก 1 คนตามตารางด้านล่าง'] },
      { k: 'end', l: ['งานไปดังที่หน้าจอของคนนั้น'] },
    ], 'ผังการเลือก agent ของ ACD') + `<table class="t fig-t"><thead><tr><th>Evaluation Method</th><th>ใครผ่านเงื่อนไข skill</th><th>เลือกใครจากคนที่เหลือ</th></tr></thead><tbody><tr><td>All skills matching</td><td>คนที่มีครบทุก skill ที่งานต้องการ</td><td>คนที่ว่างนานที่สุด</td></tr><tr><td>Best available skills</td><td>คนที่มี skill ที่งานต้องการ</td><td>คนที่คะแนนเฉลี่ยสูงสุด ถ้าเท่ากันดูคนที่ว่างนานที่สุด</td></tr><tr><td>Disregard skills, next agent</td><td>ทุกคน</td><td>คนที่ว่างนานที่สุด</td></tr></tbody></table>`,
      src: [['ACD processing', H + '3195'], ['Routing and evaluation methods', H + '42040'], ['Agent utilization', H + '4728']] },
    states: { t: 'แผนภาพสถานะของ agent', cap: 'แถบบนคือช่วงที่ยังไม่รับงานจาก queue แถบล่างคือวงจรของการรับงานหนึ่งสาย', body: () => {
      let o = `<rect x="8" y="10" width="624" height="112" rx="14" fill="${C.grey}"/>` + lab(24, 28, 'Off Queue: ยังไม่รับงานจาก queue', { a: 'start' });
      o += `<rect x="8" y="150" width="624" height="262" rx="14" fill="#e9f6f1"/>` + lab(616, 168, 'On Queue: ระบบส่งงานให้ได้', { a: 'end' });
      o += rect(36, 46, 190, 56, ['Available', 'ออนไลน์ แต่ยังไม่รับงาน'], 'step', { b: 1 });
      o += rect(392, 46, 220, 56, ['Busy, Away, Break, Meal,', 'Meeting, Training, Out of Office'], 'step', { s: 12.5, lh: 17 });
      o += arr('M228 74H390', { both: 1 }) + lab(309, 62, 'เลือกจากรูปโปรไฟล์');
      o += arr('M100 104V194', { both: 1 }) + lab(110, 138, 'เปิดหรือปิดสวิตช์ On Queue', { a: 'start' });
      const bx = [28, 182, 336, 490];
      o += rect(bx[0], 196, 126, 54, ['Idle', 'ว่าง รอรับงาน'], 'sys', { b: 1 });
      o += rect(bx[1], 196, 126, 54, ['สายดัง', '(alerting)'], 'agent', { b: 1 });
      o += rect(bx[2], 196, 126, 54, ['Interacting', 'กำลังคุย'], 'agent', { b: 1 });
      o += rect(bx[3], 196, 126, 54, ['After Call Work', 'เลือก wrap-up'], 'agent', { b: 1, s: 13 });
      o += arr('M156 223H180') + arr('M310 223H334') + arr('M464 223H488');
      o += lab(168, 186, 'ACD ส่งงาน') + lab(322, 186, 'กด Answer') + lab(476, 186, 'วางสาย');
      o += rect(182, 300, 126, 54, ['Not Responding', 'ไม่มีงานใหม่เข้า'], 'bad', { b: 1, s: 13 });
      o += arr('M245 252V298') + lab(254, 276, 'ไม่รับทันเวลา หรือกด Decline', { a: 'start' });
      o += arr('M180 327H128V252') + lab(245, 368, 'กลับมารับงานได้เมื่อกด On Queue อีกครั้ง');
      o += arr('M553 252V394H60V252') + lab(480, 384, 'กด Done แล้วกลับมาว่าง');
      return svg(640, 420, o, 'แผนภาพสถานะของ agent');
    }, src: [['Agent presence, status, and activity indicators', H + '64488'], ['On Queue and Off Queue', H + '696']] },
    build: { t: 'Flow chart: ตั้งค่าระบบ ต้องทำอะไรก่อนหลัง', cap: 'แต่ละขั้นต้องใช้ของจากขั้นก่อนหน้า ข้อความทางขวาบอกเหตุผล ลำดับนี้คือลำดับเดียวกับภารกิจในระบบจำลอง', body: () => vflow([
      { k: 'start', l: ['เริ่มจาก org ที่ยังว่าง'] },
      { l: ['1. เพิ่มผู้ใช้ และให้ role'], s: { l: ['ไม่มี role ที่ถูกต้อง', 'จะมองไม่เห็นเมนู'] } },
      { l: ['2. สร้าง ACD skill', 'แล้วให้ดาวกับแต่ละคน'], s: { l: ['queue ใช้ skill', 'ตอนเลือก agent'] } },
      { l: ['3. สร้าง wrap-up code'], s: { l: ['ต้องมีรหัสก่อน', 'จึงเพิ่มเข้า queue ได้'] } },
      { l: ['4. สร้าง queue', 'ใส่สมาชิก วิธีเลือก agent และรหัส'], s: { l: ['flow ต้องมี queue', 'ไว้เป็นปลายทาง'] } },
      { l: ['5. สร้าง flow ใน Architect', 'เมนู และ Transfer to ACD'] },
      { l: ['6. Validate แล้ว Publish'], s: { l: ['กด Save อย่างเดียว', 'ลูกค้ายังไม่ได้ยิน flow นี้'] } },
      { l: ['7. สร้าง call route', 'ผูกเบอร์โทรกับ flow'], s: { l: ['ไม่มี call route', 'สายไม่รู้ว่าต้องไป flow ใด'] } },
      { k: 'end', l: ['8. โทรทดสอบให้ครบทุกตัวเลือก'] },
    ], 'ผังลำดับการตั้งค่าระบบ') },
    ivrtree: { t: 'ผัง IVR ของ Smile Shop', cap: 'นี่คือ flow ที่จะสร้างในภารกิจ IVR ของระบบจำลอง และในวันที่ 24 ของคอร์ส', body: () => {
      let o = rect(210, 10, 220, 36, ['ลูกค้าโทรเข้า +66 2 000 0100'], 'start', { s: 13 });
      o += arr('M320 46V68') + rect(190, 70, 260, 40, ['Call route: เบอร์นี้ใช้ flow ใด'], 'step');
      o += arr('M320 110V132') + rect(160, 134, 320, 54, ['Initial Greeting', '"Thank you for calling Smile Shop."'], 'sys', { b: 1, s: 13 });
      o += arr('M320 188V210') + rect(160, 212, 320, 54, ['Main Menu', '"Press 1 for Sales, 2 for Support, 3 for Billing."'], 'sys', { b: 1, s: 12.5 });
      o += arr('M480 228H560V252H482') + tx(566, 240, ['กดเลขอื่น', 'อ่านเมนูซ้ำ'], { a: 'start', s: 12, f: C.mut, lh: 16 });
      const xs = [24, 234, 444], n = ['Sales', 'Support', 'Billing'];
      o += arr('M320 266V284H109V306') + arr('M320 266V306') + arr('M320 284H529V306');
      xs.forEach((x, i) => { o += rect(x, 308, 170, 46, ['กด ' + (i + 1), 'Transfer to ACD'], 'q', { b: 1, s: 13 }) + arr(`M${x + 85} 354V376`) + rect(x + 10, 378, 150, 34, ['queue ' + n[i]], 'agent', { s: 13.5 }); });
      return svg(650, 424, o, 'ผัง IVR ของ Smile Shop');
    } },
    transfer: { t: 'โอนสาย 2 แบบ ต่างกันตรงไหน', cap: 'อ่านจากบนลงล่าง ตัวเอียงคือสิ่งที่ลูกค้าได้ยินในขั้นนั้น', wide: true, body: () => {
      const col = (h, sub, steps, use, cls) => `<div class="tf ${cls}"><h5>${h}</h5><small>${sub}</small><ol>${steps.map(s => `<li><b>${s[0]}</b><em>ลูกค้า: ${s[1]}</em></li>`).join('')}</ol><p><b>ใช้เมื่อ</b> ${use}</p></div>`;
      return `<div class="tf-grid">${col('Blind transfer', 'โอนทันที ไม่คุยกับปลายทางก่อน', [['กด Transfer แล้วเลือกปลายทาง', 'ยังคุยกับเราอยู่'], ['สายไปที่ปลายทางทันที เราหลุดจากสาย', 'ได้ยินเสียงรอสาย หรือปลายทางรับเลย'], ['ปลายทางรับสาย', 'ต้องเล่าเรื่องใหม่ตั้งแต่ต้น'], ['เราเลือก wrap-up code ปิดงานของเรา', 'คุยกับคนใหม่อยู่']], 'ลูกค้าเข้ามาผิดทีม และเรื่องยังไม่ได้เริ่มคุย', 'b')}
        ${col('Consult transfer', 'คุยกับปลายทางก่อน แล้วจึงโอน', [['กด Consult แล้วเลือกปลายทาง', 'ถูกพักสาย ได้ยินเสียงรอสาย'], ['เล่าเรื่องให้ปลายทางฟัง', 'ยังรออยู่'], ['กด Transfer เพื่อโอน หรือ Disconnect เพื่อกลับไปคุยเอง', 'ได้คุยกับคนที่รู้เรื่องแล้ว'], ['เราเลือก wrap-up code ปิดงานของเรา', 'ไม่ต้องเล่าเรื่องซ้ำ']], 'เรื่องซับซ้อน หรืออยากแน่ใจว่าปลายทางรับเรื่องได้', 'c')}</div>`;
    }, src: [['Transfer a voice interaction', H + '7195']] },
    roles: { t: 'Permission, role และ division ต่อกันอย่างไร', cap: 'ผู้ใช้ไม่ได้รับ permission ตรง ๆ แต่ได้ผ่าน role และ role นั้นมีผลเฉพาะใน division ที่ระบุ', wide: true, body: () => `<div class="rl"><div class="rl-box"><small>Permission</small><b>สิทธิ์ทำงานหนึ่งอย่าง</b><code>Routing &gt; Queue &gt; Join</code><code>Routing &gt; Queue &gt; View</code><code>Conversation &gt; Call &gt; Add</code></div><div class="rl-arrow">รวมกันเป็น →</div><div class="rl-box"><small>Role</small><b>ชุดของ permission</b><span class="pillx">Employee</span><span class="pillx">User</span><span class="pillx">Supervisor</span><span class="pillx">Admin</span></div><div class="rl-arrow">มอบให้ →</div><div class="rl-box"><small>User</small><b>ผู้ใช้หนึ่งคน</b><span>Mali ได้ role User<br>จึงเข้าร่วม queue และรับสายได้</span></div><div class="rl-arrow">มีผลใน →</div><div class="rl-box"><small>Division</small><b>ขอบเขตของข้อมูล</b><span>role User ใน division Home<br>ใช้ได้กับ queue ที่อยู่ใน Home</span></div></div><p class="fnote">ตัวอย่าง permission 2 ข้อหลังยกมาเพื่อให้เห็นรูปแบบ 3 ส่วน ชื่อจริงให้ดูในหน้า Roles and Permissions ของ org</p>`,
      src: [['Roles and permissions overview', H + '24360']] },
    metrics: { t: 'ตัวชี้วัดหลักมาจากตัวเลขชุดเดียวกัน', cap: 'ตัวอย่างนี้ใช้ตัวเลขชุดเดียวกับเครื่องคิดในวันที่ 11: งานเข้า queue 200 งาน', wide: true, body: () => { const bar = segs => `<div class="mt-bar">${segs.map(x => `<i style="flex:${x[0]};background:${x[1]}"></i>`).join('')}</div><div class="mt-leg">${segs.map(x => `<span><i style="background:${x[1]}"></i>${x[2]}</span>`).join('')}</div>`;
      return `<div class="mt"><h5>งานที่เข้า queue (Offered) 200 งาน แบ่งเป็น</h5>${bar([[150, '#7fcdb6', 'รับภายใน 20 วินาที 150 งาน'], [30, '#cdeee3', 'รับช้ากว่านั้น 30 งาน'], [20, '#f1a999', 'ลูกค้าวางก่อน 20 งาน']])}
        <div class="mt-kpis"><div><small>Answer %</small><b>90%</b><span>(150 + 30) ÷ 200</span></div><div><small>Abandon %</small><b>10%</b><span>20 ÷ 200</span></div><div><small>Service Level</small><b>75%</b><span>150 ÷ 200</span></div><div><small>Avg Handle</small><b>250 วินาที</b><span>200 + 20 + 30</span></div></div>
        <h5>เวลาเฉลี่ยของงานที่รับ 1 งาน (Avg Handle) แบ่งเป็น</h5>${bar([[200, '#9dbdf0', 'คุย 200 วินาที'], [20, '#d5e2fa', 'พักสาย 20 วินาที'], [30, '#cfc4f3', 'งานหลังวางสาย 30 วินาที']])}
        <p class="fnote">Service Level ในภาพใช้ตัวหารเป็นงานที่เข้า queue ทั้งหมด ซึ่งเป็นวิธีคิดที่ใช้ทั่วไป แต่ละองค์กรตั้งตัวหารต่างกันได้</p></div>`; },
      src: [['Metric definitions', H + '87']] },
    menumap: { t: 'แผนที่เมนู: เมนูใหม่เทียบกับเมนูเก่า', cap: 'บทความและวิดีโอจำนวนมากยังบอกทางเข้าแบบเก่าที่ขึ้นต้นด้วย Admin ใช้ตารางนี้แปลงเป็นเมนูใหม่', wide: true, body: () => {
      const cats = ['Activity', 'Workspace', 'Performance Management', 'Contacts', 'Analytics', 'Journey Management', 'Orchestration', 'Digital and Telephony', 'Conversational Intelligence', 'Workforce Management', 'Knowledge', 'User Management', 'IT and Integrations', 'Account'];
      const rows = [
        ['Workspace', 'Agent Workspace', 'Interactions panel'], ['Analytics', 'Analytics Workspace', 'Performance > Workspace'],
        ['Orchestration', 'Architect', 'Admin > Architect > Architect'], ['Orchestration > Orchestration Assets', 'Data Tables', 'Admin > Architect > Data Tables'],
        ['Orchestration > Routing', 'Call Routing', 'Admin > Routing > Call Routing'], ['Orchestration > Routing', 'Operating Schedules', 'Admin > Routing > Operating Schedules'],
        ['Orchestration > AI Studio', 'Guides', 'Admin > AI Studio > Guides'],
        ['Digital and Telephony > Interaction Assets', 'Wrap-up Codes', 'Admin > Contact Center > Wrap-up Codes'], ['Digital and Telephony > Interaction Assets', 'Scripts', 'Admin > Contact Center > Scripts'],
        ['Digital and Telephony > Interaction Assets', 'Utilization', 'Admin > Contact Center > Utilization'], ['Digital and Telephony > Telephony', 'DID Numbers', 'Admin > Telephony > DID Numbers'],
        ['Conversational Intelligence > Quality Management', 'Evaluation Forms', 'Admin > Quality > Evaluation Forms'], ['Knowledge', 'Articles', 'Admin > Knowledge > Articles'],
        ['User Management', 'Users', 'Admin > People & Permissions > People'], ['User Management', 'Roles and Permissions', 'Admin > People & Permissions > Roles / Permissions'],
        ['User Management', 'Queues', 'Admin > Contact Center > Queues'], ['User Management', 'ACD Skills and Languages', 'Admin > People & Permissions > ACD Skills & Languages'],
        ['User Management', 'Divisions', 'Admin > People & Permissions > Divisions'], ['IT and Integrations', 'Integrations', 'Admin > Integrations > Integrations'], ['IT and Integrations', 'Data Actions', 'Admin > Integrations > Actions'],
      ];
      const used = ['Workspace', 'Analytics', 'Orchestration', 'Digital and Telephony', 'Conversational Intelligence', 'Knowledge', 'User Management', 'IT and Integrations'];
      return `<div class="mn"><div class="mn-side"><small>หมวดในเมนูใหม่ เรียงตามจริง</small>${cats.map(c => `<span class="${used.includes(c) ? 'on' : ''}">${c}</span>`).join('')}<em>ตัวสว่างคือหมวดที่คอร์สนี้ใช้</em></div>
        <div class="mn-tab"><table class="t fig-t"><thead><tr><th>หมวดในเมนูใหม่</th><th>หน้า</th><th>ทางเข้าแบบเก่า</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div></div>`;
    }, src: [['Explore the Genesys Cloud interface', H + 'articles/explore-the-genesys-cloud-interface/']] },
  };

  /* ---------- ประกอบเป็น HTML ---------- */
  const checked = () => window.CHECKED || '';
  const ico = d => `<svg class="ic" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = { side: ico('<rect x="2.5" y="3.5" width="15" height="13" rx="2.5"/><path d="M7.5 3.5v13"/>'), sideR: ico('<rect x="2.5" y="3.5" width="15" height="13" rx="2.5"/><path d="M12.5 3.5v13"/>'), chev: ico('<path d="M5 7.5l5 5 5-5"/>'), full: ico('<path d="M12 3h5v5M8 17H3v-5M17 3l-6 6M3 17l6-6"/>'), x: ico('<path d="M5 5l10 10M15 5L5 15"/>'), plus: ico('<path d="M10 4v12M4 10h12"/>'), minus: ico('<path d="M4 10h12"/>') };
  const shut = new Set(); // ภาพในบทเรียนที่ผู้ใช้ปิดไว้
  const tg = key => `<button class="fig-tg" aria-expanded="${!shut.has(key)}" aria-label="เปิดหรือปิดภาพนี้">${IC.chev}</button>`;
  const zoomBtn = '<button class="zoomb" data-view aria-label="ขยายภาพ" title="ขยายภาพ">' + IC.full + '</button>';
  function fig(id) {
    const f = FIGS[id]; if (!f) return '';
    return `<figure class="fig ${f.wide ? 'wide' : ''} ${shut.has('fig-' + id) ? 'min' : ''}" id="fig-${id}"><figcaption><b>${esc(f.t)}</b>${tg('fig-' + id)}<span>${esc(f.cap)}</span></figcaption><div class="fig-body">${f.body()}</div>
      <div class="fig-foot">${zoomBtn}${f.src ? `<span>วาดจากข้อมูลใน ${f.src.map(s => ext(s[0], s[1])).join(' และ ')}</span>` : '<span>วาดขึ้นสำหรับคอร์สนี้</span>'}</div></figure>`;
  }
  function shot(id) {
    const s = SHOTS[id]; if (!s) return '';
    const items = s.pins ? s.pins.map(p => p[2]) : s.look;
    return `<figure class="fig shot ${s.narrow ? 'narrow' : ''} ${shut.has('shot-' + id) ? 'min' : ''}" id="shot-${id}"><figcaption><b>ภาพจริง: ${esc(s.t)}</b><span class="era">${esc(s.era)}</span>${tg('shot-' + id)}</figcaption>
      <div class="shot-img"><div class="shot-frame"><img loading="lazy" referrerpolicy="no-referrer" src="${UP + s.f}" alt="ภาพหน้าจอจริง: ${esc(s.t)}" onerror="this.closest('.shot').classList.add('noimg')">${s.pins ? s.pins.map((p, i) => `<i class="pin" style="left:${p[0]}%;top:${p[1]}%">${i + 1}</i>`).join('') : ''}${zoomBtn}</div>
        <div class="shot-miss">โหลดภาพไม่ได้ ภาพนี้ดึงจากเว็บของ Genesys จึงต้องต่ออินเทอร์เน็ต ดูภาพได้ที่ ${ext(s.page[0], s.page[1])}</div></div>
      <div class="shot-cap"><b>ดูอะไรในภาพ</b><${s.pins ? 'ol' : 'ul'}>${items.map(x => `<li>${esc(x)}</li>`).join('')}</${s.pins ? 'ol' : 'ul'}>${s.sim ? `<p class="fnote">${esc(s.sim)}</p>` : ''}</div>
      <div class="fig-foot"><span>ภาพจาก Genesys Cloud Resource Center หน้า ${ext(s.page[0], s.page[1])} · ตรวจเมื่อ ${checked()}</span></div></figure>`;
  }
  function videos(ids) {
    const list = (ids || Object.keys(VIDEOS)).filter(i => VIDEOS[i]);
    return `<div class="vids">${list.map(i => { const v = VIDEOS[i]; return `<a class="vid" href="${H}videos/${v[1]}/" target="_blank" rel="noopener"><span class="play" aria-hidden="true">▶</span><span><b>${esc(v[0])}</b><small>${esc(v[2])}</small></span></a>`; }).join('')}</div>`;
  }

  // ภาพของแต่ละวัน: at คือหัวข้อในแท็บ "อ่าน" ที่ภาพจะต่อท้าย ถ้าไม่มี at ภาพจะไปอยู่ในหัวข้อ "ภาพประกอบของวันนี้"
  const DAY = {
    1: [{ fig: 'overview', at: 'Genesys Cloud ทำหน้าที่อะไร' }, { shot: 'ws', at: 'หน้าตาของระบบ' }, { vid: ['ws'] }],
    2: [{ fig: 'callflow' }, { vid: ['email', 'web'] }],
    3: [{ fig: 'menumap', at: 'ทำไมเห็นเมนูไม่เท่ากัน' }],
    4: [{ fig: 'roles', at: 'Role และ permission' }, { shot: 'roles', at: 'ให้ role ที่ไหน' }, { vid: ['people'] }],
    5: [{ shot: 'routing', at: 'สายเข้ามาทางไหน' }, { shot: 'profile', at: 'agent ใช้อะไรรับสาย' }, { vid: ['phone'] }],
    6: [{ shot: 'acdflow', at: 'ACD ดูอะไรบ้าง' }, { fig: 'acd', at: 'ลำดับการตัดสินใจ' }],
    7: [{ shot: 'acwq', at: 'queue มีอะไรอยู่ข้างใน' }, { fig: 'build', at: 'สร้าง queue' }],
    9: [{ vid: ['cgr'] }],
    10: [{ shot: 'wrap', at: 'งานหลังวางสาย' }, { shot: 'acwq', at: 'queue กำหนดว่าต้องทำแค่ไหน' }],
    11: [{ fig: 'metrics', at: 'สี่ตัวที่ต้องคำนวณเป็น' }, { shot: 'qact', at: 'อ่านตัวเลขให้เป็นเรื่อง' }, { vid: ['dash'] }],
    12: [{ fig: 'mindmap' }, { fig: 'callflow' }],
    13: [{ shot: 'ws' }, { fig: 'menumap' }, { vid: ['ws', 'agentui'] }],
    14: [{ fig: 'states' }, { shot: 'profile' }, { shot: 'onq' }, { vid: ['queues'] }],
    15: [{ shot: 'answer' }, { shot: 'ws' }, { fig: 'callflow' }, { vid: ['ws'] }],
    16: [{ fig: 'transfer' }, { shot: 'consult' }, { shot: 'callctl' }, { vid: ['xfer'] }],
    17: [{ vid: ['email', 'web'] }],
    18: [{ shot: 'script' }],
    19: [{ shot: 'wrap' }, { shot: 'qact' }, { shot: 'inter' }, { vid: ['wstabs', 'listen'] }],
    20: [{ fig: 'mindmap' }, { fig: 'states' }],
    21: [{ shot: 'routing' }, { shot: 'arch' }, { shot: 'archnew' }],
    22: [{ fig: 'ivrtree' }, { fig: 'callflow' }],
    23: [{ vid: ['prompt', 'upload'] }],
    24: [{ fig: 'ivrtree' }, { shot: 'menuopt' }, { vid: ['createflow', 'mainmenu'] }],
    26: [{ shot: 'menuopt' }, { fig: 'ivrtree' }],
    27: [{ fig: 'build' }],
    29: [{ shot: 'routing' }, { fig: 'callflow' }],
    30: [{ fig: 'acd' }, { shot: 'menuopt' }],
    32: [{ vid: ['replay'] }],
    33: [{ fig: 'build' }, { fig: 'ivrtree' }],
    38: [{ vid: ['da'] }], 41: [{ vid: ['da'] }],
    44: [{ vid: ['bot'] }], 47: [{ shot: 'archnew' }, { vid: ['bot'] }],
    53: [{ vid: ['kb'] }], 55: [{ vid: ['guides'] }],
    58: [{ fig: 'overview' }, { fig: 'build' }],
  };
  const one = v => v.fig ? fig(v.fig) : v.shot ? shot(v.shot) : '';
  const dayAt = (d, h) => (DAY[d] || []).filter(v => v.at === h).map(one).join('');
  const dayTop = d => { const r = (DAY[d] || []).filter(v => !v.at && !v.vid); return r.length ? `<section class="sec"><h2>ภาพประกอบของวันนี้</h2><p>ดูภาพก่อนอ่านรายละเอียด จะเห็นว่าเรื่องของวันนี้อยู่ตรงไหนของภาพใหญ่ ภาพทั้งหมดของคอร์สอยู่ที่หน้า <a href="#/maps">ภาพรวม</a></p>${r.map(one).join('')}</section>` : ''; };
  const dayVid = d => { const r = (DAY[d] || []).filter(v => v.vid).reduce((a, v) => a.concat(v.vid), []); return r.length ? `<section class="sec"><h2>วิดีโอทางการที่เกี่ยวข้อง</h2><p>วิดีโอสั้นจาก Genesys Cloud Resource Center เป็นภาษาอังกฤษ กดแล้วเปิดในแท็บใหม่</p>${videos(r)}<p class="src">ชื่อเรื่องมาจากรายการวิดีโอทางการ เว็บนี้ยังไม่ได้ตรวจเนื้อหาข้างในทีละเรื่อง</p></section>` : ''; };

  // หน้า "ภาพรวม": แถบข้างเลือกหมวด แต่ละภาพเป็นแถวที่กดกางและกดย่อได้ เริ่มต้นย่อทั้งหมด
  const GROUPS = [
    ['big', 'ภาพใหญ่ของระบบ', 'ระบบทำอะไร จะเรียนอะไรเมื่อไร และคำศัพท์เกี่ยวกันอย่างไร', ['overview', 'roadmap', 'mindmap']],
    ['flow', 'Flow chart', 'แต่ละภาพเล่าหนึ่งเรื่องตั้งแต่ต้นจนจบ อ่านจากบนลงล่าง', ['callflow', 'acd', 'build', 'states', 'ivrtree', 'transfer']],
    ['ref', 'ตัวเลข สิทธิ์ และเมนู', 'ภาพอ้างอิงที่กลับมาเปิดดูได้บ่อย', ['metrics', 'roles', 'menumap']],
    ['shot', 'ภาพจริงจาก Genesys', 'ภาพดึงจากเว็บของ Genesys ตอนกดเปิด จึงต้องต่ออินเทอร์เน็ต ป้ายท้ายแถวบอกว่าภาพมาจากเมนูแบบใดหรือเก่าแค่ไหน', Object.keys(SHOTS)],
    ['vid', 'วิดีโอทางการ', 'วิดีโอสั้นภาษาอังกฤษจาก Genesys กดแล้วเปิดในแท็บใหม่ ชื่อเรื่องมาจากรายการวิดีโอทางการ เว็บนี้ยังไม่ได้ตรวจเนื้อหาข้างในทีละเรื่อง', null],
  ];
  let mapG = 'big', sideOff = false;
  function maps() {
    const row = (id, isShot) => { const x = isShot ? SHOTS[id] : FIGS[id], key = (isShot ? 's-' : 'f-') + id;
      return `<div class="acc"><button class="acc-h" aria-expanded="false" aria-controls="acc-${key}"><span class="acc-t"><b>${esc(x.t.replace(/^Flow chart: /, ''))}</b>${isShot ? '' : `<small>${esc(x.cap)}</small>`}</span>${isShot ? `<span class="era">${esc(x.era)}</span>` : ''}${IC.chev}</button><div class="acc-b" id="acc-${key}" hidden>${isShot ? shot(id) : fig(id)}</div></div>`; };
    return `<div class="page-head maps-head"><h1>ภาพรวม</h1><p>เลือกหมวดจากแถบข้าง แล้วกดที่ชื่อภาพเพื่อเปิด กดที่ตัวภาพเพื่อขยายและลากดู ภาพเดียวกันนี้แทรกอยู่ในบทเรียนของวันที่เกี่ยวข้องด้วย</p></div>
      <div class="maps ${sideOff ? 'side-off' : ''}"><nav class="maps-side" aria-label="หมวดของภาพ"><button class="icon-btn" data-side aria-expanded="${!sideOff}" aria-label="แถบข้าง" title="แถบข้าง">${IC.side}</button><div class="side-list">${GROUPS.map(g => `<button data-mapg="${g[0]}" ${g[0] === mapG ? 'aria-current="true"' : ''}><span>${g[1]}</span><i>${g[3] ? g[3].length : Object.keys(VIDEOS).length}</i></button>`).join('')}</div></nav>
      <div class="maps-main">${GROUPS.map(g => `<section data-group="${g[0]}" ${g[0] === mapG ? '' : 'hidden'}><div class="mg-head"><div><h2>${g[1]}</h2><p>${g[2]}</p></div>${g[3] ? '<div class="mg-act"><button class="chip" data-all="1">เปิดทั้งหมด</button><button class="chip" data-all="0">ปิดทั้งหมด</button></div>' : ''}</div>${g[3] ? g[3].map(id => row(id, g[0] === 'shot')).join('') : videos()}</section>`).join('')}</div></div>`;
  }
  const setAcc = (h, open) => { h.setAttribute('aria-expanded', open); h.nextElementSibling.hidden = !open; };
  document.addEventListener('click', e => {
    const h = e.target.closest('.acc-h');
    if (h) { const open = h.getAttribute('aria-expanded') !== 'true'; setAcc(h, open);
      // หัวแถวติดขอบบนขณะเลื่อน เมื่อย่อจากกลางภาพให้กลับมาที่แถวนั้น
      if (!open && h.parentElement.getBoundingClientRect().top < 0) h.parentElement.scrollIntoView({ block: 'start' }); return; }
    const a = e.target.closest('[data-all]'); if (a) { a.closest('section').querySelectorAll('.acc-h').forEach(x => setAcc(x, a.dataset.all === '1')); return; }
    const g = e.target.closest('[data-mapg]');
    if (g) { mapG = g.dataset.mapg; document.querySelectorAll('[data-group]').forEach(x => { x.hidden = x.dataset.group !== mapG; });
      document.querySelectorAll('[data-mapg]').forEach(x => x === g ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
      const m = document.querySelector('.maps'); if (m.getBoundingClientRect().top < 0) m.scrollIntoView({ block: 'start' }); return; }
    const t = e.target.closest('[data-side]');
    if (t) { sideOff = !sideOff; t.closest('.maps').classList.toggle('side-off', sideOff); t.setAttribute('aria-expanded', !sideOff); return; }
    const c = e.target.closest('figcaption'), f = c && c.parentElement;
    if (f && f.classList.contains('fig')) { const off = f.classList.toggle('min'); off ? shut.add(f.id) : shut.delete(f.id); c.querySelector('.fig-tg').setAttribute('aria-expanded', !off); }
  });

  /* ---------- ตัวดูภาพเต็มจอ: ลากเพื่อเลื่อน กดเพื่อซูม เลื่อนสองนิ้วหรือหมุนล้อเพื่อเลื่อนดู ---------- */
  let V = null;
  const close = () => { if (!V) return; V.box.remove(); document.documentElement.style.overflow = ''; if (V.from.isConnected) V.from.focus({ preventScroll: true }); V = null; };
  const hidePop = () => document.dispatchEvent(new Event('closepop'));
  function openView(figEl) {
    close(); hidePop();
    const isShot = figEl.classList.contains('shot'), body = figEl.querySelector(isShot ? '.shot-frame' : '.fig-body'), title = figEl.querySelector('figcaption b').textContent, cap = isShot && figEl.querySelector('.shot-cap');
    const box = document.createElement('div'); box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', title);
    box.innerHTML = `<div class="lb-bar"><b>${esc(title)}</b><span class="zbar" role="group" aria-label="ซูม"><button data-z="-1" aria-label="ซูมออก" title="ซูมออก">${IC.minus}</button><button data-z="0" class="zval" aria-label="กลับเป็นพอดีจอ" title="กลับเป็นพอดีจอ">100%</button><button data-z="1" aria-label="ซูมเข้า" title="ซูมเข้า">${IC.plus}</button></span>${cap ? `<button class="icon-btn" data-lbside aria-expanded="true" aria-label="คำอธิบายภาพ" title="คำอธิบายภาพ">${IC.sideR}</button>` : ''}<button class="icon-btn" data-lbx aria-label="ปิด" title="ปิด">${IC.x}</button></div>
      <div class="lb-main"><div class="lb-stage"><div class="lb-cont ${isShot ? 'img' : figEl.querySelector('.fsvg') ? 'lb-svg' : 'lb-html'}">${body.innerHTML}</div></div>${cap ? `<aside class="lb-side">${cap.innerHTML}</aside>` : ''}</div>`;
    box.querySelectorAll('.lb-cont .zoomb').forEach(b => b.remove());
    document.body.appendChild(box); document.documentElement.style.overflow = 'hidden';
    const stage = box.querySelector('.lb-stage'), cont = box.querySelector('.lb-cont'), img = isShot && cont.querySelector('img');
    V = { box, stage, cont, x: 0, y: 0, s: 1, fit: 1, min: 1, from: figEl.querySelector('.zoomb') };
    if (innerWidth < 820 && cap) toggleSide();
    const ready = () => { if (!V || V.box !== box) return; if (img) cont.style.width = img.naturalWidth + 'px'; V.isImg = !!img; fitView(); };
    if (img) { img.loading = 'eager'; img.draggable = false; img.removeAttribute('onerror'); if (img.complete && img.naturalWidth) ready(); else img.onload = ready; } else ready();
    box.querySelector('[data-lbx]').focus();
    drag(stage);
  }
  const toggleSide = () => { const off = V.box.classList.toggle('no-side'); V.box.querySelector('[data-lbside]').setAttribute('aria-expanded', !off); };
  function fitView(anim) {
    const w = V.cont.offsetWidth, h = V.cont.offsetHeight, sw = V.stage.clientWidth, sh = V.stage.clientHeight, m = sw < 600 ? 16 : 40;
    const whole = Math.min((sw - m) / w, (sh - m) / h, V.isImg ? 1.6 : 1.3), wide = Math.min((sw - m) / w, 1);
    // ผังที่สูงมาก ถ้าย่อทั้งผังให้พอดีจอตัวหนังสือจะเล็กเกินอ่าน จึงเริ่มที่พอดีความกว้างแล้วเลื่อนลง
    V.min = whole; V.fit = !V.isImg && whole < .75 ? Math.max(whole, wide) : whole; V.s = V.fit;
    V.x = (sw - w * V.s) / 2; V.y = Math.max((sh - h * V.s) / 2, m / 2); paint(anim);
  }
  function paint(anim) {
    const sw = V.stage.clientWidth, sh = V.stage.clientHeight, w = V.cont.offsetWidth * V.s, h = V.cont.offsetHeight * V.s, m = 20;
    // ภาพเล็กกว่าจออยู่ตรงกลาง ภาพใหญ่กว่าจอลากได้ถึงขอบ จึงไม่มีทางลากภาพหายไปจากจอ
    V.x = w <= sw ? (sw - w) / 2 : Math.min(m, Math.max(sw - w - m, V.x));
    V.y = h <= sh ? (sh - h) / 2 : Math.min(m, Math.max(sh - h - m, V.y));
    V.cont.classList.toggle('anim', !!anim);
    V.cont.style.transform = `translate(${V.x}px,${V.y}px) scale(${V.s})`; V.cont.style.setProperty('--s', V.s);
    V.box.querySelector('.zval').textContent = Math.round(V.s / V.fit * 100) + '%';
  }
  function zoomTo(n, cx, cy, anim) { const s = Math.min(V.fit * 6, Math.max(V.min, n)), k = s / V.s; V.x = cx - (cx - V.x) * k; V.y = cy - (cy - V.y) * k; V.s = s; hidePop(); paint(anim); }
  const zoomStep = d => zoomTo(V.s * (d > 0 ? 1.35 : 1 / 1.35), V.stage.clientWidth / 2, V.stage.clientHeight / 2, true);
  function drag(st) {
    const P = new Map(); let moved = 0, gap = 0;
    const at = e => { const r = st.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    st.addEventListener('pointerdown', e => { if (e.button) return; P.set(e.pointerId, at(e)); if (P.size === 1) moved = 0; gap = 0; });
    st.addEventListener('pointermove', e => {
      const o = P.get(e.pointerId); if (!o || !V) return; const n = at(e);
      if (P.size === 1) { moved += Math.hypot(n[0] - o[0], n[1] - o[1]); V.x += n[0] - o[0]; V.y += n[1] - o[1]; P.set(e.pointerId, n);
        if (moved > 4) { if (!st.classList.contains('drag')) { st.classList.add('drag'); st.setPointerCapture(e.pointerId); hidePop(); } paint(); } return; }
      P.set(e.pointerId, n); moved = 99; const [a, b] = [...P.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (gap) zoomTo(V.s * g / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); gap = g;
    });
    const up = e => { P.delete(e.pointerId); gap = 0; if (!P.size) st.classList.remove('drag'); };
    ['pointerup', 'pointercancel'].forEach(t => st.addEventListener(t, up));
    st.addEventListener('click', e => {
      if (moved > 4) { e.preventDefault(); e.stopPropagation(); moved = 0; return; }
      if (e.target.closest('a,button')) return;
      if (!e.target.closest('.lb-cont')) return close();
      const p = at(e); Math.abs(V.s - V.fit) < .001 ? zoomTo(V.fit * 2.2, p[0], p[1], true) : fitView(true);
    });
    st.addEventListener('wheel', e => { e.preventDefault(); const p = at(e);
      if (e.ctrlKey || e.metaKey) zoomTo(V.s * Math.exp(-e.deltaY * .01), p[0], p[1]); else { const u = e.deltaMode ? 30 : 1; V.x -= (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * u; V.y -= (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * u; hidePop(); paint(); } }, { passive: false });
  }
  document.addEventListener('click', e => {
    if (V && V.box.contains(e.target)) {
      const z = e.target.closest('[data-z]'); if (z) { +z.dataset.z ? zoomStep(+z.dataset.z) : fitView(true); return; }
      if (e.target.closest('[data-lbside]')) { toggleSide(); fitView(); return; }
      if (e.target.closest('[data-lbx]')) close();
      return;
    }
    const b = e.target.closest('[data-view]'), pic = e.target.closest('.fig-body,.shot-frame');
    if (b || (pic && !e.target.closest('a,button') && !String(getSelection()))) openView((b || pic).closest('.fig'));
  });
  document.addEventListener('keydown', e => {
    if (!V) return; const step = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
    if (e.key === 'Escape') close(); else if (e.metaKey || e.ctrlKey) return;
    else if (e.key === '+' || e.key === '=') zoomStep(1); else if (e.key === '-') zoomStep(-1); else if (e.key === '0') fitView(true);
    else if (step) { e.preventDefault(); V.x += step[0]; V.y += step[1]; paint(true); }
  });
  window.addEventListener('resize', () => { if (V) fitView(); });
  window.addEventListener('hashchange', close);

  window.FIG = { fig, shot, videos, maps, dayAt, dayTop, dayVid, FIGS, SHOTS, VIDEOS, DAY, IC };
})();
