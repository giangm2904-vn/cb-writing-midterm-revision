const QS = QUIZ.parts.flatMap(p => p.qs.map(q => Object.assign({ part: p.title }, q)));
let shownAt = 0;
$('#demo').hidden = !DEMO;

// ---- Chấm câu tự luận ----
function norm(s, keepComma) {
  s = String(s).normalize('NFC').toLowerCase().replace(/[‘’ʼ`´]/g, "'").replace(/[\u200b\ufeff]/g, '').replace(/\s+/g, ' ').replace(/\s+([%,.!?])/g, '$1').trim().replace(/[.!?\s]+$/, '');
  return keepComma ? s.replace(/,\s*/g, ', ') : s.replace(/,/g, ' ').replace(/\s+/g, ' ');
}
const isRight = (q, a) => q.k === 'M' ? a === q.a : q.acc.some(x => norm(x, q.comma) === norm(a, q.comma));
const ansText = (q, a) => q.k === 'M' ? q.o[a] : a;

// ---- Đồng hồ: chỉ tính lúc trang đang mở ----
function tick() {
  if (run && playing && !run.over && !document.hidden) { const now = Date.now(); if (shownAt) run.ms += Math.min(now - shownAt, 5000); shownAt = now; save('run', run); const c = $('#clock'); if (c) c.textContent = '⏱ ' + mmss(run.ms / 1000); }
  else shownAt = 0;
}
setInterval(tick, 1000); document.addEventListener('visibilitychange', () => { shownAt = 0; });

// ---- Gửi kết quả, tự gửi lại khi mất mạng ----
let sending = false;
async function flush() {
  if (sending) return !(load('queue') || []).length; sending = true;
  try {
    let q; while ((q = load('queue') || []).length) {
      try { await api('submit', q[0]); }
      catch (e) { if (e.code === 'NETWORK' || e.code === 'SERVER') return false; }
      save('queue', (load('queue') || []).slice(1));
    }
    return true;
  } finally { sending = false; }
}
window.addEventListener('online', flush); setInterval(() => { if ((load('queue') || []).length) flush(); }, 20000);

const rule = s => `Do the test at least ${s.minAttempts} times. Get ${s.passScore}/${NQ} or more ${s.mode === 'each' ? `in ${s.minAttempts} of your attempts` : 'at least once'}.`;

async function home() {
  tick(); playing = false; run = null; $('#who').textContent = ''; app.innerHTML = '<p>Loading…</p>';
  try { roster = await api('roster'); roster.classes.forEach(readDue); } catch (e) { app.innerHTML = `<div class="card"><p class="err">Cannot connect. Check your internet.</p><button class="go" onclick="home()">Try again</button></div>`; return; }
  flush();
  const last = load('last') || {};
  app.innerHTML = `<div class="banner"><h1>Ready for an adventure?</h1></div><div class="card"><p>${NQ} questions in 5 short rounds. ${rule(roster.settings)}</p>
  <div id="due"></div><label for="cls">Your class</label><select id="cls"><option value="">Choose your class</option>${roster.classes.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select>
  <label for="stu">Your name</label><select id="stu" disabled></select><div id="info" aria-live="polite"></div></div>`;
  const cls = $('#cls'), stu = $('#stu');
  const fill = () => { const c = roster.classes.find(c => c.id === cls.value); $('#due').innerHTML = dueBox(c && c.due); stu.disabled = !c; stu.innerHTML = '<option value="">Choose your name</option>' + (c ? c.students.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('') : ''); info(); };
  cls.onchange = fill; stu.onchange = info;
  if (roster.classes.some(c => c.id === last.c)) cls.value = last.c;
  fill();
  if ([...stu.options].some(o => o.value === last.s) && last.s) { stu.value = last.s; info(); }
}
async function info() {
  const box = $('#info'), id = $('#stu').value; if (!id) { box.innerHTML = ''; return; }
  save('last', { c: $('#cls').value, s: id }); box.innerHTML = '<p>Loading…</p>';
  let me; try { await flush(); me = await api('me', { studentId: id }); } catch (e) { box.innerHTML = '<p class="err">Cannot load your results. Choose your name again.</p>'; return; }
  if (!$('#stu') || $('#stu').value !== id) return;
  const old = load('run'), open = old && old.studentId === id && !old.over && old.order.length === NQ && old.v === 5, h = heroOf(id);
  box.innerHTML = `${h ? `<div class="myhero">${heroImg(h)}<span>Your hero: <b>${heroName(h)}</b></span><button class="small" id="ch">Change hero</button></div>` : ''}<p style="margin-top:18px">${status(me)}</p>${redo(me)}${history(me.attempts)}<div class="row" style="margin-top:16px">
  ${open ? `<button class="go" id="cont">Continue (Round ${Math.floor(old.i / PER) + 1})</button><button id="new">Start again</button>` : `<button class="go" id="new">${me.summary.attempts && !me.summary.complete ? 'Làm lại bài' : h ? 'Start the adventure' : 'Choose your hero'}</button>`}</div>`;
  if (h) $('#ch').onclick = () => pickHero(id, home);
  if (open) $('#cont').onclick = () => { const go = () => { run = old; mapView(); }; h ? go() : pickHero(id, go); };
  $('#new').onclick = () => { const c = $('#cls').value; h ? begin(c, id) : pickHero(id, () => begin(c, id)); };
}
const status = m => m.summary.complete ? `<span class="tag ok">✓ Completed</span> Well done! You can still practise.` : `<span class="tag">Attempts: ${m.summary.attempts}/${m.settings.minAttempts}</span> <span class="tag">${m.settings.passScore}+ scores: ${m.summary.passed}/${m.settings.mode === 'each' ? m.settings.minAttempts : 1}</span>`;
// Số lần còn phải làm để hoàn thành
const left = m => { const s = m.settings, y = m.summary; return Math.max(1, s.minAttempts - y.attempts, s.mode === 'each' ? s.minAttempts - y.passed : 0); };
const redo = (m, score) => {
  if (m.summary.complete || !m.summary.attempts) return '';
  const s = m.settings, low = score !== undefined && score < s.passScore;
  const need = s.mode === 'each' ? `Em cần thêm ${left(m)} lần đạt từ ${s.passScore}/${NQ} câu.` : `Em cần làm thêm ít nhất ${left(m)} lần${m.summary.passed ? '' : ` và đạt từ ${s.passScore}/${NQ} câu`}.`;
  return `<div class="must" lang="vi"><b>${low ? `Lần này em được ${score}/${NQ}, chưa đạt ${s.passScore}/${NQ}. Em phải làm lại bài.` : 'Em chưa hoàn thành. Em phải làm lại bài.'}</b><br>${need}</div>`;
};
const history = a => a.length ? `<div class="scroll"><table><tr><th>Attempt</th><th>Date</th><th>Score</th><th>Time</th></tr>${a.map((x, i) => `<tr><td>${i + 1}</td><td>${new Date(x.finishedAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</td><td><b>${x.score}/${x.total}</b></td><td>${mmss(x.seconds)}</td></tr>`).join('')}</table></div>` : '';
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function begin(cid, sid) {
  const s = findStu(sid).s;
  run = { v: 5, attemptId: 'a' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10), studentId: s.id, name: s.name, i: 0, ms: 0, ans: [], ok: [], order: QS.map(q => q.k === 'M' ? (q.fix ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3])) : 0) };
  save('run', run); api('start', { attemptId: run.attemptId, studentId: s.id, total: NQ }).catch(() => {});
  mapView();
}
function quiz(moved) {
  const i = run.i, q = QS[i], checked = run.ok.length > i, rn = Math.floor(i / PER); tick(); playing = true; $('#who').textContent = run.name;
  const [first, ...rest] = q.q.split('\n');
  const text = esc(q.q).replace(/\b([a-z])((?: _)+)/g, m => m.replace(/ /g, '\u00a0'));
  app.innerHTML = `<div class="row"><span class="part">Round ${rn + 1}: ${esc(q.part)}</span><span style="flex:1"></span><span id="clock">⏱ ${mmss(run.ms / 1000)}</span><b>${i % PER + 1}/${PER}</b></div>${trail(i)}
  <div class="card">${q.chart ? chartSVG(QUIZ.charts[q.chart]) : ''}<p class="q" id="q">${text}</p><form id="f">${q.k === 'M'
    ? `<div class="opts" role="group" aria-labelledby="q">${run.order[i].map((o, k) => `<button type="button" class="opt" data-o="${o}" aria-pressed="false"><b>${'ABCD'[k]}</b><span>${esc(q.o[o])}</span></button>`).join('')}</div>`
    : `<${q.k === 'S' ? 'textarea rows="2"' : 'input'} id="a" aria-labelledby="q" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="300" placeholder="Type your answer">${q.k === 'S' ? '</textarea>' : ''}`}
  <div id="note" aria-live="polite"></div><div class="row" style="margin-top:16px"><button class="go" id="btn" disabled>Check</button></div></form></div>`;
  if (moved) { const w = app.querySelector('.road .walker'), to = w.style.left; w.style.left = parseFloat(to) - 10 + '%'; runTo(w, { left: to }, 900); }
  let pick = null; const btn = $('#btn'), a = $('#a');
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => { pick = +b.dataset.o; app.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x === b)); btn.disabled = false; });
  if (a) { a.oninput = () => { btn.disabled = !a.value.trim(); }; a.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (!btn.disabled) btn.click(); } }; if (!checked) a.focus({ preventScroll: true }); }
  $('#f').onsubmit = e => {
    e.preventDefault();
    if (run.ok.length > i) { next(); return; }
    const v = a ? a.value.trim() : pick; if (v === null || v === '') return;
    run.ans[i] = v; run.ok[i] = isRight(q, v); save('run', run); reveal(q, v, run.ok[i]); trailMark(i, run.ok[i], true);
  };
  if (checked) { if (a) a.value = run.ans[i]; reveal(q, run.ans[i], run.ok[i]); }
  scrollTo(0, 0);
}
function explain(q, v, ok) {
  let h = `<p><b>${ok ? '✓ Đúng rồi!' : '✗ Chưa đúng.'}</b></p>`;
  if (!ok) h += `<p>Đáp án: <b>${esc(q.k === 'M' ? q.o[q.a] : q.acc[0])}</b></p>`;
  h += `<p><b>Vì sao?</b> ${esc(q.why)}</p>`;
  if (q.k === 'M') { const no = Object.entries(q.no); if (no.length) h += `<p><b>Vì sao các đáp án khác sai?</b></p><ul>${no.map(([k, t]) => `<li>${+k === v ? '<b>(Em đã chọn)</b> ' : ''}<i>${esc(q.o[k])}</i><br>→ ${esc(t)}</li>`).join('')}</ul>`; }
  else { if (q.tip) h += `<p><b>Lưu ý:</b> ${esc(q.tip)}</p>`; if (q.k === 'S' && q.acc.length > 1) h += `<p><b>Cách viết khác cũng đúng:</b></p><ul>${q.acc.filter(x => norm(x, 1) !== norm(ok ? v : q.acc[0], 1)).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; }
  if (!ok) h += `<p class="redo">📖 Em cần xem lại ${esc(QUIZ.review[q.src])}.</p>`;
  return `<div lang="vi">${h}</div>`;
}
function reveal(q, v, ok) {
  app.querySelectorAll('.opt').forEach(b => { const o = +b.dataset.o; b.disabled = true; if (o === q.a) b.classList.add('right'); else if (o === v) b.classList.add('wrong'); });
  if ($('#a')) $('#a').readOnly = true;
  $('#note').innerHTML = `<div class="note ${ok ? 'ok' : 'no'}">${explain(q, v, ok)}</div>`;
  const b = $('#btn'); b.disabled = false; b.textContent = run.i === QS.length - 1 ? 'See my result' : run.i % PER === PER - 1 ? 'Finish the round' : 'Next'; b.focus({ preventScroll: true });
  $('#note').scrollIntoView({ block: 'nearest' });
}
function next() { if (run.i < QS.length - 1) { run.i++; save('run', run); run.i % PER ? quiz(true) : roundEnd(run.i / PER - 1); } else finish(); }
async function finish() {
  tick(); playing = false; run.over = true; const r = run, hh = heroOf(r.studentId); save('run', null); SFX.win();
  const wrong = QS.filter((q, i) => !r.ok[i]).map(q => q.n), score = NQ - wrong.length;
  save('queue', (load('queue') || []).concat({ attemptId: r.attemptId, studentId: r.studentId, seconds: Math.round(r.ms / 1000), wrong, answers: QS.map((q, i) => ansText(q, r.ans[i])), ...(SV > 1 ? { total: NQ } : {}) }));
  const by = {}; QS.forEach((q, i) => { if (!r.ok[i]) (by[q.src] = by[q.src] || []).push(q.n); });
  const todo = Object.entries(by).map(([k, n]) => `<li><b>Em cần xem lại ${esc(QUIZ.review[k])}</b><br>Sai: ${n.map(place).join(', ')}</li>`).join('');
  const parts = QUIZ.parts.map((p, k) => `<tr><td>${LANDS[k].badge} Round ${k + 1}: ${esc(p.title)}</td><td><b>${got(r, k)}/${PER}</b></td><td>${starText(stars(got(r, k)))}</td></tr>`).join('');
  app.innerHTML = `<div class="card res">${heroImg(hh, 'xl', 'win')}<div><p class="part">Adventure complete!</p><h2>${esc(r.name)}</h2><div class="big">${score}/${NQ}</div><p>Time: <b>${mmss(r.ms / 1000)}</b></p><div id="sent" aria-live="polite"><p>Saving your result…</p></div>${dueBox(((roster.classes.find(c => c.students.some(s => s.id === r.studentId)) || {}).due))}<div class="row"><button class="go" id="back" onclick="home()">Back to start</button></div></div></div>
  ${todo ? `<div class="card" lang="vi"><h2>📖 Cần ôn lại trước khi làm lần sau</h2><ul>${todo}</ul></div>` : ''}<div class="card"><h2>Your 5 rounds</h2><table>${parts}</table></div>
  ${wrong.length ? `<div class="card"><h2>Review your mistakes</h2>${QS.map((q, i) => r.ok[i] ? '' : `<details><summary><b>Round ${Math.floor(i / PER) + 1}, question ${i % PER + 1}</b></summary>${q.chart ? chartSVG(QUIZ.charts[q.chart]) : ''}<p class="q">${esc(q.q)}</p><p>Your answer: <b>${esc(ansText(q, r.ans[i]))}</b></p><div class="note no">${explain(q, r.ans[i], false)}</div></details>`).join('')}</div>` : ''}`;
  scrollTo(0, 0);
  const show = async () => {
    const box = $('#sent'); if (!box) return;
    if (!(await flush())) { box.innerHTML = '<p class="err">Not saved yet. Keep this page open and check your internet.</p><button id="again">Save again</button>'; $('#again').onclick = show; return; }
    try { const m = await api('me', { studentId: r.studentId }); box.innerHTML = `<p>✓ Saved. ${status(m)}</p>${redo(m, score)}`; const b = $('#back'); if (b && !m.summary.complete) b.textContent = 'Làm lại bài'; }
    catch (e) { box.innerHTML = e.code === 'NO_STUDENT' ? '<p class="err">Your name is not on the list now. Tell your teacher.</p>' : '<p>✓ Saved.</p>'; }
  };
  show();
}
home();
