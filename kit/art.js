import { f } from './svg.js';
import { mix } from './themes.js';
// ── fire ────────────────────────────────────────────────────────────────────
const OUT = [[52, 0], [58, 22], [78, 34], [88, 56], [99, 80], [94, 112], [70, 124], [62, 128], [56, 129], [50, 129], [22, 129], [4, 110], [5, 82], [6, 62], [18, 52], [24, 38], [28, 46], [30, 50], [34, 54], [42, 40], [52, 26], [52, 0]];
const DROP = [[50, 0], [60, 30], [92, 52], [92, 86], [92, 112], [74, 129], [50, 129], [26, 129], [8, 112], [8, 86], [8, 60], [40, 36], [50, 0]];
const shape = (P, sway, lift) => { const Q = P.map(([x, y]) => { const t = (1 - y / 129) ** 1.4; return f(x + sway * t, 1) + ' ' + f(y - lift * t, 1); }); let d = 'M' + Q[0]; for (let i = 1; i < Q.length; i += 3) d += 'C' + Q.slice(i, i + 3).join(' '); return d + 'Z'; };
const sway = (P, a, b, dur, still) => still ? '' : `<animate attributeName="d" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1" values="${[[0, 0], [a, b], [0, b * .3], [-a * .8, -b * .5], [0, 0]].map(([s, l]) => shape(P, s, l)).join(';')}"/>`;
/** a flame standing on (x, base), h px tall; three layers that lick at different speeds, plus sparks */
export function flame(c, x, base, h, { hot = '#FF5A2A', sun = '#FFD36B', core = '#FFF7DC', sparks = 7, still = false, glow = .55, seed = 3, beat = 0 } = {}) {
  const k = h / 129; if (glow) c.glow(x, base - h * .42, h * 1.05, hot, glow);
  const G = [c.linear([[0, mix(hot, '#FF1F4B', .35)], [.55, hot], [1, mix(hot, '#FFB03A', .35)]]), c.linear([[0, mix(hot, sun, .35)], [1, mix(hot, sun, .75)]]), c.linear([[0, sun], [1, mix(sun, core, .45)]]), core];
  if (sparks && !still) { c.css(`@keyframes sp{0%{transform:translate(0,0) scale(1);opacity:0}15%{opacity:1}100%{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}`); let s = seed; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < sparks; i++) c.circle(x + (rnd() - .5) * h * .42, base - h * (.45 + rnd() * .35), h * (.011 + rnd() * .014), { fill: i % 2 ? sun : mix(hot, sun, .45), style: `--x:${f((rnd() - .5) * h * .3)}px;--y:${f(-h * (.35 + rnd() * .35))}px;transform-box:fill-box;transform-origin:center;animation:sp ${f(beat || 1.6 + rnd() * 1.8)}s ${f(-rnd() * 3)}s ease-out infinite` }); }
  const layer = (P, s, fill, a, b, dur, dy = 0) => c.add(`<g transform="translate(${f(x - 50 * k * s)} ${f(base - 129 * k * s - dy * k)}) scale(${f(k * s, 4)})"><path fill="${fill}" d="${shape(P, 0, 0)}">${sway(P, a, b, dur, still)}</path></g>`);
  const D = beat ? [beat, beat, beat / 2, beat / 2] : [2.3, 1.7, 1.25, 1];        // beat = every part repeats after that many seconds
  layer(OUT, 1, G[0], 9, 7, D[0]); layer(OUT, .68, G[1], -8, 9, D[1], 2); layer(DROP, .4, G[2], 9, 12, D[2], 4); layer(DROP, .2, G[3], -7, 10, D[3], 6);
}
/** 8-bit fire: rows of heat values, drawn as squares, four frames */
export function pixelFire(c, x, base, px, { hot = '#FF5A2A', sun = '#FFD36B', cols = 12, rows = 14, frames = 4 } = {}) {
  const pal = [mix(hot, '#7A0E1E', .55), mix(hot, '#FF1F4B', .3), hot, mix(hot, sun, .5), sun, '#FFF7DC'];
  c.css(`@keyframes pf{0%,${f(100 / frames - .01)}%{opacity:1}${f(100 / frames)}%,100%{opacity:0}}`);
  for (let fr = 0; fr < frames; fr++) { const P = pal.map(() => ''); let s = 11 + fr * 97; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let cx = 0; cx < cols; cx++) { const m = 1 - Math.abs(cx - (cols - 1) / 2) / (cols / 2), H = Math.max(1, Math.round((m ** .8) * rows * (.72 + rnd() * .34)));
      for (let r = 0; r < H; r++) { const heat = Math.min(5, Math.max(0, Math.floor((1 - r / H) * 5.2 * (m * .55 + .5) + rnd() * .8 - .2))); P[heat] += `M${f(x + (cx - cols / 2) * px)} ${f(base - (r + 1) * px)}h${f(px + .3)}v${f(px + .3)}h${f(-px - .3)}z`; } }
    c.add(`<g style="animation:pf ${f(frames * .13)}s ${f(-(frames - fr) * .13)}s steps(1) infinite"${fr ? ' opacity="0"' : ''}>${P.map((d, i) => d && `<path d="${d}" fill="${pal[i]}"/>`).join('')}</g>`); }
}
import { polar } from './svg.js';
/** a round photo, or a coloured disc with the first letter when there is none */
export function face(c, x, y, r, pic, name = '?', tint = '#6EA8FF') {
  if (pic) { c.add(`<image href="${pic}" x="${f(x - r)}" y="${f(y - r)}" width="${f(2 * r)}" height="${f(2 * r)}" clip-path="${c.clip(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`)}" preserveAspectRatio="xMidYMid slice"/>`); return; }
  c.circle(x, y, r, { fill: c.linear([[0, mix(tint, '#FFFFFF', .35)], [1, mix(tint, '#000000', .25)]], 0, 0, 1, 1) }); c.text(x, y + r * .36, (name[0] || '?').toUpperCase(), { size: r, weight: 700, fill: '#FFFFFF', anchor: 'middle' });
}
/** generated artwork, always the same for the same name */
export function cover(c, x, y, w, h, name, pal) {
  let s = 7; for (const k of name) s = (s * 33 + k.charCodeAt(0)) >>> 0; const r = () => (s = s * 16807 % 2147483647) / 2147483647; s = s % 2147483646 + 1; r(); const k = Math.floor(r() * 6), [A, B, C] = r() < .5 ? pal : [pal[1], pal[2], pal[0]];
  c.rect(x, y, w, h, { fill: c.linear([[0, mix(A, '#000000', .25)], [1, mix(B, '#000000', .35)]], 0, 0, 1, 1) });
  if (k === 0) for (let i = 7; i >= 0; i--) c.circle(x + w * .78, y + h * .95, 22 + i * h * .16, { stroke: mix(C, '#FFFFFF', i / 12), strokeWidth: 9, opacity: f(.85 - i * .09) });
  if (k === 1) for (let i = 0; i < 5; i++) { let d = `M${x} ${f(y + h * (.3 + i * .16))}`; const a = 8 + r() * 12; for (let X = 0; X < w; X += 60) d += `q15 ${f(-a)} 30 0t30 0`; c.path(d + `V${y + h}H${x}Z`, { fill: mix(i % 2 ? B : C, A, i / 6), opacity: .55 }); }
  if (k === 2) for (let i = 0; i < w / 26; i++) for (let j = 0; j < h / 26; j++) if (r() < .62) { const X = x + i * 26, Y = y + j * 26, o = { fill: [A, B, C, '#FFFFFF'][Math.floor(r() * 4)], opacity: f(.35 + r() * .55) }; r() < .5 ? c.path(`M${X} ${Y}h26v26z`, o) : c.path(`M${X} ${Y}v26a26 26 0 0 0 26-26z`, o); }
  if (k === 3) for (let i = 0; i < 9; i++) { const X = x + r() * w, Y = y + r() * h, z = 14 + r() * 48; c.circle(X, Y, z, { fill: c.radial([[0, mix([A, B, C][i % 3], '#FFFFFF', .4)], [1, [A, B, C][i % 3], .0]]) }); }
  if (k === 4) for (let i = 0; i < 15; i++) { const X = x + w * i / 14, H = h * (.25 + r() * .7); c.rect(X - w / 34, y + h - H, w / 17, H, { rx: 5, fill: mix([A, B, C][i % 3], '#FFFFFF', .15), opacity: .85 }); }
  if (k === 5) for (let i = 0; i < 11; i++) { const X = x - h + i * w / 8; c.path(`M${f(X)} ${y + h}L${f(X + h)} ${y}h${f(w / 18)}L${f(X + w / 18)} ${y + h}z`, { fill: [C, '#FFFFFF', B][i % 3], opacity: f(.25 + (i % 3) * .2) }); }
}
