// Nơi lưu (Apps Script) được viết cho bài 40 câu. File này để bài có thể dài tới 50 câu mà không phải cài lại Apps Script:
// - câu sai từ 41 trở đi được ghi vào mã lần làm: "<mã>-t50-43-47" = bài 50 câu, sai thêm câu 43 và 47;
// - câu trả lời từ 41 trở đi ghi nối vào câu 1–10 bằng dấu " ¦¦ ";
// - số câu cần đạt = số lưu trong Sheet + PASS_SHIFT (Sheet lưu 35 nghĩa là 42/50).
// Vì vậy cột điểm trong Google Sheet chỉ đếm 40 câu đầu. Trang giáo viên và trang học sinh mới hiện điểm đủ.
const NQ = QUIZ.parts.reduce((n, p) => n + p.qs.length, 0), SRV = 40, PASS_SHIFT = 7, SEP = ' ¦¦ ';
const parseId = id => { const m = String(id).match(/^(.+)-t(\d+)((?:-\d+)*)$/); return m ? { base: m[1], total: +m[2], extra: m[3].split('-').filter(Boolean).map(Number) } : { base: id, total: SRV, extra: [] }; };
function packSubmit(d) {
  const total = d.answers.length; if (d.total || total <= SRV) return d;
  const a = d.answers.map(x => String(x).replace(/¦/g, ' ').slice(0, 145));
  return Object.assign({}, d, { attemptId: [d.attemptId, 't' + total].concat(d.wrong.filter(n => n > SRV)).join('-'), wrong: d.wrong.filter(n => n <= SRV), answers: a.slice(0, SRV).map((x, i) => i + SRV < total ? x + SEP + a[i + SRV] : x) });
}
const needOf = (a, s) => a.total === NQ ? s.passScore : Math.ceil(s.passScore * a.total / NQ);
function unpackList(list, s) {
  const x = list.map(a => { const p = parseId(a.id); if (p.total === SRV && a.total) p.total = a.total; return Object.assign({}, a, p); }), start = {};
  x.forEach(a => { if (a.status !== 'done') start[a.base] = a.startedAt; });
  const done = new Set(x.filter(a => a.status === 'done').map(a => a.base));
  const attempts = x.filter(a => a.status === 'done' || !done.has(a.base)).map(a => {
    if (a.status !== 'done') return a;
    const wrong = a.wrong.concat(a.extra), score = a.total - wrong.length;
    return Object.assign(a, { wrong, score, startedAt: start[a.base] || a.startedAt, passed: score >= needOf({ total: a.total }, s) });
  });
  const d = attempts.filter(a => a.status === 'done'), passed = d.filter(a => a.passed).length;
  const top = d.slice().sort((p, q) => q.score / q.total - p.score / p.total)[0];
  return { attempts, summary: { attempts: d.length, passed, best: top ? `${top.score}/${top.total}` : '', complete: d.length >= s.minAttempts && passed >= (s.mode === 'each' ? s.minAttempts : 1) } };
}
const outSettings = s => { SV = s.v || 1; return Object.assign({}, s, { passScore: Math.min(NQ, s.passScore + (SV > 1 ? 0 : PASS_SHIFT)) }); };
let SV = 1; // bản Apps Script đang chạy: 1 = cũ, 2 = có nhân vật và nhận đủ 50 câu
const rawApi = window.api;
window.api = async (action, data) => {
  if (action === 'submit') data = packSubmit(data);
  if (action === 'saveSettings') data = Object.assign({}, data, { passScore: Number(data.passScore) - (SV > 1 ? 0 : PASS_SHIFT) });
  const r = await rawApi(action, data);
  if (r.settings) r.settings = outSettings(r.settings);
  if (action === 'me') Object.assign(r, unpackList(r.attempts, r.settings));
  if (action === 'results') r.classes.forEach(c => c.students.forEach(s => Object.assign(s, unpackList(s.attempts, r.settings))));
  if (action === 'answers' && parseId(data.attemptId).total > SRV) { const p = r.answers.map(x => String(x).split(SEP.trim()).map(y => y.trim())); r.answers = p.map(x => x[0]).concat(p.filter(x => x.length > 1).map(x => x[1])); }
  return r;
};
