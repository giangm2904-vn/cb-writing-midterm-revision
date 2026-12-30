// Vẽ biểu đồ đường từ dữ liệu trong questions.js
function chartSVG(c) {
  const small = innerWidth < 600, W = small ? 460 : 860, H = small ? 330 : 350, L = small ? 50 : 58, R = small ? 92 : 130, T = 26, B = 40, n = c.x.length, col = ['#A85400', '#1C7A6F', '#1D5FBF', '#3A2A1C'], dash = ['', '9 5', '2 5', '12 4 2 4'];
  const X = i => L + (W - L - R) * i / (n - 1), Y = v => T + (H - T - B) * (1 - v / c.max), f = c.forecastFrom ? c.x.indexOf(c.forecastFrom) : n - 1;
  let s = '';
  if (c.forecastFrom) s += `<rect x="${X(f)}" y="${T}" width="${X(n - 1) - X(f) + 28}" height="${H - T - B}" fill="#EDE6DA"/><text x="${(X(f) + X(n - 1)) / 2}" y="${T + 20}" text-anchor="middle" font-weight="700">FORECAST</text>`;
  for (let v = 0; v <= c.max; v += c.step) s += `<path d="M${L} ${Y(v)}H${X(n - 1)}" stroke="#E3D6C0"/><text x="${L - 10}" y="${Y(v) + 6}" text-anchor="end">${v}${c.unit}</text>`;
  c.x.forEach((x, i) => s += `<text x="${X(i)}" y="${H - 12}" text-anchor="middle">${x}</text>`);
  c.series.forEach((r, k) => {
    const line = (a, b) => r.v.slice(a, b + 1).map((v, i) => X(a + i) + ',' + Y(v)).join(' ');
    s += `<polyline points="${line(0, f)}" fill="none" stroke="${col[k]}" stroke-width="3.5" stroke-dasharray="${dash[k]}"/>`;
    if (f < n - 1) s += `<polyline points="${line(f, n - 1)}" fill="none" stroke="${col[k]}" stroke-width="3.5" stroke-dasharray="8 6"/>`;
    r.v.forEach((v, i) => {
      s += k % 2 ? `<rect x="${X(i) - 5}" y="${Y(v) - 5}" width="10" height="10" fill="${col[k]}"/>` : `<circle cx="${X(i)}" cy="${Y(v)}" r="5.5" fill="${i > f ? '#fff' : col[k]}" stroke="${col[k]}" stroke-width="2.5"/>`;
      if (c.series.length === 1) s += `<text x="${X(i)}" y="${Y(v) + (i && v < r.v[i - 1] ? 26 : -13)}" text-anchor="middle" font-weight="700">${v}</text>`;
    });
    if (c.series.length > 1) s += `<text x="${X(n - 1) + 14}" y="${Y(r.v[n - 1]) + 6}" fill="${col[k]}" font-weight="700">${r.name}</text>`;
  });
  const alt = c.title + '. ' + c.series.map(r => r.name + ': ' + r.v.join(', ')).join('. ');
  return `<div class="chart"><p><b>${c.title}</b></p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${alt}" font-size="17" fill="#3A2A1C">${s}</svg></div>`;
}
