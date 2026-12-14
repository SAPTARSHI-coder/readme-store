import { Card, shell, num, short, f, smooth } from '../../kit/svg.js';
import { mix, isDark, fire } from '../../kit/themes.js';
const W = 840, H = 260, MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), D = s => new Date(s + 'T00:00:00Z'), day = s => `${D(s).getUTCDate()} ${MON[D(s).getUTCMonth()]}`;
const nice = m => { const p = 10 ** Math.floor(Math.log10(Math.max(1, m))), k = [1, 1.5, 2, 3, 4, 5, 6, 8, 10].find(v => v * p >= m); return Math.max(4, k * p); };
const frame = (c, t, P, q, o = {}) => {
  const cl = shell(c, t, q), mx = Math.max(1, ...P.map(p => p.count)), top = nice(mx), x0 = 62, x1 = W - 28, y0 = 76, y1 = H - 40, X = i => x0 + (x1 - x0) * (P.length < 2 ? .5 : i / (P.length - 1)), Y = v => y1 - (y1 - y0) * v / top, total = P.reduce((a, p) => a + p.count, 0);
  const e = c.text(28, 44, num(total), { size: 25, weight: 800, fill: t.text, track: -18 }); c.text(e + 9, 44, `contributions in ${P.length} days`, { size: 14.5, fill: t.mut }); const b = P.reduce((a, p) => p.count > a.count ? p : a); c.text(W - 28, 43, `Best day ${num(b.count)}, on ${day(b.date)}`, { size: 13.5, fill: t.mut, anchor: 'end' });
  if (!o.bare) for (const k of [0, .5, 1]) { c.line(x0, Y(top * k), x1, Y(top * k), t.line, 1, k ? { strokeDasharray: '2 5' } : {}); c.text(x0 - 10, Y(top * k) + 4, short(top * k), { size: 11.5, fill: t.dim, anchor: 'end' }); }
  const n = Math.min(7, P.length); for (let i = 0; i < n; i++) { const j = Math.round(i * (P.length - 1) / (n - 1 || 1)); c.text(X(j), H - 17, j === P.length - 1 ? 'Today' : day(P[j].date), { size: 11.5, fill: t.dim, anchor: i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle' }); }
  return { cl, mx, top, X, Y, x0, x1, y0, y1, best: P.indexOf(b) };
};
const styles = {
  area(c, t, P, q) {
    const g = frame(c, t, P, q), L = smooth(P.map((p, i) => [g.X(i), g.Y(p.count)])), k = c.linear([[0, t.b], [.5, t.a], [1, t.c]], 0, 0, 1, 0); c.css('@keyframes dr{from{stroke-dashoffset:1}}@keyframes fa{from{opacity:0}}@keyframes pg{0%{transform:scale(1);opacity:.6}100%{transform:scale(3.2);opacity:0}}');
    const m = c.mask(`<rect x="0" y="${g.y0 - 8}" width="${W}" height="${g.y1 - g.y0 + 8}" fill="${c.linear([[0, '#fff', .5], [1, '#fff', 0]])}"/>`); c.group('style="animation:fa 1.4s .5s both"', () => c.path(`${L}L${f(g.x1)} ${g.y1}L${g.x0} ${g.y1}Z`, { fill: k, mask: m })); c.path(L, { stroke: k, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1, strokeDasharray: 1, style: 'animation:dr 1.8s cubic-bezier(.4,0,.2,1) both' });
    const x = g.X(P.length - 1), y = g.Y(P.at(-1).count); c.circle(x, y, 5, { fill: t.c, style: `transform-origin:${f(x)}px ${f(y)}px;animation:pg 2s ease-out infinite` }); c.circle(x, y, 5, { fill: t.c, stroke: t.bg, strokeWidth: 2 }); c.edge();
  },
  bars(c, t, P, q) { const g = frame(c, t, P, q), w = Math.max(2, Math.min(18, (g.x1 - g.x0) / P.length * .68)), k = c.linear([[0, t.c], [1, t.a]], 0, g.y0, 0, g.y1, true); c.css('@keyframes up{from{transform:scaleY(0)}}'); P.forEach((p, i) => { const y = g.Y(p.count), h = Math.max(p.count ? 4 : 2, g.y1 - y); c.rect(g.x0 + (g.x1 - g.x0) * (i + .5) / P.length - w / 2, g.y1 - h, w, h, { rx: Math.min(5, w / 2), fill: i === g.best ? t.sun : p.count ? k : t.line, style: `transform-origin:0 ${g.y1}px;animation:up .7s ${f(i * .5 / P.length, 3)}s cubic-bezier(.2,.9,.3,1) both` }); }); c.edge(); },
  river(c, t, P, q) {                                                  // the same numbers, flowing both ways
    const g = frame(c, t, P, q, { bare: true }), m = (g.y0 + g.y1) / 2 + 4, h = (g.y1 - g.y0) / 2 + 2, V = P.map((p, i) => { const a = P.slice(Math.max(0, i - 1), i + 2); return a.reduce((s, z) => s + z.count, 0) / a.length; }), mx = Math.max(...V, 1); c.css('@keyframes rv{50%{transform:scaleY(.86)}}');
    [[1, .2, t.b], [.68, .4, t.a], [.36, .95, t.c]].forEach(([s, o, k], j) => { const A = V.map((v, i) => [g.x0 - 34 + (g.x1 + 34 - g.x0) * i / (P.length - 1), 3 + h * s * Math.sqrt(v / mx)]); c.path(smooth(A.map(([x, y]) => [x, m - y])) + 'L' + smooth(A.map(([x, y]) => [x, m + y]).reverse()).slice(1) + 'Z', { fill: k, opacity: o, style: `transform-origin:0 ${f(m)}px;animation:rv ${5 + j * 1.3}s ease-in-out infinite` }); }); c.edge();
  },
  pulse(c, t, P, q) {                                                  // a heart monitor
    const g = frame(c, t, P, { ...q, flat: true }); for (let x = g.x0; x <= g.x1; x += 25) c.line(x, g.y0, x, g.y1, t.line, .6, { opacity: .5 }); const b = (g.y1 - g.y0) * .62, y = g.y0 + b; let d = `M${g.x0} ${f(y)}`; const s = (g.x1 - g.x0) / P.length; P.forEach((p, i) => { const x = g.x0 + i * s, a = b * .94 * Math.sqrt(p.count / g.mx); d += p.count ? `l${f(s * .28)} 0l${f(s * .1)} ${f(a * .12)}l${f(s * .14)} ${f(-a * 1.12)}l${f(s * .14)} ${f(a * 1.34)}l${f(s * .1)} ${f(-a * .34)}L${f(x + s)} ${f(y)}` : `L${f(x + s)} ${f(y)}`; });
    c.css('@keyframes hb{from{stroke-dashoffset:1}to{stroke-dashoffset:-.35}}'); c.path(d, { stroke: t.c, strokeWidth: 1.6, opacity: .28, strokeLinejoin: 'round' }); c.path(d, { stroke: t.c, strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round', pathLength: 1, strokeDasharray: '.35 1', style: 'animation:hb 4.5s linear infinite' }); c.edge();
  },
  candles(c, t, P, q) {                                                // a birthday cake of days
    const N = P.slice(-40), g = frame(c, t, N, q, { bare: true }), s = (g.x1 - g.x0 + 34) / N.length, k = fire(t); c.group(`clip-path="${g.cl}"`, () => c.glow(W / 2, g.y0 + 20, 460, k.hot, isDark(t) ? .16 : .1, 110)); c.css('@keyframes fk{0%,100%{transform:scale(1) rotate(-2deg)}50%{transform:scale(.88,1.12) rotate(3deg)}}');
    N.forEach((p, i) => { const x = g.x0 - 34 + s * (i + .5), h = 14 + (g.y1 - g.y0 - 30) * Math.sqrt(p.count / g.mx), y = g.y1 - h; c.rect(x - 4, y, 8, h, { rx: 2.5, fill: p.count ? [t.a, t.b, t.c][i % 3] : t.line, opacity: p.count ? .9 : 1 }); if (p.count) { c.line(x, y, x, y - 4, t.mut, 1.2); c.path(`M${f(x)} ${f(y - 18)}c3 5 5 7 5 10a5 5 0 0 1-10 0c0-3 2-5 5-10z`, { fill: c.k ??= c.linear([[0, k.hot], [1, k.sun]]), style: `transform-origin:${f(x)}px ${f(y - 3)}px;animation:fk ${f(.8 + i % 5 * .13)}s ${f(-i * .17)}s ease-in-out infinite` }); } }); c.edge();
  },
};
export default {
  name: 'graph', title: 'Contribution graph', group: 'Live from GitHub', size: [W, H], about: 'Your contributions day by day, over a month, a quarter or a year.', styles: Object.keys(styles), needs: 'user', replaces: 'github-readme-activity-graph', params: { days: 'how many days, 7 to 365 (31 if you leave it out)' },
  load: async (q, gh) => ({ user: q.user, days: await gh.calendar(q.user, q.tz) }),
  draw(q, t, d) { const n = Math.min(365, Math.max(7, +q.days || 31)), P = d.days.slice(-n), c = new Card(W, H, `${num(P.reduce((a, p) => a + p.count, 0))} contributions by ${d.user} in the last ${n} days.`); (styles[q.style] || styles.area)(c, t, P, q); return String(c); },
};
