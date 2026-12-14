import { createRequire } from 'node:module';
import { dots } from './pixel.js';
import { translate } from './lang.js';
let MODE = { type: '', lang: '' };
/** draw something with other lettering or in another language. Drawing is synchronous, so this never leaks into another card */
export function withMode(m, fn) { const old = MODE; MODE = { type: m.type || '', lang: m.lang || '' }; try { return fn(); } finally { MODE = old; } }
const face = (font, size) => MODE.type === 'pixel' && font !== 'pixel' ? ['pixel', size * .64] : MODE.type === 'mono' && font === 'sans' ? ['mono', size * .92] : MODE.type === 'serif' && (font === 'sans' || font === 'mono') ? ['serif', size * 1.05] : [font, size];
const FONTS = createRequire(import.meta.url)('./fonts.json');
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const f = (v, d = 2) => { const s = (+v).toFixed(d); return s.includes('.') ? s.replace(/\.?0+$/, '').replace(/^-0$/, '0') : s; };
const near = (face, w) => { const ks = Object.keys(FONTS[face].w).map(Number); return ks.reduce((a, b) => Math.abs(b - w) < Math.abs(a - w) ? b : a); };
const other = ch => (/\p{Extended_Pictographic}|[ᄀ-ᇿ⺀-鿿가-힯＀-￯]/u.test(ch) ? 1000 : /\p{Mn}/u.test(ch) ? 0 : /\p{Mc}/u.test(ch) ? 330 : 620);   // width guess for letters we do not carry

/** width of a string in px */
export function measure(str, { size = 14, weight = 500, font = 'sans', track = 0 } = {}) {
  if (MODE.type) [font, size] = face(font, size); if (MODE.lang) str = translate(String(str), MODE.lang);
  if (font === 'pixel') return dots(str).cols * size / 7;
  const F = FONTS[font], G = F.w[near(font, weight)]; let x = 0, p = '';
  for (const ch of String(str)) { x += (G[ch] ? G[ch][0] + (F.k[p + ch] || 0) : other(ch)) + track; p = ch; }
  return Math.max(0, x - track) * size / 1000;
}
/** shorten with an ellipsis so it fits */
export function fit(str, max, o) { str = String(str); if (measure(str, o) <= max) return str; let s = [...str]; while (s.length && measure(s.join('').trimEnd() + '…', o) > max) s.pop(); return s.join('').trimEnd() + '…'; }
/** break into lines that fit */
export function wrap(str, max, o, lines = 9) {
  const out = []; let cur = '';
  for (const w of String(str).split(/\s+/)) { const t = cur ? cur + ' ' + w : w; if (measure(t, o) <= max || !cur) cur = t; else { out.push(cur); cur = w; } }
  if (cur) out.push(cur);
  return out.length > lines ? [...out.slice(0, lines - 1), fit(out.slice(lines - 1).join(' '), max, o)] : out.map(l => fit(l, max, o));
}

export class Card {
  constructor(w, h, label = '') { this.w = w; this.h = h; this.label = label; this.glyphs = new Map(); this.defs = []; this.styles = []; this.out = []; this.n = 0; let k = 7; for (const c of label + w + 'x' + h) k = (k * 31 + c.charCodeAt(0)) >>> 0; this.p = 'r' + k.toString(36); }
  id(x = '') { return this.p + x + (this.n++).toString(36); }
  def(s) { this.defs.push(s); return this; }
  css(s) { if (!this.styles.includes(s)) this.styles.push(s); return this; }
  add(...s) { this.out.push(...s); return this; }
  /** everything drawn inside fn is wrapped in <g attrs> */
  group(attrs, fn) { const keep = this.out; this.out = []; fn(this); const inner = this.out.join(''); this.out = keep; this.out.push(`<g ${attrs}>${inner}</g>`); return this; }
  at(o = {}) { let s = ''; for (const [k, v] of Object.entries(o)) if (v !== undefined && v !== null && v !== false) s += ` ${k === 'pathLength' ? k : k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}="${typeof v === 'number' ? f(v, 3) : esc(v)}"`; return s; }
  rect(x, y, w, h, o = {}) { return this.add(`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${this.at(o)}/>`); }
  circle(x, y, r, o = {}) { return this.add(`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"${this.at(o)}/>`); }
  path(d, o = {}) { return this.add(`<path d="${d}"${this.at({ fill: 'none', ...o })}/>`); }
  line(x1, y1, x2, y2, stroke, sw = 1, o = {}) { return this.path(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, { stroke, strokeWidth: sw, ...o }); }
  stops(s) { return s.map(([o, c, a]) => `<stop offset="${o}" stop-color="${esc(c)}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join(''); }
  linear(s, x1 = 0, y1 = 0, x2 = 0, y2 = 1, user = false) { const i = this.id('l'); this.def(`<linearGradient id="${i}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"${user ? ' gradientUnits="userSpaceOnUse"' : ''}>${this.stops(s)}</linearGradient>`); return `url(#${i})`; }
  radial(s, o = '') { const i = this.id('g'); this.def(`<radialGradient id="${i}" ${o}>${this.stops(s)}</radialGradient>`); return `url(#${i})`; }
  clip(inner) { const i = this.id('c'); this.def(`<clipPath id="${i}">${inner}</clipPath>`); return `url(#${i})`; }
  mask(inner) { const i = this.id('m'); this.def(`<mask id="${i}">${inner}</mask>`); return `url(#${i})`; }
  blur(sd) { const i = this.id('b'); this.def(`<filter id="${i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter>`); return `url(#${i})`; }
  /** soft light: a radial fade, far cheaper than a blur */
  glow(x, y, r, color, a = .5, ry = r) { return this.add(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(ry)}" fill="${this.radial([[0, color, a], [.45, color, a * .38], [1, color, 0]])}"/>`); }
  /** draws text, returns the x where it ended */
  text(x, y, str, o = {}) {
    let { size = 14, weight = 500, fill = '#fff', font = 'sans', anchor = 'start', track = 0, max, ...rest } = o; str = String(str); if (MODE.lang) str = translate(str, MODE.lang);
    if (max) str = fit(str, max, { size, weight, font, track });
    const W = measure(str, { size, weight, font, track }); if (MODE.type) [font, size] = face(font, size); if (anchor === 'middle') x -= W / 2; else if (anchor === 'end') x -= W;
    if (/[\u0590-\u08FF\u0900-\u0DFF\u0E00-\u0FFF]/.test(str)) { this.add(`<text x="${f(anchor === 'middle' ? x + W / 2 : anchor === 'end' ? x + W : x)}" y="${f(y)}" font-size="${f(size)}" font-weight="${weight}"${anchor === 'start' ? '' : ` text-anchor="${anchor}"`} font-family="system-ui,-apple-system,'Segoe UI','Noto Sans',sans-serif"${this.at({ fill, ...rest })}>${esc(str)}</text>`); return x + W; }
    if (font === 'pixel') { const q = size / 7; let d = ''; for (const [c, r] of dots(str).dots) d += `M${f(x + c * q)} ${f(y - size + r * q)}h${f(q * 1.02)}v${f(q * 1.02)}h${f(-q * 1.02)}z`; this.path(d, { fill, ...rest }); return x + W; }
    const F = FONTS[font], w = near(font, weight), G = F.w[w], k = size / 1000; let p = 0, prev = '', use = '', raw = [];
    for (const ch of str) {
      const g = G[ch];
      if (g) { p += F.k[prev + ch] || 0; if (g[1]) { const i = this.p + font[0] + (font === 'sans' ? 'a' : font[1]) + w / 100 + ch.codePointAt(0).toString(36); this.glyphs.set(i, g[1]); use += `<use href="#${i}"${p ? ` x="${Math.round(p)}"` : ''}/>`; } p += g[0] + track; }
      else { raw.push([p, ch]); p += other(ch) + track; }
      prev = ch;
    }
    if (use) this.add(`<g${this.at({ fill, ...rest })} transform="matrix(${f(k, 5)} 0 0 ${f(-k, 5)} ${f(x)} ${f(y)})">${use}</g>`);
    if (raw.length) { let runs = [], last = null; for (const [q, ch] of raw) { if (last && Math.abs(last.e - q) < 1) { last.s += ch; last.e = q + other(ch) + track; } else runs.push(last = { x: q, s: ch, e: q + other(ch) + track }); } for (const u of runs) this.add(`<text x="${f(x + u.x * k)}" y="${f(y)}" font-size="${f(size)}" font-weight="${weight}" font-family="system-ui,-apple-system,'Segoe UI','Noto Sans',sans-serif"${this.at({ fill, ...rest })}>${esc(u.s)}</text>`); }
    return x + W;
  }
  toString() {
    const gl = [...this.glyphs].map(([k, d]) => `<path id="${k}" d="${d}"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${f(this.w)}" height="${f(this.h)}" viewBox="0 0 ${f(this.w)} ${f(this.h)}" fill="none" role="img" aria-label="${esc(this.label)}"><title>${esc(this.label)}</title><style>${this.styles.join('')}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style><defs>${gl}${this.defs.join('')}</defs>${this.out.join('')}</svg>`;
  }
}
/** the standard card background; returns the clip that keeps art inside the corners. A theme can bring its own surface, and so can the address */
export function shell(c, t, q = {}) {
  const L = t.look || {}, b = q.border !== false, sw = !b ? 0 : q.stroke !== undefined ? Math.min(8, Math.max(0, +q.stroke)) : L.w ?? 1.5, sh = q.shadow === 'none' ? 0 : q.shadow === 'hard' ? L.shadow || 6 : L.shadow || 0, i = sw / 2, r = q.radius ?? L.r ?? 18, W = c.w - sh, H = c.h - sh, cut = q.radius === undefined ? L.cut || 0 : 0, edge = L.edge || t.line, fx = q.pattern ? (q.pattern === 'none' ? '' : q.pattern) : L.fx || '';
  const box = cut ? `<path d="M${i + cut} ${i}H${W - i}V${H - i - cut}L${W - i - cut} ${H - i}H${i}V${i + cut}z"` : `<rect x="${f(i)}" y="${f(i)}" width="${f(W - 2 * i)}" height="${f(H - 2 * i)}" rx="${f(r)}"`, clip = c.clip(box + '/>');
  if (sh) c.add(`<g transform="translate(${sh} ${sh})">${box} fill="${edge}"${b ? ` stroke="${edge}" stroke-width="${sw}"` : ''}/></g>`);
  if (!q.clear) c.add(`${box} fill="${q.flat || t.bg === t.bg2 ? t.bg : c.linear([[0, t.bg2], [1, t.bg]], 0, 0, .35, 1)}"/>`);
  if (fx && !q.clear) c.group(`clip-path="${clip}"`, () => surface(c, t, fx, W, H));
  if (q.glow) { const g = Math.min(100, Math.max(0, +q.glow)) / 100; c.group(`clip-path="${clip}" opacity="${f(g)}"`, () => c.add(`${box} stroke="${t.a}" stroke-width="${f(8 + g * 16)}" filter="${c.blur(5 + g * 7)}"/>`)); }
  c.edge = () => { if (fx === 'scan') { const k = c.id('s'); c.def(`<pattern id="${k}" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1.500" fill="#000" opacity=".3"/></pattern>`); c.group(`clip-path="${clip}"`, () => c.rect(0, 0, W, H, { fill: `url(#${k})` })); } if (!b) return; if (fx === 'bevel') { c.path(`M1 ${H - 1}V1H${W - 1}`, { stroke: '#FFFFFF', strokeWidth: 2.4 }); c.path(`M${W - 1} 1V${H - 1}H1`, { stroke: '#4A4A4A', strokeWidth: 2.4 }); c.path(`M3.500 ${H - 4}V3.500H${W - 4}`, { stroke: '#DFDFDF', strokeWidth: 1.6 }); return; } if (sw) c.add(`${box} stroke="${q.glow ? t.a : edge}" stroke-width="${sw}"/>`); if (fx === 'double') c.rect(5.5, 5.5, W - 11, H - 11, { stroke: edge, strokeWidth: 2.4 }); };
  return clip;
}
/** textures that sit between the background and the words, quiet enough to read over */
function surface(c, t, fx, W, H) {
  const pat = (w, inner) => { const k = c.id('x'); c.def(`<pattern id="${k}" width="${w}" height="${w}" patternUnits="userSpaceOnUse">${inner}</pattern>`); c.rect(0, 0, W, H, { fill: `url(#${k})` }); };
  if (fx === 'dots') pat(14, `<circle cx="2" cy="2" r="1.200" fill="${t.mut}" opacity=".28"/>`);
  if (fx === 'grid') pat(22, `<path d="M22 0H0V22" stroke="${t.mut}" stroke-width=".8" opacity=".2"/>`);
  if (fx === 'lines') pat(9, `<path d="M-2 11L11-2" stroke="${t.a}" stroke-width="1" opacity=".13"/>`);
  if (fx === 'pixels') pat(8, `<rect width="3.500" height="3.500" fill="${t.mut}" opacity=".1"/>`);
  if (fx === 'spot') c.glow(W * .5, -H * .1, W * .62, t.a, .2, H * .75);
  if (fx === 'glass') { c.glow(W * .12, H * .9, W * .42, t.b, .5, H * .9); c.glow(W * .86, H * .1, W * .42, t.a, .5, H * .9); c.rect(0, 0, W, H * .5, { fill: c.linear([[0, '#FFFFFF', .16], [1, '#FFFFFF', .02]]) }); }
  if (fx === 'mesh') [[.08, .05, t.a, .2], [.95, .1, t.b, .22], [.75, 1.05, t.c, .18], [.2, 1.1, t.hot, .16]].forEach(([x, y, k, o]) => c.glow(W * x, H * y, W * .42, k, o, H * .85));
  if (fx === 'bauhaus') { c.circle(W - 22, H - 18, 54, { fill: t.a, opacity: .16 }); c.path(`M${W - 150} ${H}l46-64 46 64z`, { fill: t.sun, opacity: .22 }); c.rect(0, 0, W, 7, { fill: t.b, opacity: .9 }); }
  if (fx === 'swiss') { c.rect(0, 0, W, 6, { fill: t.text }); c.rect(0, 0, W * .22, 6, { fill: t.a }); }
  if (fx === 'tone') for (let i = 0; i < 11; i++) { const z = 8 * (1 - i / 11) * .95; c.path(`M${f(W - 4 - i * 8)} ${i % 2 ? 4 : 0}V${H}`, { stroke: t.text, strokeWidth: z, strokeLinecap: 'round', strokeDasharray: '0 8', opacity: .13 }); }
  if (fx === 'blueprint') { pat(16, `<path d="M16 0H0V16" stroke="#FFF" stroke-width=".6" opacity=".16"/>`); [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]].forEach(([x, y]) => c.path(`M${x - 5} ${y}h10M${x} ${y - 5}v10`, { stroke: '#FFFFFF', strokeWidth: 1.2, opacity: .8 })); }
  if (fx === 'horizon') { const h = H * .66; c.glow(W * .5, h, W * .4, t.hot, .35, H * .4); let d = ''; for (let i = -9; i <= 9; i++) d += `M${f(W / 2 + i * 16)} ${f(h)}L${f(W / 2 + i * 92)} ${H}`; for (let i = 0; i < 5; i++) d += `M0 ${f(h + (H - h) * (i / 5) ** 1.8)}H${W}`; c.path(d, { stroke: t.a, strokeWidth: 1, opacity: .28 }); }
  if (fx === 'leaf') { const leaf = (x, y, r, s) => c.path(`M0 0C${14 * s}-${26 * s} ${44 * s}-${26 * s} ${58 * s} 0C${44 * s} ${26 * s} ${14 * s} ${26 * s} 0 0zM0 0H${58 * s}`, { fill: t.a, opacity: .12, stroke: t.a, strokeWidth: 1, transform: `translate(${f(x)} ${f(y)}) rotate(${r})` }); leaf(W + 4, H - 6, 200, 1.3); leaf(W - 8, H + 6, 240, 1.2); leaf(W + 8, H - 46, 170, 1); }
}
export const num = n => n === null || n === undefined || Number.isNaN(+n) ? '–' : Math.round(+n).toLocaleString('en-US');
export const short = n => { n = +n; const a = Math.abs(n); return a >= 1e9 ? f(n / 1e9, a >= 1e10 ? 0 : 1) + 'B' : a >= 1e6 ? f(n / 1e6, a >= 1e7 ? 0 : 1) + 'M' : a >= 1e4 ? f(n / 1e3, a >= 1e5 ? 0 : 1) + 'k' : num(n); };
export const rng = s => { let h = 1779033703; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
export const polar = (x, y, r, deg) => [x + r * Math.sin(deg * Math.PI / 180), y - r * Math.cos(deg * Math.PI / 180)];
export const arc = (x, y, r, a, b) => { const [p, q] = [polar(x, y, r, a), polar(x, y, r, b)]; return `M${f(p[0])} ${f(p[1])}A${f(r)} ${f(r)} 0 ${b - a > 180 ? 1 : 0} 1 ${f(q[0])} ${f(q[1])}`; };
/** a smooth line through points, without overshoot */
export function smooth(P) {
  if (P.length < 2) return ''; const n = P.length, m = [], s = []; for (let i = 0; i < n - 1; i++) s.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  m[0] = s[0]; m[n - 1] = s[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]);
  let d = `M${f(P[0][0])} ${f(P[0][1])}`; for (let i = 0; i < n - 1; i++) { const h = (P[i + 1][0] - P[i][0]) / 3; d += `C${f(P[i][0] + h)} ${f(P[i][1] + m[i] * h)} ${f(P[i + 1][0] - h)} ${f(P[i + 1][1] - m[i + 1] * h)} ${f(P[i + 1][0])} ${f(P[i + 1][1])}`; } return d;
}
