// Hạn nộp của từng lớp. Lưu ngay trong tên lớp ở Google Sheet: "CB56 [hạn 2027-01-05 21:00]" (giờ Việt Nam),
// nên không phải cài lại Apps Script. Trang web tự tách phần này ra khỏi tên lớp.
const DUE_RE = /\s*\[hạn (\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})\]\s*$/;
function readDue(c) {
  const m = String(c.name).normalize('NFC').match(DUE_RE), t = m ? Date.parse(`${m[1]}T${m[2]}:00+07:00`) : NaN;
  c.name = String(c.name).normalize('NFC').replace(DUE_RE, ''); c.due = isNaN(t) ? 0 : t; c.dueDay = c.due ? m[1] : ''; c.dueTime = c.due ? m[2] : '';
  return c;
}
const withDue = (name, day, time) => name.trim() + (day ? ` [hạn ${day} ${time || '23:59'}]` : '');
const dueText = t => { const f = o => new Intl.DateTimeFormat('vi-VN', Object.assign({ timeZone: 'Asia/Ho_Chi_Minh' }, o)).format(t); return `${f({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })}, ${f({ weekday: 'long' })} ${f({ day: '2-digit', month: '2-digit', year: 'numeric' })}`; };
function leftText(t) {
  const m = Math.ceil((t - Date.now()) / 60000); if (m <= 0) return 'Đã hết hạn';
  const d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
  return 'Còn ' + (d ? `${d} ngày${h ? ` ${h} giờ` : ''}` : h ? `${h} giờ ${m % 60} phút` : `${m} phút`);
}
const dueInner = t => { const over = t <= Date.now(); return `<b class="cd">⏳ ${leftText(t)}</b><span>Hạn nộp: <b>${dueText(t)}</b></span>${over ? '<span>Bài làm từ bây giờ sẽ được ghi là nộp muộn.</span>' : ''}`; };
const dueCls = t => 'due' + (t - Date.now() < 864e5 ? ' hot' : '');
const dueBox = t => t ? `<div class="${dueCls(t)}" lang="vi" data-due="${t}">${dueInner(t)}</div>` : '';
setInterval(() => document.querySelectorAll('[data-due]').forEach(e => { const t = +e.dataset.due; e.className = dueCls(t); e.innerHTML = dueInner(t); }), 20000);
