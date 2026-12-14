import { Card, f, measure } from '../../kit/svg.js';
import { mix, isDark } from '../../kit/themes.js';
const DEMO = `// the whole plan, so far
const me = {
  name: "Ada",
  makes: ["tools", "games", "mistakes"],
  coffee: Infinity,
};

async function day(hours = 24) {
  while (hours--) await learn(me);
  return ship("something small");
}`;
const KW = new Set('const let var function return if else for while do switch case break continue new class extends super this async await import from export default try catch finally throw typeof instanceof in of yield static get set public private protected interface type enum implements package def lambda pass with as not and or is None True False elif except raise global nonlocal self print fn pub mut impl struct trait use mod match loop ref where move crate go func defer chan map range select fallthrough nil make int float double char bool boolean void string long short unsigned signed auto include define namespace using template typename virtual override null undefined true false SELECT FROM WHERE INSERT UPDATE DELETE JOIN ON GROUP BY ORDER LIMIT AND OR NOT AS CREATE TABLE echo then fi done'.split(' '));
/** a small highlighter that is right most of the time for most languages */
export function tokens(src) { const out = []; let cls = null; const re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|(?:^|(?<=\s))#[^\n]*|--\s[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?\w*\b|\bInfinity\b)|([A-Za-z_$][\w$]*)(?=(\s*\()|)|(\s+)|([^\w\s"'`])/g; for (const m of src.matchAll(re)) { const s = m[0]; out.push([m[1] ? 'note' : m[2] ? 'str' : m[3] ? 'num' : m[4] ? KW.has(s) ? 'key' : m[5] !== undefined ? 'fn' : /^[A-Z]/.test(s) ? 'type' : 'id' : m[6] ? 'sp' : 'op', s]); } return out; }
const rows = src => { const R = [[]]; for (const [k, s] of tokens(src)) s.split('\n').forEach((p, i) => { if (i) R.push([]); if (p) R.at(-1).push([k, p]); }); return R; };
const M = { size: 15.5, font: 'mono', weight: 500 }, LH = 25;
const body = (c, R, x, y, P, nums) => { const g = nums ? measure(String(R.length), M) + 22 : 0; R.forEach((r, i) => { const Y = y + i * LH; if (nums) c.text(x + g - 22, Y, i + 1, { ...M, fill: P.dim, anchor: 'end' }); let X = x + g; for (const [k, s] of r) { if (k === 'sp') { X += measure(s.replace(/\t/g, '  '), M); continue; } X = c.text(X, Y, s, { ...M, fill: P[k], weight: k === 'key' ? 600 : 500 }); } }); };
const pal = t => ({ note: t.dim, str: t.c, num: t.hot, key: t.b, fn: t.a, type: t.sun, id: t.text, op: t.mut, dim: mix(t.dim, t.bg, .35) });
const wide = R => Math.max(...R.map(r => measure(r.map(x => x[1]).join('').replace(/\t/g, '  '), M)));
const styles = {
  window(c, t, R, q) { const n = q.numbers !== '0', g = n ? measure(String(R.length), M) + 22 : 0; c.w = Math.ceil(Math.max(340, wide(R) + g + 56)); c.h = 74 + R.length * LH; c.rect(.75, .75, c.w - 1.5, c.h - 1.5, { rx: 14, fill: t.bg, stroke: t.line, strokeWidth: 1.5 }); ['#FF5F57', '#FEBC2E', '#28C840'].forEach((k, i) => c.circle(24 + i * 20, 23, 6, { fill: k })); c.text(c.w / 2, 28, q.title || 'me.js', { size: 14, weight: 600, fill: t.mut, anchor: 'middle' }); body(c, R, 26, 66, pal(t), n); },
  gradient(c, t, R, q) { const w = Math.max(320, wide(R) + 60), h = 66 + R.length * LH; c.w = Math.ceil(w + 80); c.h = h + 76; const cl = c.clip(`<rect width="${c.w}" height="${c.h}" rx="20"/>`); c.group(`clip-path="${cl}"`, () => { c.rect(0, 0, c.w, c.h, { fill: c.linear([[0, t.a], [.55, t.b], [1, t.hot]], 0, 0, 1, 1) }); c.glow(c.w * .9, 0, c.w * .5, '#FFFFFF', .3); }); c.rect(40, 44, w, h, { rx: 14, fill: '#000000', opacity: .25, filter: c.blur(14) }); const D = isDark(t) ? t : { ...t, bg: '#FFFFFF' }; c.rect(40, 38, w, h, { rx: 14, fill: D.bg, opacity: .96 }); ['#FF5F57', '#FEBC2E', '#28C840'].forEach((k, i) => c.circle(62 + i * 20, 60, 6, { fill: k })); if (q.title) c.text(40 + w / 2, 65, q.title, { size: 14, weight: 600, fill: t.mut, anchor: 'middle' }); body(c, R, 66, 102, pal(D), false); },
  notebook(c, t, R, q) { const P = { note: '#8A8371', str: '#2E7D4F', num: '#C4491D', key: '#7A3FB0', fn: '#1B62B8', type: '#A06A00', id: '#26221A', op: '#6F6858', dim: '#B9AF98' }; c.w = Math.ceil(Math.max(360, wide(R) + 110)); c.h = 50 + R.length * LH + 16; c.rect(4, 6, c.w - 8, c.h - 8, { rx: 6, fill: '#000000', opacity: .22 }); c.rect(0, 0, c.w - 4, c.h - 6, { rx: 6, fill: '#FBF7EA' }); let d = ''; for (let y = 47; y < c.h - 12; y += LH) d += `M0 ${y}H${c.w - 4}`; c.path(d, { stroke: '#BFD4E6', strokeWidth: 1 }); c.line(58, 0, 58, c.h - 6, '#E58A8A', 1.4); for (let y = 40; y < c.h - 20; y += 74) c.circle(28, y, 8, { fill: t.bg }); body(c, R, 74, 41, P, false); },
  terminal(c, t, R, q) { c.w = Math.ceil(Math.max(340, wide(R) + 60)); c.h = 46 + R.length * LH; c.rect(0, 0, c.w, c.h, { rx: 10, fill: '#050805' }); const k = t.c, d = mix(k, '#050805', .4), p = { note: mix(k, '#050805', .55), str: mix(k, '#FFFFFF', .45), num: mix(k, '#FFFFFF', .6), key: mix(k, '#FFFFFF', .75), fn: k, type: k, id: k, op: d, dim: d }; body(c, R, 28, 40, p, false); },
};
export default { name: 'code', title: 'Code card', group: 'Blocks', size: [520, 300], about: 'A bit of code as a picture, coloured like your editor.', styles: Object.keys(styles), needs: '', replaces: 'Carbon screenshots', params: { code: 'your code, with %0A for a new line', title: 'file name', numbers: '0 to hide line numbers' },
  draw(q, t) { const s = String(q.code || DEMO).replace(/\r/g, '').replace(/\\n/g, '\n').slice(0, 2400).split('\n').slice(0, 40).map(l => [...l].slice(0, 110).join('')).join('\n'), c = new Card(520, 300, 'Code: ' + (q.title || 'snippet')); (styles[q.style] || styles.window)(c, t, rows(s), q); return String(c); } };
