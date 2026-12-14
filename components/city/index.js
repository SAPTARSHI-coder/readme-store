import { Card, shell, num, f, rng } from '../../kit/svg.js';
import { mix, isDark } from '../../kit/themes.js';
const W = 840, H = 440, MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), D = s => new Date(s + 'T00:00:00Z');
function build(c, t, s, q, mode) {
  const cl = shell(c, t, q), dk = isDark(t), days = s.days.slice(-371), off = D(days[0].date).getUTCDay(), P = days.slice(off ? 7 - off : 0), mx = Math.max(1, ...P.map(p => p.count)), a = 11.3, b = 5.5, ox = 108, oy = 108, Hm = 92, r = rng(s.user + mode);
  const ht = v => v ? 6 + Hm * Math.log(1 + v) / Math.log(1 + mx) : 2, tone = v => { const x = Math.log(1 + v) / Math.log(1 + mx); return !v ? mix(t.bg2, t.line, .8) : x > .82 ? t.sun : x > .6 ? t.c : x > .34 ? t.a : mix(t.a, t.b, .65); };
  c.group(`clip-path="${cl}"`, () => {
    if (mode === 'night') { c.rect(0, 0, W, H, { fill: c.linear([[0, dk ? '#070A1C' : '#1B2350'], [.6, dk ? '#1A1440' : '#4A3A8A'], [1, dk ? '#3A1A4A' : '#C56A8A']]) }); for (let i = 0; i < 90; i++) c.circle(r() * W, r() * 230, .5 + r() * .9, { fill: '#FFFFFF', opacity: f(.2 + r() * .6) }); c.circle(700, 76, 30, { fill: '#FFF3CF' }); c.circle(712, 68, 27, { fill: dk ? '#0C0E26' : '#252C5E' }); } else c.glow(420, 250, 420, t.a, dk ? .16 : .1, 200);
    const cell = []; P.forEach((p, i) => cell.push([Math.floor(i / 7), i % 7, p])); cell.sort((x, y) => x[0] + x[1] - y[0] - y[1] || x[0] - y[0]); const G = new Map(), best = P.reduce((x, p) => p.count > x.count ? p : x); let tip;
    c.css('@keyframes wn{0%,100%{opacity:1}50%{opacity:.25}}'); const put = (k, d) => { c.add(`<path d="${d}" fill="${k}"/>`); };
    for (const [w, d, p] of cell) { const h = ht(p.count), X = ox + (w - d) * a, Y = oy + (w + d) * b, e = a * .9, g = b * .9; let k = tone(p.count); if (mode === 'night') k = p.count ? mix(['#2B2F66', '#37306E', '#253A72', '#402C63'][(w * 3 + d) % 4], k, .12) : '#1A1B3F'; const L = mix(k, '#000000', dk || mode === 'night' ? .34 : .2), Z = mix(k, '#000000', dk || mode === 'night' ? .52 : .36), T = mode === 'night' ? mix(k, '#FFFFFF', .1) : k;
      put(L, `M${f(X - e, 1)} ${f(Y - h, 1)}v${f(h, 1)}l${f(e, 1)} ${f(g, 1)}v${f(-h, 1)}z`); put(Z, `M${f(X + e, 1)} ${f(Y - h, 1)}v${f(h, 1)}l${f(-e, 1)} ${f(g, 1)}v${f(-h, 1)}z`); put(T, `M${f(X, 1)} ${f(Y - h - g, 1)}l${f(e, 1)} ${f(g, 1)}l${f(-e, 1)} ${f(g, 1)}l${f(-e, 1)} ${f(-g, 1)}z`);
      if (mode === 'night' && h > 18) { let on = '', tw = ''; for (let y = 8; y < h - 4; y += 7) for (const sx of [-1, 1]) if (r() < .62) { const bx = X + sx * e * .56, m = `M${f(bx - 2, 1)} ${f(Y - h + y - sx * -1.0 + (sx < 0 ? g * .44 : g * .44), 1)}l4 ${f(sx < 0 ? 1.9 : -1.9, 1)}v3l-4 ${f(sx < 0 ? -1.9 : 1.9, 1)}z`; r() < .06 ? tw += m : on += m; } if (on) c.path(on, { fill: p === best ? '#FFFFFF' : '#FFD87A', opacity: .9 }); if (tw) c.path(tw, { fill: '#FFEFC0', style: `animation:wn ${f(2 + r() * 4)}s ${f(-r() * 4)}s infinite` }); }
      if (p === best) tip = [X, Y - h - g]; }
    const [x, y] = tip, lx = Math.min(x, W - 190); c.line(x, y - 3, x, y - 30, mode === 'night' ? '#FF6B8A' : t.sun, 1.8); c.circle(x, y - 33, 4, { fill: mode === 'night' ? '#FF6B8A' : t.sun, style: 'animation:wn 1.6s infinite' }); c.text(lx + 11, y - 29, `${num(best.count)} on ${D(best.date).getUTCDate()} ${MON[D(best.date).getUTCMonth()]}`, { size: 14, weight: 700, fill: mode === 'night' || dk ? '#FFFFFF' : t.text });
  });
  const yr = P.slice(-365), on = yr.filter(p => p.count).length, tx = mode === 'night' ? '#FFFFFF' : t.text, mu = mode === 'night' ? '#C6C3E6' : t.mut; c.text(30, H - 74, num(yr.reduce((x, p) => x + p.count, 0)), { size: 40, weight: 800, fill: tx, track: -25 }); c.text(31, H - 50, 'contributions in the last year', { size: 14.5, fill: mu }); c.text(31, H - 28, `${on} active days  ·  ${num(s.current)} in a row`, { size: 13.5, fill: mu }); c.edge();
}
export default {
  name: 'city', title: '3D year', group: 'Live from GitHub', size: [W, H], about: 'One tower for every day of your year. The tallest one is your best day.', styles: ['towers', 'night'], needs: 'user', replaces: 'github-profile-3d-contrib', params: {},
  load: (q, gh) => gh.streak(q.user, q.tz), draw(q, t, d) { const c = new Card(W, H, `A 3D city of the last year of contributions by ${d.user}.`); build(c, t, d, q, q.style === 'night' ? 'night' : 'towers'); return String(c); },
};
