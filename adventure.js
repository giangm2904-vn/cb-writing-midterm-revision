// Phần adventure: chọn nhân vật, bản đồ 5 round, đường đi trong round, màn hình qua round, âm thanh
const KEY = DEMO ? 'wmr-demo-' : 'wmr-', app = $('#app');
const load = k => JSON.parse(localStorage.getItem(KEY + k) || 'null'), save = (k, v) => localStorage.setItem(KEY + k, JSON.stringify(v));
let roster, run = null;
const PER = 10, LANDS = [
  { land: 'Golden Peaks', badge: '🏔️', item: 'Peak Badge', go: 'Climb the mountain. Watch the numbers go up and down!' },
  { land: 'Twin Bridges', badge: '🌉', item: 'Bridge Badge', go: 'Cross the valley. Build strong sentences like strong bridges!' },
  { land: 'Storm Forest', badge: '💎', item: 'Crystal Badge', go: 'Find out what causes the storm, and what happens next!' },
  { land: 'Lantern Bay', badge: '⛵', item: 'Harbour Badge', go: 'Too many tourists! Help the town find solutions.' },
  { land: 'Ice Cream Factory', badge: '🍦', item: 'Ice Cream Badge', go: 'Follow every step of the process to the finish!' }];
const SPOT = [[10, 66], [30, 76], [50, 67], [70, 76], [90, 66]]; // vị trí 5 điểm dừng trên bản đồ (%)
const stars = n => n >= 9 ? 3 : n >= 7 ? 2 : n >= 4 ? 1 : 0, starText = n => `<span class="st" role="img" aria-label="${n} of 3 stars">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;
const got = (r, k) => r.ok.slice(k * PER, k * PER + PER).filter(Boolean).length;
const place = n => `Round ${Math.floor((n - 1) / PER) + 1} câu ${(n - 1) % PER + 1}`; // số câu 1–50 -> round và câu
const roundsDone = r => Math.floor(r.ok.length / PER);
let playing = false;

// ---- Âm thanh ----
let ac = null; const muted = () => load('mute') === 1;
function tune(notes, type) {
  if (muted()) return;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); notes.forEach(([f, t, d]) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = type || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.14, s); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d); }); } catch (e) {}
}
const SFX = { ok: () => tune([[660, 0, .14], [990, .1, .25]]), no: () => tune([[260, 0, .18], [200, .14, .28]]), win: () => tune([[523, 0, .2], [659, .13, .2], [784, .26, .2], [1047, .39, .5]]), pick: () => tune([[520, 0, .09]]) };
const soundBtn = () => { const b = $('#snd'); b.textContent = muted() ? '🔇' : '🔊'; b.setAttribute('aria-label', muted() ? 'Turn sound on' : 'Turn sound off'); };
$('#snd').onclick = () => { save('mute', muted() ? 0 : 1); soundBtn(); SFX.pick(); }; soundBtn();

// ---- Nhân vật ----
const findStu = id => { for (const c of roster.classes) { const s = c.students.find(s => s.id === id); if (s) return { c, s }; } return null; };
const heroOf = id => { const f = findStu(id); return (SV > 1 ? f && f.s.hero : load('hero-' + id)) || ''; };
function pickHero(id, then) {
  tick(); playing = false;
  const { c, s } = findStu(id), by = {}; let pick = heroOf(id), msg = '';
  c.students.forEach(x => { if (x.id !== id && x.hero) by[x.hero] = x.name; });
  const full = () => HEROES.every(h => by[h[0]]);
  const draw = () => {
    app.innerHTML = `<h1 class="mid">Who's playing today?</h1><div class="pick"><div class="card pv">${pick ? heroImg(pick, 'xl') : '<div class="qm">?</div>'}<h2>${esc(s.name)}</h2><p>${pick ? `${heroName(pick)} is ready for the adventure!` : 'Pick a hero to start.'}</p><button class="go" id="okh" ${pick ? '' : 'disabled'}>Let's go!</button></div>
    <div class="card"><h2>Pick your favourite hero</h2><p id="hm" class="hm" role="alert" lang="vi">${msg}</p><div class="hs">${HEROES.map(([h, n]) => { const t = by[h] && !full(); return `<button type="button" class="hc${t ? ' taken' : ''}" data-h="${h}" aria-pressed="${pick === h}">${heroImg(h)}<b>${n}</b>${t ? `<small lang="vi">Đã được chọn</small>` : ''}</button>`; }).join('')}</div></div></div>`;
    app.querySelectorAll('.hc').forEach(b => b.onclick = () => {
      const h = b.dataset.h, y = scrollY;
      if (by[h] && !full()) { msg = `🔒 ${heroName(h)} đã được bạn ${esc(by[h])} chọn rồi. Em chọn nhân vật khác nhé!`; SFX.no(); } else { pick = h; msg = ''; SFX.pick(); }
      draw(); scrollTo(0, y); const f = app.querySelector(`[data-h="${h}"]`); if (f) f.focus({ preventScroll: true });
      if (msg) $('#hm').scrollIntoView({ block: 'nearest' });
    });
    $('#okh').onclick = async () => {
      const b = $('#okh'); b.disabled = true; b.textContent = 'Saving…';
      if (SV > 1 && pick !== s.hero) {
        try { await api('hero', { studentId: id, hero: pick, share: full() ? 1 : 0 }); findStu(id).s.hero = pick; }
        catch (e) {
          if (e.code === 'HERO_TAKEN') { // bạn khác vừa chọn trước
            const h = pick; pick = heroOf(id); by[h] = 'khác';
            try { const r = await api('roster'); r.classes.forEach(readDue); roster = r; const f = findStu(id); f.c.students.forEach(x => { if (x.id !== id && x.hero) by[x.hero] = x.name; }); } catch (e2) {}
            msg = `🔒 ${heroName(h)} vừa được bạn ${esc(by[h])} chọn mất rồi. Em chọn nhân vật khác nhé!`; SFX.no();
          } else msg = 'Chưa lưu được nhân vật. Em kiểm tra mạng rồi bấm lại nhé.';
          draw(); scrollTo(0, 0); return;
        }
      }
      save('hero-' + id, pick); then();
    };
  };
  draw(); scrollTo(0, 0);
}

// Nhân vật chạy tới chỗ mới rồi đứng lại
function runTo(w, pos, ms) {
  const id = heroOf(run.studentId), img = w && w.querySelector('img'); if (!img) return;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; if (calm) ms = 0;
  w.style.transitionDuration = ms + 'ms'; if (ms) { img.src = heroSrc(id, 'run'); w.classList.add('running'); }
  w.getBoundingClientRect(); Object.assign(w.style, pos);
  setTimeout(() => { if (w.isConnected) { w.classList.remove('running'); img.src = heroSrc(id); } }, ms);
}
const preload = id => ['', 'run', 'win'].forEach(p => { if (id) new Image().src = heroSrc(id, p); });

// ---- Bản đồ ----
function mapView() {
  tick(); playing = false; $('#who').textContent = run.name;
  const d = roundsDone(run), now = Math.min(d, 4), inR = run.ok.length % PER, coins = run.ok.filter(Boolean).length, st = [0, 1, 2, 3, 4].reduce((n, k) => n + (k < d ? stars(got(run, k)) : 0), 0);
  const P = SPOT.map(([x, y]) => [x * 10, y * 5.625]), path = `M0 ${P[0][1] - 20} ` + P.map(([x, y], i) => { const [a, b] = i ? P[i - 1] : [0, P[0][1] - 20], m = (a + x) / 2; return `C${m} ${b} ${m} ${y} ${x} ${y}`; }).join(' ') + ` S970 ${P[4][1] - 10} 1000 ${P[4][1] - 20}`;
  app.innerHTML = `<div class="hud"><span class="pill">🪙 <b>${coins}</b></span><span class="pill">⭐ <b>${st}</b>/15</span><span class="pill">⏱ <b>${mmss(run.ms / 1000)}</b></span><span style="flex:1"></span><button class="small" id="chh">Change hero</button></div>
  <div class="world"><svg viewBox="0 0 1000 562.5" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" class="p1"/><path d="${path}" class="p2"/><path d="${path}" class="p3"/></svg>
  ${SPOT.map(([x, y], k) => `<div class="spot ${k < d ? 'done' : k === now ? 'now' : 'lock'}" style="left:${x}%;top:${y}%"><b>${k + 1}</b><span>${k < d ? starText(stars(got(run, k))) : k === now ? '' : '🔒'}</span></div>`).join('')}
  <div class="walker" style="left:${SPOT[Math.max(0, now - (inR || !now ? 0 : 1))][0]}%;top:${SPOT[Math.max(0, now - (inR || !now ? 0 : 1))][1]}%">${heroImg(heroOf(run.studentId))}</div></div>
  <div class="card mission"><div><b class="part">Round ${now + 1}: ${esc(QUIZ.parts[now].title)}</b><h2>${LANDS[now].land}</h2><p>${LANDS[now].go}</p></div><button class="go play" id="play">${inR ? `Continue (${inR}/${PER})` : 'Play ▶'}</button></div>
  <ol class="rounds">${QUIZ.parts.map((p, k) => `<li class="${k < d ? 'done' : k === now ? 'now' : ''}"><span class="bd">${k < d ? LANDS[k].badge : k === now ? '▶' : '🔒'}</span><span><b>Round ${k + 1}: ${esc(p.title)}</b><br><small>${LANDS[k].land} · ${PER} questions</small></span><span class="rs">${k < d ? `${got(run, k)}/${PER} ${starText(stars(got(run, k)))}` : ''}</span></li>`).join('')}</ol>
  <p class="muted" lang="vi">Em có thể nghỉ giữa các round. Bài đang làm được lưu trên máy này, lần sau mở lại rồi bấm Continue. Kết quả gửi cho cô khi em xong cả 5 round.</p>`;
  preload(heroOf(run.studentId)); const w = app.querySelector('.walker'); if (!inR && now) setTimeout(() => { if (w.isConnected) runTo(w, { left: SPOT[now][0] + '%', top: SPOT[now][1] + '%' }, 1800); }, 400);
  $('#play').onclick = () => { SFX.pick(); quiz(); }; $('#chh').onclick = () => pickHero(run.studentId, mapView);
  scrollTo(0, 0);
}

// ---- Đường đi trong round ----
const trail = i => { const k = Math.floor(i / PER), j = i % PER; return `<div class="trail" style="--k:${k * 25}%"><span class="land">${LANDS[k].land}</span><div class="road">${Array.from({ length: PER }, (_, x) => { const v = run.ok[k * PER + x]; return `<i class="${v === undefined ? x === j ? 'cur' : '' : v ? 'y' : 'n'}">${v === undefined ? x + 1 : v ? '🪙' : '·'}</i>`; }).join('')}<div class="walker" style="left:${j * 10 + 5}%">${heroImg(heroOf(run.studentId))}</div></div></div>`; };
function trailMark(i, ok, fresh) {
  const e = app.querySelectorAll('.road i')[i % PER], w = app.querySelector('.road .walker'); if (!e) return;
  e.className = ok ? 'y' : 'n'; e.textContent = ok ? '🪙' : '·'; if (fresh) { w.classList.remove('running'); w.querySelector('img').src = heroSrc(heroOf(run.studentId)); w.classList.add(ok ? 'jump' : 'shake'); SFX[ok ? 'ok' : 'no'](); }
}

// ---- Qua round ----
const CHEER = ['Chặng này hơi khó. Em xem lại worksheet nhé, cố lên!', 'Em đi được một chặng rồi. Đọc kỹ ghi chú để lần sau tốt hơn nhé!', 'Tốt lắm! Em sắp chinh phục được chặng này rồi.', 'Xuất sắc! Em đã làm chủ chặng này!'];
function roundEnd(k) {
  tick(); playing = false; const n = got(run, k), s = stars(n); SFX.win();
  app.innerHTML = `<div class="card win mid"><p class="part">Round ${k + 1}: ${esc(QUIZ.parts[k].title)}</p><h1>${LANDS[k].land} complete!</h1><div class="winrow">${heroImg(heroOf(run.studentId), 'xl', 'win')}<div><div class="medal">${LANDS[k].badge}</div><b>${LANDS[k].item}</b></div></div>
  <div class="bigst">${starText(s)}</div><p class="score">🪙 <b>${n}/${PER}</b></p><p lang="vi">${CHEER[s]}</p><div class="row ctr"><button class="go" id="nx">Next: Round ${k + 2} ▶</button><button id="rest">Take a break</button></div><p class="muted">${k + 1} of 5 rounds done</p></div>`;
  $('#nx').onclick = mapView; $('#rest').onclick = home; scrollTo(0, 0); $('#nx').focus({ preventScroll: true });
}
