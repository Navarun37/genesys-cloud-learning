// หน้าเรียน: หน้าแรก บทเรียนรายวัน คำศัพท์ และคลังความรู้
(() => {
  const PLAN = window.PLAN, PH = window.PHASES, LES = window.LESSONS, GL = window.GLOSSARY;
  const KEY = 'gclearn.v1';
  let L = { done: {}, notes: {}, quiz: {}, match: {}, shown: {} };
  try { L = Object.assign(L, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* เริ่มใหม่ */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(L)); } catch (e) { /* เก็บไม่ได้ก็ใช้ต่อได้ */ } };
  const $ = (s, r = document) => r.querySelector(s);
  const view = $('#view');
  $('#checked').textContent = window.CHECKED;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const term = k => GL.find(t => t.k.toLowerCase() === k.toLowerCase());
  // ข้อความ → HTML: [[คำ]] [[คำ|แสดง]] **หนา** `โค้ด`
  const md = s => esc(s)
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, k, d) => term(k) ? `<button class="term" data-k="${k}">${d || k}</button>` : (d || k))
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  const ext = (label, url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const OL = ['ให้ role ที่ไหน', 'ลำดับการตัดสินใจ', 'สร้าง queue', 'สร้างและมอบ skill', 'สร้างรหัส', 'ACD เลือกคนอย่างไร'];

  const phaseOf = d => PH.find(p => d >= p.from && d <= p.to);
  const doneCount = () => PLAN.filter(x => L.done[x.d]).length;
  const today = () => (PLAN.find(x => !L.done[x.d]) || PLAN[59]).d;
  const mins = { read: 40, do: 60, review: 20 };

  /* ---------- บล็อกเนื้อหา ---------- */
  function cell(c) { return Array.isArray(c) ? ext(c[0], c[1]) : md(c); }
  function block(b, h) {
    if (typeof b === 'string') return `<p>${md(b)}</p>`;
    if (Array.isArray(b)) { const t = OL.includes(h) ? 'ol' : 'ul'; return `<${t}>${b.map(x => `<li>${md(x)}</li>`).join('')}</${t}>`; }
    if (b.fig) return FIG.fig(b.fig);
    if (b.shot) return FIG.shot(b.shot);
    if (b.callout) return `<div class="callout ${b.kind || ''}">${md(b.callout)}</div>`;
    if (b.table) return `<table class="t"><thead><tr>${b.table[0].map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.table.slice(1).map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (b.src) return `<p class="src">ที่มา: ${b.src.map(s => ext(s[0], s[1])).join(' และ ')} · ตรวจเมื่อ ${window.CHECKED}</p>`;
    if (b.flow) return `<div class="flow-line">${b.flow.map(x => `<span>${esc(x)}</span>`).join('<em>→</em>')}</div>`;
    if (b.w) return widget(b.w);
    return '';
  }

  /* ---------- วิดเจ็ต ---------- */
  const W = { j: 0, t: 0, lab: { method: 'Best available skills', need: { Refund: true, VIP: false }, on: { Mali: true, Somchai: true, Nok: true, Ploy: true } } };
  const LAB_AGENTS = [
    { n: 'Mali', s: { Refund: 5, VIP: 2 }, idle: 2 }, { n: 'Somchai', s: { Refund: 3, VIP: 5 }, idle: 9 },
    { n: 'Nok', s: { VIP: 4 }, idle: 15 }, { n: 'Ploy', s: { Refund: 4, VIP: 4 }, idle: 5 },
  ];
  const stars = n => `<span class="stars" aria-label="${n} ดาว">${'★'.repeat(n)}${'☆'.repeat(5 - n)}</span>`;
  function labResult() {
    const need = Object.keys(W.lab.need).filter(k => W.lab.need[k]);
    const rows = LAB_AGENTS.map(a => {
      const r = { a, ok: true, why: '', avg: 0 };
      if (!W.lab.on[a.n]) { r.ok = false; r.why = 'Off Queue จึงไม่อยู่ในรายชื่อ'; return r; }
      if (W.lab.method !== 'Disregard skills, next agent') {
        const miss = need.filter(k => !a.s[k]);
        if (miss.length) { r.ok = false; r.why = `ไม่มี skill ${miss.join(' และ ')}`; return r; }
        r.avg = need.length ? need.reduce((t, k) => t + a.s[k], 0) / need.length : 0;
      }
      return r;
    });
    const ok = rows.filter(r => r.ok);
    let pick = null, reason = 'ไม่มีใครผ่านเงื่อนไข สายจะรอใน queue ต่อ';
    if (ok.length) {
      if (W.lab.method === 'Best available skills' && need.length) {
        ok.sort((x, y) => y.avg - x.avg || y.a.idle - x.a.idle); pick = ok[0];
        const tie = ok.filter(r => r.avg === pick.avg).length > 1;
        reason = `${pick.a.n} ได้สาย เพราะคะแนนเฉลี่ยของ skill ที่ต้องการสูงสุด (${pick.avg.toFixed(1)})${tie ? ' และว่างนานที่สุดในกลุ่มที่คะแนนเท่ากัน' : ''}`;
      } else {
        ok.sort((x, y) => y.a.idle - x.a.idle); pick = ok[0];
        reason = `${pick.a.n} ได้สาย เพราะว่างนานที่สุด (${pick.a.idle} นาที) ในกลุ่มที่มีสิทธิ์${W.lab.method === 'Best available skills' ? ' งานนี้ไม่ต้องการ skill จึงไม่มีคะแนนให้เทียบ' : ''}`;
      }
    }
    return { rows, pick, reason };
  }
  function widget(w) {
    if (w === 'journey') {
      const J = window.JOURNEY, x = J[W.j];
      return `<div class="journey" role="group" aria-label="เส้นทางของหนึ่งสาย">${J.map((s, i) => `<button data-w="j" data-i="${i}" aria-pressed="${i === W.j}">${i + 1}. ${esc(s.k)}<small>${esc(s.s)}</small></button>`).join('')}</div>
      <div class="journey-detail"><b>${W.j + 1}. ${esc(x.k)}</b><dl><dt>เกิดอะไรขึ้น</dt><dd>${esc(x.what)}</dd><dt>ลูกค้ารู้สึก</dt><dd>${esc(x.feel)}</dd><dt>คำที่ต้องรู้</dt><dd>${md('[[' + x.term + ']]')}</dd><dt>เรียนเมื่อ</dt><dd>${esc(x.day)}</dd></dl></div>`;
    }
    if (w === 'topbar') {
      const T = window.TOPBAR, b = (i, cls, html) => `<button class="hot ${cls}" data-w="t" data-i="${i}" aria-pressed="${i === W.t}">${html}</button>`;
      return `<div class="mockbar" aria-label="แถบบนของ Genesys Cloud แบบย่อ"><span class="logo"></span>${b(0, '', '≡ Menu')}${b(1, 'grow', 'Search for pages, people, groups and locations')}${b(2, '', 'Calls')}${b(3, '', 'Chat')}${b(4, '', 'Inbox')}${b(5, 'dark', 'Agent Workspace')}${b(6, '', 'Off Queue <span class="tog"></span>')}${b(7, 'av', '<span aria-label="Profile"></span>')}</div>
      <div class="journey-detail"><b>${esc(T[W.t].k)}</b><p style="margin:4px 0 0">${esc(T[W.t].d)}</p></div>
      <p class="src">ภาพนี้วาดย่อจากภาพหน้าจอในเอกสารทางการ ตำแหน่งและชื่อปุ่มตรงกับของจริง แต่ไม่ใช่ทุกปุ่ม</p>`;
    }
    if (w === 'match') {
      const M = window.MATCH, show = L.shown.match;
      return `<div class="match">${M.map((m, i) => `<div>${i + 1}. ${esc(m[0])}</div><select data-match="${i}" aria-label="ช่องทางของข้อ ${i + 1}"><option value="">เลือกช่องทาง</option>${window.MATCH_OPTS.map(o => `<option ${L.match[i] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>${show ? `<div class="ans">แนวคำตอบ: <b>${esc(m[1])}</b> ${L.match[i] ? (L.match[i] === m[1] ? '· ตรงกัน' : '· คุณเลือก ' + esc(L.match[i])) : ''}<br>${esc(m[2])}</div>` : ''}`).join('')}</div>
      <p style="margin-top:14px"><button class="btn btn-ghost" data-act="showmatch">${show ? 'ซ่อนแนวคำตอบ' : 'ดูแนวคำตอบ'}</button></p>`;
    }
    if (w === 'lab') {
      const r = labResult(), ms = ['All skills matching', 'Best available skills', 'Disregard skills, next agent'];
      return `<div class="lab"><div class="lab-ctl">
        <label>Evaluation Method<select data-lab="method">${ms.map(m => `<option ${m === W.lab.method ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
        <div>skill ที่สายนี้ต้องการ<br>${['Refund', 'VIP'].map(k => `<label style="display:inline-flex;gap:6px;margin-right:14px"><input type="checkbox" data-lab="need" value="${k}" ${W.lab.need[k] ? 'checked' : ''}>${k}</label>`).join('')}</div></div>
        <div class="agents">${r.rows.map(x => `<div class="agent ${r.pick === x ? 'pick' : ''} ${x.ok ? '' : 'out'}"><b>${x.a.n}${r.pick === x ? ' · ได้สาย' : ''}</b>
          Refund ${x.a.s.Refund ? stars(x.a.s.Refund) : 'ไม่มี'}<br>VIP ${x.a.s.VIP ? stars(x.a.s.VIP) : 'ไม่มี'}<br>ว่างมา ${x.a.idle} นาที
          <label style="display:flex;gap:6px;margin-top:6px"><input type="checkbox" data-lab="on" value="${x.a.n}" ${W.lab.on[x.a.n] ? 'checked' : ''}>On Queue</label>
          ${x.why ? `<div class="why2">${esc(x.why)}</div>` : ''}</div>`).join('')}</div>
        <div class="callout"><b>ผล</b>${esc(r.reason)}</div></div>`;
    }
    if (w === 'calc') {
      const f = (id, lab, v) => `<label>${lab}<input type="number" min="0" data-calc="${id}" value="${v}"></label>`;
      return `<div class="calc">${f('off', 'สายที่เข้า queue', 200)}${f('ans', 'สายที่รับได้', 180)}${f('abn', 'ลูกค้าวางก่อน', 20)}${f('sl', 'รับภายใน 20 วินาที', 150)}${f('talk', 'เวลาคุยรวม (วินาที)', 36000)}${f('hold', 'พักสายรวม (วินาที)', 3600)}${f('acw', 'งานหลังวางสายรวม (วินาที)', 5400)}</div>
      <div class="kpis" id="kpis"></div><p class="src" id="calcnote"></p>`;
    }
    return '';
  }
  function calcUpdate() {
    const k = $('#kpis'); if (!k) return;
    const v = id => Math.max(0, +$(`[data-calc=${id}]`).value || 0);
    const off = v('off'), ans = v('ans'), abn = v('abn'), sl = v('sl');
    const pc = (a, b) => b ? (a / b * 100).toFixed(1).replace('.0', '') + '%' : 'ยังคิดไม่ได้';
    const aht = ans ? Math.round((v('talk') + v('hold') + v('acw')) / ans) + ' วินาที' : 'ยังคิดไม่ได้';
    const card = (t, val, how) => `<div class="kpi"><small>${t}</small><b>${val}</b><small>${how}</small></div>`;
    k.innerHTML = card('Answer %', pc(ans, off), `${ans} ÷ ${off}`) + card('Abandon %', pc(abn, off), `${abn} ÷ ${off}`) + card('Avg Handle', aht, '(คุย + พัก + ACW) ÷ สายที่รับ') + card('Service Level', pc(sl, off), `${sl} ÷ ${off}`);
    $('#calcnote').textContent = ans + abn !== off ? 'สังเกต: สายที่รับได้รวมกับสายที่วางก่อน ไม่เท่ากับสายที่เข้า ลองเช็กตัวเลขอีกครั้ง' : (sl > ans ? 'สังเกต: สายที่รับภายใน 20 วินาทีมากกว่าสายที่รับได้ทั้งหมด ซึ่งเป็นไปไม่ได้' : '');
  }

  /* ---------- หน้าแรก ---------- */
  const ICO = { cal: '◷', clock: '◔', layers: '❖', book: '✎', sim: '▣', gl: 'Aa', kn: '✓' };
  function dayChip(x, t) {
    return `<a class="daychip ${L.done[x.d] ? 'done' : ''} ${x.d === t ? 'now' : ''}" href="#/day/${x.d}"><span class="n">${L.done[x.d] ? '✓' : x.d}</span><span>${esc(x.t)}${LES[x.d] ? '<span class="full">บทเต็ม</span>' : ''}</span></a>`;
  }
  function phasesHtml() {
    const t = today();
    return PH.map(p => `<section class="phase" id="phase${p.n}"><div class="phase-head"><h3>Phase ${p.n}: ${esc(p.name)}</h3><span class="meta">วันที่ ${p.from}–${p.to} · ${p.hours} ชั่วโมง</span><span class="goal">จบแล้ว: ${esc(p.goal)}</span></div><div class="days">${PLAN.filter(x => x.p === p.n).map(x => dayChip(x, t)).join('')}</div></section>`).join('');
  }
  function home() {
    const t = today(), x = PLAN[t - 1], dc = doneCount(), ph = phaseOf(t), pct = Math.round(dc / 60 * 100);
    const next = PLAN.slice(t, t + 3);
    return `<section class="hero">
      <div class="hero-copy">
        <a class="pill-new" href="#/day/${t}"><b>${dc ? 'เรียนต่อ' : 'เริ่มที่นี่'}</b> วันที่ ${t}: ${esc(x.t)} <span>›</span></a>
        <h1 class="display">เรียน Genesys Cloud<br>จากศูนย์<br><span class="accent">ทีละวัน จนทำเป็น.</span></h1>
        <p class="lede">คอร์ส 60 วัน วันละ 2 ชั่วโมง อ่านแนวคิด ลงมือทำในระบบจำลองที่หน้าตาเหมือนของจริง แล้วทบทวนด้วยคำพูดของตัวเอง</p>
        <div class="cta-row"><a class="btn btn-dark" href="#/day/${t}">${dc ? 'เรียนต่อวันที่ ' + t : 'เริ่มวันที่ 1'} <span class="circ">→</span></a><a class="btn btn-ghost" href="sim.html">ลองระบบจำลอง <span class="circ">▸</span></a></div>
      </div>
      <div class="glass" aria-hidden="true"><div class="g-ribs"></div><div class="g-circle"></div><div class="g-cube"></div><div class="g-arch"></div><div class="g-ball"></div><div class="g-note">อ่าน 40 นาที<br>ทำ 60 นาที<br>ทบทวน 20 นาที</div></div>
    </section>
    <section class="stats" aria-label="ความคืบหน้า">
      <div class="stat"><span class="ico">${ICO.cal}</span><div><div class="num">${dc}/60</div><div class="lab">วันที่ผ่านแล้ว</div></div></div>
      <div class="stat"><span class="ico">${ICO.clock}</span><div><div class="num">${dc * 2}/120</div><div class="lab">ชั่วโมงที่เรียน</div></div></div>
      <div class="stat"><span class="ico">${ICO.layers}</span><div><div class="num">Phase ${ph.n}</div><div class="lab">${esc(ph.th)}</div></div></div>
      <div class="stat"><span class="ico">${ICO.book}</span><div><div class="num">${GL.length}</div><div class="lab">คำศัพท์พร้อมตัวอย่าง</div></div></div>
    </section>
    <section class="split">
      <div class="dash">
        <div class="dash-side"><a class="on" href="#/day/${t}">วันนี้</a><a href="#/days">บทเรียนทั้งหมด</a><a href="#/maps">ภาพรวม</a><a href="#/glossary">คำศัพท์</a><a href="#/know">คลังความรู้</a><a href="sim.html">ระบบจำลอง</a></div>
        <div class="dash-main">
          <h3>วันที่ ${t}: ${esc(x.t)}</h3><div class="sub">Phase ${ph.n} · ${esc(ph.name)}</div>
          <div class="mini-grid">
            <div class="mini"><h4>ความคืบหน้าทั้งคอร์ส</h4><div style="display:flex;gap:14px;align-items:center"><div class="ring" style="--p:${pct}"><span>${pct}%</span></div><div>ผ่านแล้ว ${dc} วัน<br><span style="color:var(--muted)">เหลือ ${60 - dc} วัน</span></div></div></div>
            <div class="mini"><h4>วันนี้ทำ 3 อย่าง</h4><ul class="steps3"><li><b>40 นาที</b>อ่านแนวคิด</li><li><b>60 นาที</b>ลงมือทำ</li><li><b>20 นาที</b>ทบทวน</li></ul></div>
            <div class="mini"><h4>ความคืบหน้าราย Phase</h4>${PH.slice(Math.max(0, Math.min(ph.n - 1, 3)), Math.max(0, Math.min(ph.n - 1, 3)) + 3).map(p => { const n = PLAN.filter(d => d.p === p.n), k = n.filter(d => L.done[d.d]).length; return `<div style="display:flex;justify-content:space-between"><span>Phase ${p.n}</span><span>${k}/${n.length}</span></div><div class="bar"><i style="width:${k / n.length * 100}%"></i></div>`; }).join('')}</div>
            <div class="mini"><h4>ถัดไป</h4>${next.length ? next.map(n => `<div><a href="#/day/${n.d}">วันที่ ${n.d}</a> ${esc(n.t)}</div>`).join('') : 'นี่คือวันสุดท้ายของคอร์ส'}</div>
          </div>
          <p style="margin:16px 0 0"><b>ผ่านวันนี้เมื่อ:</b> ${esc(x.pass)}</p>
        </div>
      </div>
      <div class="feat">
        <h2>อ่านแล้ว<br>ได้ลองทำ<br><span class="accent">ในที่เดียว.</span></h2>
        <p>ทุกบทต่อยอดบริษัทสมมติเดียวกันชื่อ Smile Shop งานของแต่ละวันจึงรวมเป็นระบบเดียวในวันที่ 60</p>
        <ul class="feat-list">
          <li><a href="sim.html"><span class="ico">${ICO.sim}</span><span><b>ระบบจำลอง</b><small>รับสาย สร้าง queue และทำ IVR ในหน้าจอที่คล้ายของจริง</small></span><span class="go">→</span></a></li>
          <li><a href="#/maps"><span class="ico">◫</span><span><b>ภาพรวม</b><small>flow chart, mind map และภาพหน้าจอจริงจากเอกสารของ Genesys</small></span><span class="go">→</span></a></li>
          <li><a href="#/glossary"><span class="ico">${ICO.gl}</span><span><b>คำศัพท์ ${GL.length} คำ</b><small>ความหมายแบบง่าย ตัวอย่าง และลิงก์ไปเอกสารทางการ</small></span><span class="go">→</span></a></li>
          <li><a href="#/know"><span class="ico">${ICO.kn}</span><span><b>คลังความรู้</b><small>กติกาและตัวเลขที่ตรวจกับเว็บทางการ พร้อมที่มา</small></span><span class="go">→</span></a></li>
        </ul>
      </div>
    </section>
    <h2 class="sec-title">ทั้งระบบในภาพเดียว</h2><p class="sec-sub">ทุกบทเรียนคือการขยายกล่องใดกล่องหนึ่งในภาพนี้ ดู flow chart, mind map และภาพหน้าจอจริงทั้งหมดได้ที่หน้า <a href="#/maps">ภาพรวม</a></p>
    ${FIG.fig('overview')}
    <h2 class="sec-title">บทเรียน 60 วัน</h2><p class="sec-sub">วันที่ 1–12 เป็นบทเต็มที่มีแบบฝึกโต้ตอบและแบบทดสอบ วันที่ 13–60 มีแนวคิดหลัก บทอ่านทางการ แบบฝึก และเกณฑ์ผ่านตามคอร์สต้นฉบับ</p>
    ${phasesHtml()}
    <section class="cta-band"><div class="quote"><small>บริษัทที่ใช้ฝึก</small><p>Smile Shop คือร้านค้าออนไลน์ที่มี 3 ทีม คือ Sales, Support และ Billing ข้อมูลทั้งหมดสมมติขึ้นเพื่อการฝึก</p></div>
      <div class="build"><small>พร้อมลองหรือยัง</small><h2>รับสายแรกของคุณ <span class="accent">ในระบบจำลอง.</span></h2><a class="btn btn-dark" href="sim.html#m=first">เปิดภารกิจวันแรก <span class="circ">→</span></a><div class="disc"></div><div class="dot"></div></div></section>`;
  }
  function daysPage() {
    return `<div class="page-head"><h1>บทเรียน 60 วัน</h1><p>ผ่านแล้ว ${doneCount()} จาก 60 วัน กดวันใดก็ได้เพื่อเปิดบท ไม่จำเป็นต้องเรียงตามลำดับ แต่แบบฝึกจะต่อยอดจากวันก่อนหน้า</p></div>${phasesHtml()}`;
  }

  /* ---------- บทเรียน ---------- */
  let tab = 'read';
  function autoTerms(x) {
    const text = (x.t + ' ' + x.ex + ' ' + (x.core || '') + ' ' + x.links.map(l => l[0]).join(' ')).toLowerCase();
    return GL.filter(t => t.k.length > 2 && text.includes(t.k.toLowerCase())).slice(0, 9).map(t => t.k);
  }
  function lessonOf(x) {
    if (LES[x.d]) return LES[x.d];
    const m = window.MISSION_BY_DAY[x.d];
    return {
      short: true, intro: x.core || '', terms: autoTerms(x),
      read: [
        { h: 'แนวคิดหลักของวันนี้', body: [x.core || 'อ่านบทความทางการด้านล่าง แล้วจดสิ่งที่เข้าใจด้วยคำพูดของตัวเอง', { callout: '**บทนี้ยังเป็นฉบับย่อ** มีแนวคิดหลัก บทอ่านทางการ แบบฝึก และเกณฑ์ผ่านตามคอร์สต้นฉบับ ถ้าอ่านแล้วไม่เข้าใจตรงไหน บอกได้เลย จะขยายเป็นบทเต็มแบบวันที่ 1–12', kind: 'blue' }] },
        { h: 'อ่านจากเอกสารทางการ', body: ['บทความเป็นภาษาอังกฤษ อ่านแล้วจดคำใหม่ 3–5 คำ คำไหนอยู่ในหน้าคำศัพท์ของเว็บนี้ กดดูความหมายได้ทันที', x.links.length ? { table: [['บทความ', 'ลิงก์']].concat(x.links.map(l => [l[0], [l[1].replace('https://', ''), l[1]]])) } : 'วันนี้ไม่มีบทอ่านใหม่ ให้กลับไปอ่านเรื่องที่ยังตอบไม่ได้'] },
      ],
      do: [{ type: 'write', id: 'd' + x.d + '-ex', title: 'แบบฝึกของวันนี้', prompt: x.ex, hints: [] }].concat(m ? [{ type: 'mission', m, title: 'ลองในระบบจำลอง', text: 'ภารกิจ "' + window.MISSION_NAME[m] + '" ใช้ฝึกเรื่องนี้ได้' }] : [{ type: 'note', text: x.p >= 4 ? 'ระบบจำลองยังไม่มีส่วนของ Phase นี้ ให้ทำในระบบจริง หรือออกแบบบนกระดาษตามที่คอร์สแนะนำ' : 'เรื่องนี้ฝึกได้บางส่วนในระบบจำลอง ลองเปิดดูหน้าที่เกี่ยวข้อง' }]),
      quiz: [], explain: 'อธิบายเรื่องของวันนี้ด้วยคำพูดของตัวเอง แล้วเทียบกับเกณฑ์ "ผ่านเมื่อ"',
    };
  }
  function noteBox(id, ph) {
    return `<div class="write"><textarea data-note="${id}" placeholder="${esc(ph || 'พิมพ์ที่นี่ ระบบบันทึกให้เองในเครื่องนี้')}">${esc(L.notes[id] || '')}</textarea><div class="saved" data-saved="${id}">${L.notes[id] ? 'บันทึกแล้วในเครื่องนี้' : ''}</div></div>`;
  }
  function doItem(it) {
    if (it.type === 'write') return `<section class="sec"><h2>${esc(it.title)}</h2><p>${md(it.prompt)}</p>${it.hints && it.hints.length ? `<h3>คำถามช่วยคิด</h3><ul>${it.hints.map(h => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}${noteBox(it.id)}</section>`;
    if (it.type === 'mission') return `<section class="sec"><div class="mission-card"><div><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div><a class="btn btn-dark" href="sim.html#m=${it.m}">เปิดระบบจำลอง <span class="circ">→</span></a></div><p class="src">ระบบจำลองเปิดในหน้านี้ มีปุ่มกลับมาที่บทเรียนอยู่ในแผงผู้ช่วยฝึก</p></section>`;
    if (it.type === 'widget') return `<section class="sec"><h2>${esc(it.title)}</h2><p>${esc(it.text)}</p>${widget(it.w)}</section>`;
    if (it.type === 'paper') return `<section class="sec"><h2>${esc(it.title)}</h2>${it.steps.map((s, i) => { const id = 'p' + location.hash + i; return `<label class="check"><input type="checkbox" data-check="${esc(id)}" ${L.notes[id] ? 'checked' : ''}><span>${esc(s)}</span></label>`; }).join('')}</section>`;
    if (it.type === 'note') return `<section class="sec"><div class="callout blue">${esc(it.text)}</div></section>`;
    return '';
  }
  function quizHtml(d, les) {
    if (!les.quiz.length) return '';
    const ans = L.quiz[d] || {}, right = les.quiz.filter((q, i) => ans[i] === q.a).length, all = Object.keys(ans).length === les.quiz.length;
    return `<section class="sec quiz"><h2>แบบทดสอบ ${les.quiz.length} ข้อ</h2><p>เลือกคำตอบแล้วระบบจะบอกเหตุผลทันที ตอบผิดก็เลือกใหม่ได้</p>${les.quiz.map((q, i) => `<div class="q"><p>${i + 1}. ${esc(q.q)}</p>${q.o.map((o, j) => `<button class="opt ${ans[i] === j ? (j === q.a ? 'right' : 'wrong') : ''}" data-quiz="${i}" data-j="${j}">${esc(o)}${ans[i] === j ? (j === q.a ? ' · ถูก' : ' · ยังไม่ใช่') : ''}</button>`).join('')}${ans[i] !== undefined ? `<p class="why">${ans[i] === q.a ? '' : 'คำตอบที่ถูกคือ "' + esc(q.o[q.a]) + '" '}${esc(q.why)}</p>` : ''}</div>`).join('')}${all ? `<div class="callout"><b>ได้ ${right} จาก ${les.quiz.length} ข้อ</b>${right === les.quiz.length ? 'ตอบถูกทุกข้อ' : 'อ่านเหตุผลของข้อที่ผิด แล้วลองอธิบายใหม่ด้วยคำพูดของตัวเอง'}</div>` : ''}</section>`;
  }
  let railOff = false;
  function day(d) {
    const x = PLAN[d - 1]; if (!x) return home();
    const les = lessonOf(x), ph = phaseOf(d);
    const tabs = [['read', 'อ่าน'], ['do', 'ลงมือทำ'], ['review', 'ทบทวน']];
    let main = '';
    if (tab === 'read') main = FIG.dayTop(d) + les.read.map(s => `<section class="sec"><h2>${esc(s.h)}</h2>${s.body.map(b => block(b, s.h)).join('')}${FIG.dayAt(d, s.h)}</section>`).join('') + FIG.dayVid(d);
    if (tab === 'do') main = les.do.map(doItem).join('');
    if (tab === 'review') main = `${quizHtml(d, les)}<section class="sec"><h2>อธิบายด้วยคำพูดของตัวเอง</h2><p>${esc(les.explain)}</p>${noteBox('d' + d + '-explain')}</section>
      <section class="sec"><h2>ผ่านวันนี้เมื่อ</h2><p>${esc(x.pass)}</p><button class="btn ${L.done[d] ? 'btn-ghost' : 'btn-teal'}" data-act="done" data-d="${d}">${L.done[d] ? 'ยกเลิกเครื่องหมายผ่าน' : 'ทำได้แล้ว บันทึกว่าผ่านวันที่ ' + d}</button> ${d < 60 ? `<a class="btn btn-ghost" href="#/day/${d + 1}">ไปวันที่ ${d + 1}</a>` : ''}</section>`;
    return `<div class="crumb"><a href="#/">หน้าแรก</a> / <a href="#/days">Phase ${ph.n}: ${esc(ph.name)}</a> / วันที่ ${d}</div>
    <header class="lesson-head"><div><div class="daynum">วันที่ ${d} จาก 60 ${L.done[d] ? '· ผ่านแล้ว' : ''}</div><h1>${esc(x.t)}</h1><p>${md(les.intro)}</p></div>
      <div class="lesson-nav">${d > 1 ? `<a class="btn btn-ghost" href="#/day/${d - 1}">‹ วันที่ ${d - 1}</a>` : ''}${d < 60 ? `<a class="btn btn-ghost" href="#/day/${d + 1}">วันที่ ${d + 1} ›</a>` : ''}</div></header>
    <div class="tabs" role="tablist">${tabs.map(t => `<button class="tab" role="tab" aria-selected="${tab === t[0]}" data-tab="${t[0]}">${t[1]}<small>${mins[t[0]]} นาที</small></button>`).join('')}<button class="icon-btn rail-tg" data-rail aria-expanded="${!railOff}" aria-label="แถบข้าง" title="แถบข้าง">${FIG.IC.sideR}</button></div>
    <div class="lesson-grid ${railOff ? 'rail-off' : ''}"><div class="lesson-main">${main}</div>
      <aside class="rail">
        <div class="box passbox"><h4>ผ่านวันนี้เมื่อ</h4>${esc(x.pass)}</div>
        ${les.terms.length ? `<div class="box"><h4>คำศัพท์ของวันนี้</h4><ul>${les.terms.map(k => `<li>${md('[[' + k + ']]')} <span style="color:var(--muted)">${esc((term(k) || {}).th || '')}</span></li>`).join('')}</ul></div>` : ''}
        ${x.links.length ? `<div class="box"><h4>บทอ่านทางการ</h4><ul>${x.links.map(l => `<li>${ext(l[0], l[1])}</li>`).join('')}</ul></div>` : ''}
        <div class="box"><h4>แบบฝึกตามคอร์ส</h4>${esc(x.ex)}</div>
        <div class="box note"><h4>บันทึกของฉัน</h4>${noteBox('d' + d + '-note', 'คำใหม่ 3–5 คำ หรือสิ่งที่ยังไม่เข้าใจ')}</div>
      </aside></div>`;
  }

  /* ---------- คำศัพท์และคลังความรู้ ---------- */
  let gcat = 'ทั้งหมด';
  function glossary() {
    const cats = ['ทั้งหมด'].concat([...new Set(GL.map(t => t.cat))]);
    return `<div class="page-head"><h1>คำศัพท์</h1><p>คำเฉพาะ ${GL.length} คำที่เจอในคอร์ส แต่ละคำมีความหมายแบบง่าย ตัวอย่างจาก Smile Shop และลิงก์ไปหน้าทางการที่เกี่ยวข้อง ความหมายเขียนใหม่ให้อ่านง่าย ไม่ได้คัดลอกจากต้นฉบับ</p></div>
    <div class="gl-tools"><input type="search" id="gq" placeholder="ค้นหา เช่น ACD, แถวรอ, wrap-up" aria-label="ค้นหาคำศัพท์">${cats.map(c => `<button class="chip" data-cat="${c}" aria-pressed="${c === gcat}">${c}</button>`).join('')}</div>
    <div class="gl-grid">${GL.map(t => `<article class="gl-card" id="t-${encodeURIComponent(t.k)}" data-cat="${t.cat}" data-text="${esc((t.k + ' ' + t.th + ' ' + t.def).toLowerCase())}"><h3>${esc(t.k)} <span>${esc(t.th)}</span></h3><p>${esc(t.def)}</p><p class="ex">${esc(t.ex)}</p><p class="tag">${esc(t.cat)} · ${ext('หน้าทางการ', t.src)}</p></article>`).join('')}</div>`;
  }
  function gfilter() {
    const q = ($('#gq') || {}).value || '';
    document.querySelectorAll('.gl-card').forEach(c => { c.hidden = !((gcat === 'ทั้งหมด' || c.dataset.cat === gcat) && c.dataset.text.includes(q.trim().toLowerCase())); });
  }
  function know() {
    return `<div class="page-head"><h1>คลังความรู้</h1><p>กติกา ตัวเลข และทางเข้าเมนูที่รวบรวมจาก Genesys Cloud Resource Center ทุกหัวข้อมีลิงก์ที่มา ตรวจเมื่อ ${window.CHECKED} จุดที่ยังยืนยันไม่ได้มีกรอบสีส้มบอกไว้ Genesys ปรับระบบบ่อย ถ้าหน้าจอจริงต่างจากนี้ ให้ยึดหน้าจอจริง</p></div>
    <div class="kn-grid">${window.KNOW.map(k => `<article class="kn-card ${k.wide ? 'wide' : ''}" id="k-${k.id}"><h2>${esc(k.h)}</h2>${k.body.map(b => block(b, k.h)).join('')}</article>`).join('')}</div>`;
  }

  /* ---------- เส้นทางและเหตุการณ์ ---------- */
  let lastRoute = '';
  function render(keepScroll) {
    const h = location.hash.replace(/^#\/?/, ''), p = h.split('/');
    const y = window.scrollY;
    let html, nav = 'home';
    if (p[0] === 'day') { html = day(+p[1]); nav = 'days'; }
    else if (p[0] === 'days') { html = daysPage(); nav = 'days'; }
    else if (p[0] === 'glossary') { html = glossary(); nav = 'glossary'; }
    else if (p[0] === 'know') { html = know(); nav = 'know'; }
    else if (p[0] === 'maps') { html = FIG.maps(); nav = 'maps'; }
    else html = home();
    view.innerHTML = html;
    document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    calcUpdate(); closePop();
    if (keepScroll) window.scrollTo(0, y);
    else if (p[0] === 'glossary' && p[1]) { const el = document.getElementById('t-' + p[1]); if (el) { el.scrollIntoView(); el.style.boxShadow = '0 0 0 2px var(--teal)'; } }
    else window.scrollTo(0, 0);
    document.title = (p[0] === 'day' && PLAN[+p[1] - 1] ? 'วันที่ ' + p[1] + ': ' + PLAN[+p[1] - 1].t + ' · ' : '') + 'ห้องฝึก Genesys Cloud 60 วัน';
  }
  window.addEventListener('hashchange', () => { const r = location.hash.split('/').slice(0, 3).join('/'); if (r !== lastRoute) tab = 'read'; lastRoute = r; render(false); });

  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  function openPop(btn) {
    closePop(); const t = term(btn.dataset.k); if (!t) return;
    pop = document.createElement('div'); pop.className = 'pop'; pop.setAttribute('role', 'tooltip');
    pop.innerHTML = `<b>${esc(t.k)}</b><i>${esc(t.th)}</i><div>${esc(t.def)}</div><div style="margin-top:6px;color:#c9d6da">ตัวอย่าง: ${esc(t.ex)}</div><a href="#/glossary/${encodeURIComponent(t.k)}">เปิดในหน้าคำศัพท์</a>`;
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect(), w = pop.offsetWidth;
    pop.style.left = Math.max(10, Math.min(window.innerWidth - w - 10, r.left)) + window.scrollX + 'px';
    pop.style.top = r.bottom + window.scrollY + 8 + 'px';
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('button, a');
    if (!t) { closePop(); return; }
    if (t.classList.contains('term')) { e.preventDefault(); pop && pop._k === t ? closePop() : (openPop(t), pop && (pop._k = t)); return; }
    if (!t.closest('.pop')) closePop();
    if (t.dataset.rail !== undefined) { railOff = !railOff; $('.lesson-grid').classList.toggle('rail-off', railOff); t.setAttribute('aria-expanded', !railOff); return; }
    if (t.dataset.tab) { tab = t.dataset.tab; render(false); window.scrollTo(0, $('.tabs').offsetTop - 12); return; }
    if (t.dataset.w === 'j') { W.j = +t.dataset.i; return render(true); }
    if (t.dataset.w === 't') { W.t = +t.dataset.i; return render(true); }
    if (t.dataset.quiz !== undefined) { const d = +location.hash.split('/')[2]; (L.quiz[d] = L.quiz[d] || {})[+t.dataset.quiz] = +t.dataset.j; save(); return render(true); }
    if (t.dataset.act === 'done') { const d = +t.dataset.d; L.done[d] ? delete L.done[d] : L.done[d] = Date.now(); save(); return render(true); }
    if (t.dataset.act === 'showmatch') { L.shown.match = !L.shown.match; save(); return render(true); }
    if (t.dataset.cat) { gcat = t.dataset.cat; document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.cat === gcat)); gfilter(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePop(); });
  document.addEventListener('closepop', closePop);
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.note) { L.notes[t.dataset.note] = t.value; save(); const s = $(`[data-saved="${t.dataset.note}"]`); if (s) s.textContent = 'บันทึกแล้วในเครื่องนี้'; }
    if (t.dataset.calc) calcUpdate();
    if (t.id === 'gq') gfilter();
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.match !== undefined) { L.match[t.dataset.match] = t.value; save(); if (L.shown.match) render(true); }
    if (t.dataset.check) { L.notes[t.dataset.check] = t.checked ? 1 : ''; save(); }
    if (t.dataset.lab === 'method') { W.lab.method = t.value; render(true); }
    if (t.dataset.lab === 'need') { W.lab.need[t.value] = t.checked; render(true); }
    if (t.dataset.lab === 'on') { W.lab.on[t.value] = t.checked; render(true); }
  });
  lastRoute = location.hash.split('/').slice(0, 3).join('/');
  render(false);
})();
