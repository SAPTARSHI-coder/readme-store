// The one door in: cleans what people typed, gets the data, draws, and turns every failure into a readable card.
import { COMPONENTS } from '../components/index.js';
import { THEMES, mix, lum } from './themes.js';
import { Card, shell, wrap, measure, withMode } from './svg.js';
import { LANGS } from './lang.js';
import { DEMO } from './demo.js';
import { icon } from './icons.js';
import * as gh from './github.js';
const HEX = new Set(['color', 'color2', 'bg', 'fg', 'accent', 'accent2', 'accent3', 'hair', 'eyes', 'skin', 'wear', 'trim', 'light']), NUM = new Set(['radius', 'size', 'width', 'height', 'crop', 'speed', 'pause', 'hold', 'perline', 'count', 'weight', 'tz', 'n', 'days', 'columns', 'digits', 'max', 'base', 'stroke', 'glow', 'scale']), PICK = { motion: ['subtle', 'normal', 'hyper', 'static'], type: ['geist', 'mono', 'serif', 'pixel'], lang: Object.keys(LANGS), pattern: ['none', 'dots', 'grid', 'lines', 'tone', 'spot', 'mesh', 'glass', 'scan'], shadow: ['none', 'hard'], align: ['left', 'center'], font: ['sans', 'mono', 'serif', 'italic', 'pixel'], units: ['c', 'f'], __proto__: null };
export const hex = v => { const m = String(v).trim().match(/^#?([\da-f]{3}|[\da-f]{6})$/i); return m ? '#' + (m[1].length === 3 ? [...m[1]].map(c => c + c).join('') : m[1]).toUpperCase() : ''; };
/** keep only what a component can use, in the shape it expects */
export function clean(raw) {
  const q = Object.create(null);
  for (const [k, v0] of raw instanceof URLSearchParams ? raw : Object.entries(raw || {})) {
    if (!/^[a-z][a-z\d]{0,15}$/i.test(k) || v0 === undefined || v0 === null) continue;
    let v = String(v0).replace(/[^\P{C}\n\t‍]/gu, '').slice(0, k === 'code' ? 4000 : 1200);
    if (HEX.has(k)) v = hex(v); else if (NUM.has(k)) v = v.trim() !== '' && Number.isFinite(+v) ? String(Math.max(-1e4, Math.min(1e6, +v))) : ''; else if (PICK[k]) v = PICK[k].includes(v) ? v : '';
    if (!/[^\s;:,|]/.test(v)) v = '';        // only spaces and separators: the same as leaving it out
    if (v !== '' || k === 'label' || k === 'sub') q[k] = v;
  }
  if (q.border !== undefined) q.border = q.border !== '0' && q.border !== 'false'; if (q.clear !== undefined) q.clear = q.clear === '1' || q.clear === 'true'; if (q.radius !== undefined) q.radius = Math.max(0, Math.min(150, +q.radius));
  return q;
}
/** a named theme, with any colours you changed; the colours in between follow along */
export function theme(q) {
  const t = { ...(Object.hasOwn(THEMES, q.theme || '') ? THEMES[q.theme] : THEMES.midnight) };
  if (q.bg) { const dark = lum(q.bg) < .2, fg = q.fg || (dark === lum(t.bg) < .2 ? t.text : dark ? '#F3F6FC' : '#1B2128'); Object.assign(t, { bg: q.bg, bg2: mix(q.bg, dark ? '#FFFFFF' : '#000000', dark ? .05 : .03), text: fg }); }
  if (q.fg) t.text = q.fg; if (q.bg || q.fg) Object.assign(t, { mut: mix(t.text, t.bg, .33), dim: mix(t.text, t.bg, .55), line: mix(t.bg, t.text, .15) });
  // some themes have hard black edges. Those stay on the outside of a card; anything empty inside it gets a soft tone
  if ((Math.max(lum(t.line), lum(t.bg)) + .05) / (Math.min(lum(t.line), lum(t.bg)) + .05) > 4) { t.look = { ...t.look, edge: t.look?.edge || t.line }; t.line = mix(t.bg, t.text, .17); }
  if (q.accent) t.a = q.accent; if (q.accent2) t.b = q.accent2; if (q.accent3) t.c = q.accent3; return t;
}
export function oops(title, hint, t) { const L = wrap(title, 300, { size: 17, weight: 700 }, 3), c = new Card(420, 74 + L.length * 22, `${title}. ${hint}`); shell(c, t, {}); c.rect(24, 24, 44, 44, { rx: 13, fill: mix(t.bg, t.hot, .2) }); icon(c, 'plug-zap', 35, 35, 22, t.hot); L.forEach((l, i) => c.text(86, 42 + i * 22, l, { size: 17, weight: 700, fill: t.text })); if (hint) c.text(86, 44 + L.length * 22, hint, { size: 14, fill: t.mut, max: 310 }); c.edge(); return String(c); }
// GitHub gives up on slow pictures after a few seconds, so a server answers in time and finishes fetching for the next visitor
const LIMIT = +process.env.CARD_WAIT || (process.env.VERCEL ? 3600 : 20000), soon = p => { let t; const late = new Promise((_, no) => { t = setTimeout(() => no(new gh.Oops('Drawing this for the first time', 'Reload in a few seconds')), LIMIT); }); p = Promise.resolve(p); const rest = p.catch(() => {}); globalThis[Symbol.for('@vercel/request-context')]?.get?.()?.waitUntil?.(rest); return Promise.race([p, late]).finally(() => clearTimeout(t)); };
const PACE = { subtle: 1.9, hyper: .5 };
/** speed and size, applied to the finished picture so every piece understands them */
export function finish(svg, q) {
  const k = PACE[q.motion]; if (k) { const s = v => String(+(v * k).toFixed(3)); svg = svg.replace(/(animation:[\w-]+ )([\d.]+)s( -?[\d.]+s)?/g, (m, a, d, e) => `${a}${s(d)}s${e ? ' ' + s(parseFloat(e)) + 's' : ''}`).replace(/\b(dur|begin)="(-?[\d.]+)s"/g, (m, a, d) => `${a}="${s(d)}s"`); }
  if (q.motion === 'static') svg = svg.replace(/<animate(Transform|Motion)?\b[^>]*\/>/g, '').replace(/<animateMotion\b[^>]*>.*?<\/animateMotion>/g, '').replace('<style>', '<style>*{animation:none!important}');
  if (q.crop) svg = svg.replace(/ width="([\d.]+)" height="([\d.]+)" viewBox="0 0 ([\d.]+) ([\d.]+)"/, (m, w, h, vw, vh) => { const c = Math.max(120, Math.min(+vw, +q.crop)); return ` width="${c}" height="${h}" viewBox="0 0 ${c} ${vh}"`; });        // keep the left part: a phone version of a wide title
  if (q.scale) { const z = Math.min(3, Math.max(.3, +q.scale)); svg = svg.replace(/ width="([\d.]+)" height="([\d.]+)"/, (m, w, h) => ` width="${+(w * z).toFixed(1)}" height="${+(h * z).toFixed(1)}"`); }
  return svg;
}
/** returns { svg, ok, live, status } and never throws */
export async function render(name, raw, { demo = false } = {}) {
  const q = clean(raw), t = theme(q), m = COMPONENTS.get(name); if (!m) return { svg: oops('No component by that name', 'Open the gallery to see them all', t), ok: false, live: false, status: 404 };
  if (!m.styles.includes(q.style)) q.style = m.styles[0];
  try {
    const only = (process.env.ONLY_USERS || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean), who = q.user || (q.repo || '').split('/')[0];
    if (!demo && only.length && (m.needs === 'user' || m.needs === 'repo' || q.live) && who && !only.includes(who.toLowerCase())) throw new gh.Oops('This server is private', 'Run your own, it is free');
    const data = demo ? await DEMO[name]?.(q) ?? {} : m.load ? await soon(m.load(q, gh)) : {};
    return { svg: finish(withMode({ type: q.type && q.type !== 'geist' ? q.type : q.type ? '' : t.type, lang: q.lang === 'en' ? '' : q.lang }, () => m.draw(q, t, data)), q), ok: true, live: !!m.load && !demo, status: 200 };
  } catch (e) { const mine = e instanceof gh.Oops; if (!mine) console.error(`[${name}]`, e); return { svg: oops(mine ? e.message : 'This card hit a problem', mine ? e.hint : 'It will try again by itself', t), ok: false, live: true, status: 200 }; }
}
