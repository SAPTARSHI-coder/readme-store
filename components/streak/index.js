import { Card, shell, num, short, f, measure, polar, arc, rng } from '../../kit/svg.js';
import { mix, ramp, isDark, ink, fire } from '../../kit/themes.js';
import { flame, pixelFire } from '../../kit/art.js';
const W = 495, H = 195, MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const D = s => new Date(s + 'T00:00:00Z'), day = s => `${D(s).getUTCDate()} ${MON[D(s).getUTCMonth()]}`, long = s => `${day(s)} ${D(s).getUTCFullYear()}`;
const unit = n => n === 1 ? 'day' : 'days';
const label = s => `GitHub streak of ${s.user}: ${num(s.current)} ${unit(s.current)} now, ${num(s.longest)} at best, ${num(s.total)} contributions in total.`;
const big = (c, x, y, n, size, max, o) => { let z = size; const t = num(n); while (measure(t, { size: z, weight: o.weight ?? 800, track: o.track ?? -30, font: o.font ?? 'sans' }) > max) z -= 2; return c.text(x, y, t, { size: z, weight: 800, track: -30, ...o }); };
const fact = (c, t, x, y, k, v, o = {}) => { c.text(x, y, k, { size: 13, weight: 500, fill: t.mut, ...o }); c.text(x, y + 25, v, { size: 23, weight: 700, fill: t.text, track: -15, ...o }); };

/** the big fire: flame, number, what matters most, and the last weeks as embers */
function hearth(c, t, s, o) {
  c.w = o.w; c.h = o.h; const cl = shell(c, t, s.q), cold = !s.current, F = fire(t), dk = isDark(t), f2 = s.q.font || 'sans', mid = o.mid ? 'middle' : 'start', best = s.days.reduce((a, d) => d.count > a.count ? d : a, { count: 0, date: s.days.at(-1)?.date || '1970-01-01' });
  c.css('@keyframes br{0%,100%{opacity:.75}50%{opacity:1}}@keyframes ry{from{transform:scaleY(0)}}');
  c.group(`clip-path="${cl}"`, () => {
    if (!cold) { c.group('style="animation:br 3.4s ease-in-out infinite"', () => { c.glow(o.fx, o.base - o.fh * .25, o.fh * 1.75, F.hot, dk ? .5 : .28, o.fh * 1.25); }); c.glow(o.fx, o.base, o.fh * .62, F.sun, dk ? .5 : .4, o.fh * .085); }
    flame(c, o.fx, o.base, o.fh, { hot: cold ? t.dim : F.hot, sun: cold ? t.mut : F.sun, sparks: cold ? 0 : 16, still: cold, glow: 0 });
  });
  let z = o.size; while (measure(num(s.current), { size: z, weight: 900, track: -35 }) > o.max) z -= 2;
  c.text(o.x - (o.mid ? 0 : 5), o.y, num(s.current), { size: z, weight: 900, track: -35, anchor: mid, fill: cold ? t.text : c.linear(dk ? [[0, F.hot], [.45, mix(F.hot, F.sun, .6)], [1, mix(F.sun, '#FFFFFF', .55)]] : [[0, F.hot], [1, mix(F.hot, F.sun, .45)]]) });
  const say = cold ? 'Commit today to light it' : `${unit(s.current)} in a row`, since = s.start ? `since ${long(s.start)}` : `${num(s.total)} contributions so far`;
  if (o.mid) { c.text(o.x, o.y + 30, say, { size: 20, weight: 700, font: f2, fill: t.text, anchor: mid }); c.text(o.x, o.y + 52, since, { size: 14.5, font: f2, fill: t.mut, anchor: mid }); }
  else { const e = c.text(o.x, o.y + 32, say, { size: 20, weight: 700, font: f2, fill: t.text }); c.text(e + 12, o.y + 32, since, { size: 15, font: f2, fill: t.mut, max: 846 - e - 12 }); }
  // the second fact is never a copy of the first: a run that is still your longest says so
  const A = [s.current && s.current === s.longest ? [`Best day, ${day(best.date)}`, num(best.count)] : ['Longest run', `${num(s.longest)} ${unit(s.longest)}`], ['All contributions', num(s.total)]];
  if (!o.mid) c.line(o.facts[0][0] - 26, 40, o.facts[0][0] - 26, 150, t.line, 1.5);
  A.forEach(([k, v], i) => { const [x, y] = o.facts[i]; c.text(x, y - 14, k, { size: 14, font: f2, fill: t.mut, anchor: mid }); c.text(x, y + 14, v, { size: 28, weight: 800, track: -14, fill: t.text, anchor: mid }); });
  const [bx, by, n, bh, step] = o.bars, L = s.days.slice(-n), mx = Math.log(1 + Math.max(1, ...L.map(d => d.count))); L.forEach((d, i) => { const v = Math.log(1 + d.count) / mx, h = d.count ? 8 + (bh - 8) * v : 3, now = i === L.length - 1; c.rect(bx + i * step, by - h, step - (o.mid ? 3 : 4.6), h, { rx: o.mid ? 2.5 : 3, fill: !d.count ? t.line : mix(mix(t.bg, F.hot, .55), F.sun, v ** 1.6), style: `transform-origin:0 ${by}px;animation:ry .6s ${f(.15 + i * .018)}s cubic-bezier(.2,.9,.3,1) both${now && d.count ? ',br 1.6s 1.4s ease-in-out infinite' : ''}` }); });
  if (!o.mid) c.text(841, by - bh - 12, `Last ${L.length} days`, { size: 12.5, font: f2, fill: t.mut, anchor: 'end' });
  c.edge();
}

const styles = {
  flame(c, t, s) {                                                     // one good fire, one big number
    const cl = shell(c, t, s.q), cold = !s.current;
    c.group(`clip-path="${cl}"`, () => { c.glow(84, 150, 190, t.hot, isDark(t) ? .34 : .2, 150); flame(c, 86, 156, 122, { hot: cold ? t.dim : fire(t).hot, sun: cold ? t.mut : fire(t).sun, sparks: cold ? 0 : 8, still: cold, glow: cold ? 0 : .4 }); });
    const e = big(c, 154, 96, s.current, 76, 186, { fill: t.text });
    c.text(156, 122, s.current ? `${s.current === 1 ? 'day' : 'days'} in a row` : 'Commit today to light it', { size: 15.5, weight: 600, fill: t.mut });
    const wk = s.days.slice(-7), g = c.linear([[0, fire(t).sun], [1, fire(t).hot]]);
    wk.forEach((d, i) => { const x = 166 + i * 26, on = d.count > 0, now = i === 6; c.circle(x, 154, 10, on ? { fill: g } : { fill: t.line }); if (now) c.circle(x, 154, 13, { stroke: on ? t.hot : t.mut, strokeWidth: 1.6 }); c.text(x, 157.6, 'SMTWTFS'[D(d.date).getUTCDay()], { size: 10, weight: 700, fill: on ? '#3A1206' : t.mut, anchor: 'middle' }); });
    c.line(372, 42, 372, 153, t.line, 1.5); fact(c, t, 394, 60, 'Longest', num(s.longest)); fact(c, t, 394, 120, 'All time', short(s.total)); c.edge();
  },
  rings(c, t, s) {                                                     // three rings that close
    const cl = shell(c, t, s.q), x = 100, y = 98, m = s.days.slice(-30).filter(d => d.count).length, w = s.days.slice(-7).filter(d => d.count).length;
    const R = [[78, fire(t).hot, fire(t).sun, s.longest ? s.current / s.longest : 0], [60, t.a, t.c, m / 30], [42, t.b, mix(t.b, '#FFFFFF', .35), w / 7]];
    c.css('@keyframes rg{from{stroke-dashoffset:var(--l)}}'); c.group(`clip-path="${cl}"`, () => c.glow(x, y, 150, t.hot, isDark(t) ? .16 : .1));
    for (const [r, a, b, p] of R) { const L = 2 * Math.PI * r, v = Math.max(.02, Math.min(1, p)); c.circle(x, y, r, { stroke: mix(t.bg, a, .16), strokeWidth: 14 }); c.add(`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c.linear([[0, b], [1, a]], 0, 0, 1, 1)}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${f(L * v)} ${f(L)}" transform="rotate(-90 ${x} ${y})" style="--l:${f(L * v)}px;animation:rg 1.6s cubic-bezier(.2,.8,.2,1) both"/>`); }
    big(c, 214, 84, s.current, 66, 230, { fill: t.text }); c.text(216, 108, `${unit(s.current)} in a row`, { size: 15, weight: 600, fill: t.mut });
    [[t.hot, 'of your best run', `${Math.round(100 * Math.min(1, R[0][3]))}%`], [t.a, 'of the last 30 days', `${m}`], [t.b, 'of the last 7 days', `${w}`]].forEach(([k, a, v], i) => { const Y = 134 + i * 20; c.circle(220, Y - 4.5, 4.5, { fill: k }); const e = c.text(232, Y, v, { size: 14, weight: 700, fill: t.text }); c.text(e + 5, Y, a, { size: 14, fill: t.mut }); }); c.edge();
  },
  chain(c, t, s) {                                                     // do not break the chain
    const cl = shell(c, t, s.q), P = s.days.slice(-126), mx = Math.max(1, ...P.map(d => d.count)), first = D(P[0].date).getUTCDay(), lv = v => !v ? 0 : 1 + Math.min(3, Math.floor(3.99 * Math.log(1 + v) / Math.log(1 + mx)));
    const col = isDark(t) ? [mix(t.bg2, t.line, .7), mix(t.bg, t.hot, .38), mix(t.bg, t.hot, .72), t.hot, t.sun] : [t.line, mix(t.bg, t.hot, .28), mix(t.bg, t.hot, .55), t.hot, mix(t.hot, '#6B1200', .45)], q = 15.4, live = P.length - Math.min(P.length, s.current);
    c.css('@keyframes lt{0%,100%{opacity:1}50%{opacity:.55}}'); c.group(`clip-path="${cl}"`, () => c.glow(440, 40, 210, t.hot, isDark(t) ? .2 : .1));
    P.forEach((d, i) => { const k = i + first, X = 190 + Math.floor(k / 7) * q, Y = 36 + (k % 7) * q; if (X > 470) return; c.rect(X, Y, 12.6, 12.6, { rx: 3.8, fill: col[lv(d.count)], style: i === P.length - 1 ? 'animation:lt 1.6s infinite' : undefined }); });
    big(c, 26, 88, s.current, 62, 150, { fill: t.text }); c.text(28, 112, `${unit(s.current)} in a row`, { size: 14.5, weight: 600, fill: t.mut });
    c.text(28, 142, `Best ${num(s.longest)}`, { size: 13, weight: 600, fill: t.text }); c.text(28, 162, s.start ? `Since ${long(s.start)}` : 'Start today', { size: 13, fill: t.mut }); c.text(190, 167, `${P.filter(d => d.count).length} of the last ${P.length} days`, { size: 12.5, fill: t.mut }); c.edge();
  },
  flip(c, t, s) {                                                      // an airport board that turns over
    const cl = shell(c, t, s.q), S = num(s.current).replace(',', ''), n = Math.max(3, S.length), txt = S.padStart(n, '0'), w = n > 4 ? 46 : n > 3 ? 54 : 64, h = 96, gap = 7, x0 = (W - n * (w + gap) + gap) / 2, y0 = 34;
    const tile = isDark(t) ? mix(t.line, '#FFFFFF', .1) : '#262B35', tx = isDark(t) ? t.text : '#FFFFFF', lo = mix(tile, '#000000', .2), up = c.linear([[0, mix(tile, '#FFFFFF', .1)], [1, tile]]), dn = c.linear([[0, lo], [1, mix(tile, '#000000', .05)]]);
    c.css('@keyframes fl{0%{transform:scaleY(1)}100%{transform:scaleY(0)}}@keyframes fu{0%,50%{transform:scaleY(0)}100%{transform:scaleY(1)}}'); c.group(`clip-path="${cl}"`, () => c.glow(W / 2, 80, 260, t.a, isDark(t) ? .16 : .09, 130));
    [...txt].forEach((ch, i) => { const x = x0 + i * (w + gap), m = y0 + h / 2, top = c.clip(`<rect x="${f(x)}" y="${y0}" width="${w}" height="${h / 2 - .8}" rx="9"/>`), bot = c.clip(`<rect x="${f(x)}" y="${m + .8}" width="${w}" height="${h / 2 - .8}" rx="9"/>`), dim = i < n - S.length, dg = (k) => c.text(x + w / 2, y0 + h / 2 + 27, k, { size: 76, weight: 800, fill: dim ? mix(tile, tx, .25) : tx, anchor: 'middle' }), old = String((+ch + 9) % 10);
      c.group(`clip-path="${top}"`, () => { c.rect(x, y0, w, h / 2, { fill: up }); dg(ch); }); c.group(`clip-path="${bot}"`, () => { c.rect(x, m, w, h / 2, { fill: dn }); dg(ch); });
      const T = f(.15 + i * .12); c.group(`style="transform-origin:0 ${m}px;animation:fl .28s ${T}s ease-in both"`, () => c.group(`clip-path="${top}"`, () => { c.rect(x, y0, w, h / 2, { fill: up }); dg(old); }));
      c.group(`clip-path="${bot}"`, () => c.group(`style="transform-origin:0 ${m}px;animation:fu .56s ${T}s ease-out both"`, () => { c.rect(x, m, w, h / 2, { fill: dn }); dg(ch); }));
      c.rect(x - 1.5, m - 5, 3, 10, { rx: 1.5, fill: mix(t.bg, '#000000', .3) }); c.rect(x + w - 1.5, m - 5, 3, 10, { rx: 1.5, fill: mix(t.bg, '#000000', .3) }); });
    c.text(W / 2, 155, `${unit(s.current)} in a row`, { size: 16, weight: 600, fill: t.text, anchor: 'middle' }); c.text(W / 2, 176, `Best ${num(s.longest)}  ·  ${num(s.total)} in total`, { size: 13, fill: t.mut, anchor: 'middle' }); c.edge();
  },
  bars(c, t, s) {                                                      // the last 30 days, standing up
    const cl = shell(c, t, s.q), P = s.days.slice(-30), mx = Math.max(1, ...P.map(d => d.count)), bw = 10, gap = 4.72, x0 = 28, base = 160, g = c.linear([[0, fire(t).sun], [1, fire(t).hot]], 0, 84, 0, base, true);
    c.css('@keyframes up{from{transform:scaleY(0)}}'); c.group(`clip-path="${cl}"`, () => c.glow(250, 190, 300, t.hot, isDark(t) ? .2 : .12, 110));
    P.forEach((d, i) => { const h = d.count ? 8 + 64 * Math.log(1 + d.count) / Math.log(1 + mx) : 4; c.rect(x0 + i * (bw + gap), base - h, bw, h, { rx: 5, fill: d.count ? g : t.line, style: `transform-origin:0 ${base}px;animation:up .7s ${f(i * .022)}s cubic-bezier(.2,.9,.3,1) both` }); });
    const e = big(c, 26, 68, s.current, 52, 170, { fill: t.text }); c.text(e + 12, 68, `${unit(s.current)} in a row`, { size: 16, weight: 600, fill: t.mut });
    c.text(W - 28, 46, `Best ${num(s.longest)}`, { size: 13.5, weight: 600, fill: t.text, anchor: 'end' }); c.text(W - 28, 66, `${short(s.total)} in total`, { size: 13, fill: t.mut, anchor: 'end' }); c.text(28, 180, day(P[0].date), { size: 12, fill: t.dim }); c.text(W - 28, 180, 'Today', { size: 12, fill: t.dim, anchor: 'end' }); c.edge();
  },
  medal(c, t, s) {                                                     // a tier for how far you got
    const cl = shell(c, t, s.q), TI = [[0, 'Unlit', t.mut, t.dim], [1, 'Spark', '#FFB45C', '#D9601F'], [7, 'Ember', '#FF9A5A', '#C43A1B'], [30, 'Blaze', '#FF7A59', '#B81F3F'], [100, 'Inferno', '#FF5D8A', '#7A1FB8'], [365, 'Supernova', '#8FD3FF', '#5A3DF0'], [1000, 'Eternal', '#FFF0B0', '#E39B12']];
    const k = TI.reduce((a, b, i) => s.current >= b[0] ? i : a, 0), [, nm, A, B] = TI[k], nx = TI[k + 1], x = 104, y = 94, hex = r => 'M' + [0, 60, 120, 180, 240, 300].map(a => polar(x, y, r, a).map(v => f(v)).join(' ')).join('L') + 'Z';
    c.css('@keyframes sh{0%,60%{transform:translateX(-150px) rotate(20deg)}100%{transform:translateX(190px) rotate(20deg)}}@keyframes ry{to{transform:rotate(360deg)}}');
    c.group(`clip-path="${cl}"`, () => { c.glow(x, y, 170, A, isDark(t) ? .3 : .22); c.group(`style="transform-origin:${x}px ${y}px;animation:ry 40s linear infinite" opacity="${isDark(t) ? .16 : .12}"`, () => { for (let i = 0; i < 12; i++) { const [p, q] = [polar(x, y, 190, i * 30 - 5), polar(x, y, 190, i * 30 + 5)]; c.path(`M${x} ${y}L${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}Z`, { fill: A }); } }); });
    const j = c.clip(`<path d="${hex(68)}"/>`); c.path(hex(74), { fill: c.linear([[0, mix(A, '#FFFFFF', .55)], [.5, B], [1, mix(A, '#FFFFFF', .25)]], 0, 0, 1, 1), stroke: c.linear([[0, mix(A, '#FFFFFF', .55)], [1, B]], 0, 0, 1, 1), strokeWidth: 8, strokeLinejoin: 'round' }); c.path(hex(62), { fill: c.linear([[0, A], [1, B]], 0, 0, .6, 1), stroke: c.linear([[0, A], [1, B]], 0, 0, .6, 1), strokeWidth: 7, strokeLinejoin: 'round' });
    let z = 46; while (measure(num(s.current), { size: z, weight: 900, track: -25 }) > 98) z -= 2; const on = k === 6 ? '#4A2C00' : '#FFFFFF'; c.text(x, y + z * .28, num(s.current), { size: z, weight: 900, fill: on, anchor: 'middle', track: -25 }); c.text(x, y + z * .28 + 19, unit(s.current), { size: 13, weight: 700, fill: on, anchor: 'middle', opacity: .85 }); flame(c, x, y - z * .5 + 1, 25, { hot: on, sun: mix(on, B, .3), core: on, sparks: 0, still: true, glow: 0 });
    c.group(`clip-path="${j}"`, () => c.add(`<rect x="${x - 20}" y="${y - 100}" width="26" height="200" fill="#fff" opacity=".28" style="transform-box:fill-box;transform-origin:center;animation:sh 5s ease-in-out infinite"/>`));
    c.text(212, 66, nm, { size: 34, weight: 800, fill: t.text, track: -20 }); c.text(213, 90, s.start ? `Every day since ${long(s.start)}` : 'Commit today to begin', { size: 14, fill: t.mut });
    if (nx) { const p = (s.current - TI[k][0]) / (nx[0] - TI[k][0]); c.rect(213, 110, 252, 8, { rx: 4, fill: t.line }); c.rect(213, 110, Math.max(8, 252 * p), 8, { rx: 4, fill: c.linear([[0, B], [1, A]], 0, 0, 1, 0) }); c.text(213, 138, `${num(nx[0] - s.current)} ${unit(nx[0] - s.current)} to ${nx[1]}`, { size: 13, weight: 600, fill: t.text }); } else c.text(213, 126, 'The highest tier there is', { size: 14, weight: 600, fill: t.text });
    c.text(213, 162, `Best ${num(s.longest)}  ·  ${num(s.total)} in total`, { size: 13, fill: t.mut }); c.edge();
  },
  plain(c, t, s) {                                                     // type, nothing else
    shell(c, t, { ...s.q, flat: true }); big(c, 28, 122, s.current, 118, 300, { fill: t.text, weight: 800, track: -45, font: 'serif' }); c.text(34, 156, `${unit(s.current)} in a row`, { size: 22, font: 'italic', weight: 500, fill: t.a });
    [['Longest', num(s.longest)], ['All time', short(s.total)], ['Since', s.start ? long(s.start) : 'today']].forEach(([a, b], i) => { const y = 52 + i * 44; c.line(342, y + 13, 467, y + 13, t.line, 1); c.text(342, y, a, { size: 14, font: 'italic', weight: 500, fill: t.mut }); c.text(467, y, b, { size: 16, font: 'serif', weight: 700, fill: t.text, anchor: 'end' }); }); c.edge();
  },
  pixel(c, t, s) {                                                     // 8-bit fire
    const cl = shell(c, t, { ...s.q, flat: true, radius: 6 }), dk = isDark(t); c.group(`clip-path="${cl}"`, () => { c.glow(92, 130, 130, t.hot, dk ? .3 : .16); let d = ''; for (let y = 2; y < H; y += 4) d += `M0 ${y}H${W}`; c.path(d, { stroke: dk ? '#000000' : t.line, strokeWidth: 1.4, opacity: dk ? .25 : .25 }); });
    s.current ? pixelFire(c, 92, 154, 8, fire(t)) : pixelFire(c, 92, 154, 8, { hot: t.dim, sun: t.mut, rows: 4 }); c.rect(40, 154, 104, 8, { fill: mix(t.dim, t.bg, .3) }); c.rect(48, 162, 88, 6, { fill: mix(t.dim, t.bg, .55) });
    const T = num(s.current).replace(',', ''); c.text(172, 98, T, { size: T.length > 3 ? 49 : 56, font: 'pixel', fill: t.text }); c.text(172, 128, 'DAY STREAK', { size: 14, font: 'pixel', fill: t.hot }); c.text(172, 160, `BEST ${s.longest}   ALL ${short(s.total).toUpperCase()}`, { size: 10.5, font: 'pixel', fill: t.mut });
    const wk = s.days.slice(-7); wk.forEach((d, i) => c.rect(398 + (i % 4) * 18, 112 + Math.floor(i / 4) * 18, 14, 14, { fill: d.count ? (i === 6 ? t.sun : t.hot) : t.line })); c.text(398, 98, 'WEEK', { size: 10.5, font: 'pixel', fill: t.mut }); c.edge();
  },
  wide(c, t, s) { hearth(c, t, s, { w: 860, h: 290, fx: 150, base: 262, fh: 222, x: 306, y: 138, size: 132, max: 330, bars: [306, 262, 30, 60, 18], facts: [[668, 66], [668, 132]] }); },                     // the fire leads, README width
  tall(c, t, s) { hearth(c, t, s, { w: 400, h: 512, fx: 200, base: 206, fh: 176, x: 200, y: 306, size: 104, max: 330, mid: true, bars: [29, 486, 30, 44, 11.55], facts: [[108, 400], [292, 400]] }); },            // the same, for phones
};
export default {
  name: 'streak', title: 'Streak', group: 'Live from GitHub', size: [W, H], about: 'How many days in a row you have contributed, your best run and your total.',
  styles: Object.keys(styles), needs: 'user', replaces: 'streak-stats', params: { tz: 'your time zone, like 5.5 for India', font: 'mono, for a terminal feel (wide and tall)' },
  load: async (q, gh) => gh.streak(q.user, q.tz),
  draw(q, t, d) { const c = new Card(W, H, label(d)); (styles[q.style] || styles.flame)(c, t, { ...d, q }); return String(c); },
};
