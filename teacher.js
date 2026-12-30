const app = $('#app'); $('#demo').hidden = !DEMO;
let pw = sessionStorage.getItem('wmr-pw') || '', data = null, tab = 'results', cid = '', open = {};
const MSG = { BAD_PASSWORD: 'Sai mật khẩu.', SET_PASSWORD: 'Mật khẩu trong Google Apps Script chưa đổi hoặc ngắn hơn 8 ký tự.', TOO_MANY: 'Nhập sai quá nhiều lần. Đợi 5 phút rồi thử lại.', NETWORK: 'Không kết nối được. Kiểm tra mạng hoặc link Apps Script.', DUPLICATE: 'Tên lớp này đã có.', EMPTY: 'Chưa nhập tên.' };
const call = (a, d) => api(a, Object.assign({ password: pw }, d));
const when = t => new Date(t).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
const say = e => MSG[e.code] || 'Có lỗi, thử lại nhé.';
function login(msg) {
  app.innerHTML = `<form class="card" style="max-width:440px;margin:auto"><h2>Đăng nhập</h2><label for="p">Mật khẩu giáo viên</label><input id="p" type="password" autocomplete="current-password"><p class="err" role="alert">${msg || ''}</p><button class="go">Vào</button></form>`;
  $('form').onsubmit = e => { e.preventDefault(); pw = $('#p').value; refresh(); }; $('#p').focus();
}
async function refresh() {
  try { data = await call('results'); data.classes.forEach(readDue); sessionStorage.setItem('wmr-pw', pw); if (!data.classes.some(c => c.id === cid)) cid = (data.classes[0] || {}).id || ''; draw(); }
  catch (e) { if (data && !/PASSWORD|TOO_MANY/.test(e.code)) alertBox(say(e)); else { sessionStorage.removeItem('wmr-pw'); login(say(e)); } }
}
const alertBox = m => { const b = $('#msg'); if (b) b.textContent = m; };
async function act(a, d) { try { const r = await call(a, d); await refresh(); return r; } catch (e) { alertBox(say(e)); } }
// Bấm 2 lần mới xoá
const twice = (b, f) => { const label = b.textContent; let armed = false; b.onclick = () => { if (armed) return f(); armed = true; b.textContent = 'Bấm lần nữa để xoá'; setTimeout(() => { armed = false; if (!b.disabled) b.textContent = label; }, 4000); }; };
// Xoá kết quả: bỏ học sinh cũ rồi thêm lại đúng tên đó, nên bắt đầu lại từ 0 lần
async function clearResults(classId, s, b) {
  if (b.disabled) return;
  b.disabled = true; b.textContent = 'Đang xoá…'; let gone = false;
  try { await call('remove', { kind: 'student', id: s.id }); gone = true; await call('addStudents', { classId, names: [s.name] }); await refresh(); }
  catch (e) { const m = say(e); await refresh(); alertBox(gone ? `Đã xoá kết quả nhưng chưa thêm lại được tên “${s.name}”. Vào tab “Lớp và học sinh” để thêm lại tên này.` : m); }
}
function draw() {
  const c = data.classes.find(c => c.id === cid), T = [['results', 'Kết quả'], ['classes', 'Lớp và học sinh'], ['settings', 'Yêu cầu']];
  app.innerHTML = `<div class="row tabs" style="margin-bottom:16px">${T.map(([k, n]) => `<button data-t="${k}" aria-pressed="${tab === k}">${n}</button>`).join('')}<span style="flex:1"></span><button class="small" id="re">↻ Tải lại</button><button class="small" id="outb">Thoát</button></div><p id="msg" class="err" role="alert"></p>
  ${tab !== 'settings' && data.classes.length ? `<label for="c">Lớp</label><select id="c" style="max-width:360px;margin-bottom:16px">${data.classes.map(x => `<option value="${esc(x.id)}" ${x.id === cid ? 'selected' : ''}>${esc(x.name)} (${x.students.length})</option>`).join('')}</select>` : ''}<div id="v"></div>`;
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
  $('#re').onclick = refresh; $('#outb').onclick = () => { pw = ''; data = null; sessionStorage.removeItem('wmr-pw'); login(); };
  if ($('#c')) $('#c').onchange = e => { cid = e.target.value; draw(); };
  ({ results: vResults, classes: vClasses, settings: vSettings })[tab](c);
}
function vResults(c) {
  if (!c) { $('#v').innerHTML = '<div class="card">Chưa có lớp nào. Vào tab “Lớp và học sinh” để tạo lớp.</div>'; return; }
  const s = data.settings, miss = {}; let n = 0;
  c.students.forEach(x => x.attempts.forEach(a => { if (a.status === 'done') { n++; a.wrong.forEach(w => miss[w] = (miss[w] || 0) + 1); } }));
  const top = Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 5), qs = QUIZ.parts.flatMap(p => p.qs);
  $('#v').innerHTML = `<div class="card"><p>Yêu cầu: làm ít nhất <b>${s.minAttempts}</b> lần, ${s.mode === 'each' ? `có ${s.minAttempts} lần` : 'có ít nhất 1 lần'} đạt từ <b>${s.passScore}/${NQ}</b>. Đã hoàn thành: <b>${c.students.filter(x => x.summary.complete).length}/${c.students.length}</b> học sinh.</p>${c.due ? dueBox(c.due) : '<p class="muted">Lớp này chưa có deadline. Đặt ở tab “Yêu cầu”.</p>'}<p class="muted">Số câu 1–50: Round 1 là câu 1–10, Round 2 là 11–20, Round 3 là 21–30, Round 4 là 31–40, Round 5 là 41–50.</p>
  <div class="scroll"><table><thead><tr><th>Học sinh</th><th>Trạng thái</th><th>Số lần làm</th><th>Lần đạt</th><th>Cao nhất</th><th>Tổng thời gian</th><th></th></tr></thead><tbody>${c.students.map(x => {
    const d = x.attempts.filter(a => a.status === 'done'), y = x.summary, late = c.due && !y.complete && Date.now() > c.due;
    return `<tr><td>${heroImg(x.hero, 'mini')}<b>${esc(x.name)}</b></td><td><span class="tag ${y.complete ? 'ok' : d.length ? '' : 'no'}">${y.complete ? '✓ Hoàn thành' : d.length ? 'Cần làm lại' : x.attempts.length ? 'Đang làm dở' : 'Chưa làm'}</span>${late ? ' <span class="tag no">Quá hạn</span>' : ''}</td><td>${d.length}</td><td>${y.passed}</td><td>${d.length ? y.best : '–'}</td><td>${d.length ? mmss(d.reduce((t, a) => t + a.seconds, 0)) : '–'}</td><td>${x.attempts.length ? `<button class="small" data-s="${esc(x.id)}" aria-expanded="${!!open[x.id]}">${open[x.id] ? 'Ẩn' : 'Xem từng lần'}</button> <button class="small" data-x="${esc(x.id)}">Xoá kết quả</button>` : ''}</td></tr>` +
    (open[x.id] ? `<tr><td colspan="7"><table><tr><th>Lần</th><th>Bắt đầu</th><th>Số câu đúng</th><th>Thời gian làm</th><th>Câu sai (1–50)</th><th></th></tr>${x.attempts.map((a, i) => `<tr><td>${i + 1}</td><td>${when(a.startedAt)}</td>${a.status === 'done' ? `<td><b>${a.score}/${a.total}</b>${c.due && Date.parse(a.finishedAt) > c.due ? ' <span class="tag no">Nộp muộn</span>' : ''}</td><td>${mmss(a.seconds)}</td><td>${a.wrong.join(', ') || 'Không có'}</td><td>${a.wrong.length ? `<button class="small" data-a="${esc(a.id)}" data-w="${a.wrong.join(' ')}">Bài làm</button>` : ''}</td>` : '<td colspan="4" class="muted">Chưa làm xong</td>'}</tr>`).join('')}</table><div id="ans-${esc(x.id)}"></div></td></tr>` : ''); }).join('')}</tbody></table></div></div>
  ${top.length ? `<div class="card"><h3>Câu lớp hay sai nhất</h3><ul>${top.map(([q, k]) => `<li><b>Câu ${q}</b> (sai ${k}/${n} lượt): ${esc(qs[q - 1].q.split('\n').slice(-1)[0])}</li>`).join('')}</ul></div>` : ''}`;
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { open[b.dataset.s] = !open[b.dataset.s]; draw(); });
  app.querySelectorAll('[data-x]').forEach(b => twice(b, () => clearResults(c.id, c.students.find(x => x.id === b.dataset.x), b)));
  app.querySelectorAll('[data-a]').forEach(b => b.onclick = async () => {
    const box = b.closest('td[colspan]').querySelector('[id^=ans-]');
    try { const r = await call('answers', { attemptId: b.dataset.a }); box.innerHTML = '<ul>' + b.dataset.w.split(' ').map(w => { const q = qs[w - 1]; return `<li><b>Câu ${w}</b>: trả lời “${esc(r.answers[w - 1] || '')}” → đáp án “${esc(q.k === 'M' ? q.o[q.a] : q.acc[0])}”</li>`; }).join('') + '</ul>'; } catch (e) { alertBox(say(e)); }
  });
}
const taken = (n, id) => data.classes.some(c => c.id !== id && c.name.toLowerCase() === n.trim().toLowerCase());
function vClasses(c) {
  $('#v').innerHTML = `<form class="card" id="nc"><h3>Tạo lớp mới</h3><label for="cn">Tên lớp</label><div class="row"><input id="cn" maxlength="35" style="max-width:360px"><button class="go">Tạo lớp</button></div></form>
  ${c ? `<div class="card"><div class="row"><h3 style="margin:0">${esc(c.name)}</h3><span style="flex:1"></span><button class="small" id="rc">Đổi tên lớp</button><button class="small" id="dc">Xoá lớp</button></div><div id="edit"></div>
  <form id="as"><label for="sn">Thêm học sinh (mỗi dòng một tên)</label><textarea id="sn" rows="5"></textarea><button class="go" style="margin-top:10px">Thêm vào lớp</button></form>
  <table style="margin-top:16px">${c.students.map((s, i) => `<tr><td>${i + 1}</td><td><input aria-label="Tên học sinh ${i + 1}" data-n="${esc(s.id)}" value="${esc(s.name)}" maxlength="60"></td><td><button class="small" data-d="${esc(s.id)}">Xoá</button></td></tr>`).join('')}</table><p class="muted">Sửa tên trong ô rồi bấm ra ngoài để lưu. Lớp hoặc học sinh đã xoá vẫn còn kết quả cũ trong nơi lưu.</p></div>` : ''}`;
  $('#nc').onsubmit = async e => { e.preventDefault(); if (taken($('#cn').value)) return alertBox('Đã có lớp tên này.'); const r = await act('saveClass', { name: $('#cn').value }); if (r) { cid = r.id; draw(); } };
  if (!c) return;
  $('#as').onsubmit = e => { e.preventDefault(); act('addStudents', { classId: c.id, names: $('#sn').value.split('\n') }); };
  $('#rc').onclick = () => { $('#edit').innerHTML = `<form class="row" style="margin-top:12px"><input aria-label="Tên mới" value="${esc(c.name)}" maxlength="35" style="max-width:300px"><button class="go">Lưu</button></form>`; $('#edit form').onsubmit = e => { e.preventDefault(); const n = $('#edit input').value; if (!n.trim()) return; if (taken(n, c.id)) return alertBox('Đã có lớp tên này.'); act('saveClass', { id: c.id, name: withDue(n, c.dueDay, c.dueTime) }); }; };
  twice($('#dc'), () => act('remove', { kind: 'class', id: c.id }));
  app.querySelectorAll('[data-d]').forEach(b => twice(b, () => act('remove', { kind: 'student', id: b.dataset.d })));
  app.querySelectorAll('[data-n]').forEach(i => i.onchange = () => act('renameStudent', { id: i.dataset.n, name: i.value }));
}
function vSettings() {
  const s = data.settings;
  $('#v').innerHTML = `<form class="card" style="max-width:560px"><h3>Yêu cầu hoàn thành</h3><label for="m">Số lần làm tối thiểu</label><input id="m" type="number" min="1" max="20" value="${s.minAttempts}"><label for="k">Số câu đúng tối thiểu (trên ${NQ})</label><input id="k" type="number" min="${SV > 1 ? 1 : PASS_SHIFT + 1}" max="${SV > 1 ? NQ : Math.min(NQ, SRV + PASS_SHIFT)}" value="${s.passScore}">
  <label for="o">Cách tính đạt</label><select id="o"><option value="each">Đủ số lần làm ở trên, mỗi lần đều đạt điểm tối thiểu</option><option value="best">Làm đủ số lần, chỉ cần 1 lần đạt điểm tối thiểu</option></select><button class="go" style="margin-top:16px">Lưu</button> <span id="ok"></span></form>
  <div class="card" style="max-width:760px"><h3>Deadline của từng lớp</h3><p class="muted">Giờ Việt Nam. Học sinh thấy đồng hồ đếm ngược khi chọn lớp. Quá hạn vẫn làm được, nhưng bài sẽ có nhãn “Nộp muộn”.</p>
  ${data.classes.map(c => `<form class="dl" data-c="${esc(c.id)}"><h4>${esc(c.name)}</h4><div class="row"><input type="date" aria-label="Ngày hết hạn ${esc(c.name)}" value="${c.dueDay}" required><input type="time" aria-label="Giờ hết hạn ${esc(c.name)}" value="${c.dueTime || '23:59'}" required><button class="go">Lưu deadline</button>${c.due ? '<button type="button" class="small" data-off>Bỏ deadline</button>' : ''}</div>${dueBox(c.due)}</form>`).join('') || '<p>Chưa có lớp nào.</p>'}</div>`;
  app.querySelectorAll('.dl').forEach(f => {
    const c = data.classes.find(c => c.id === f.dataset.c), put = (d, h) => act('saveClass', { id: c.id, name: withDue(c.name, d, h) });
    f.onsubmit = e => { e.preventDefault(); f.querySelector('button').disabled = true; put(f.querySelector('[type=date]').value, f.querySelector('[type=time]').value).then(r => { if (!r) f.querySelector('button').disabled = false; }); };
    if (f.querySelector('[data-off]')) f.querySelector('[data-off]').onclick = () => put('');
  });
  $('#o').value = s.mode;
  $('#v form:not(.dl)').onsubmit = async e => { e.preventDefault(); if (await act('saveSettings', { minAttempts: $('#m').value, passScore: $('#k').value, mode: $('#o').value })) $('#ok').textContent = '✓ Đã lưu'; };
}
pw ? refresh() : login();
