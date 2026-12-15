// Web requests in, pictures out. Used by the local server and by Vercel.
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { render, finish } from './render.js';
import { COMPONENTS, GROUPS } from '../components/index.js';
import { THEMES, THEME_SETS } from './themes.js';
import { LANGS } from './lang.js';
import { LOGOS, SOCIAL } from './logos.js';
import { LUCIDE } from './icons.js';
import { WORLDS } from '../worlds/index.js';
import { deal, words } from './shuffle.js';
import { HAIR, MOOD, WEAR, EXTRA } from './hero.js';
import { SCENES } from '../loops/scenes.js';
import { roast } from './roast.js';
import { find } from './logos.js';
import * as gh from './github.js';
import { worldPage, worldsPage, heroes, sitemap, facts, isWorld } from './pages.js';
const ROOT = new URL('../', import.meta.url), SAFE = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' };
export const catalogue = () => ({ worlds: Object.fromEntries(Object.entries(WORLDS).map(([k, w]) => [k, { title: w.title, kind: w.kind, about: w.about, line: w.line, who: w.who }])), maker: { cut: HAIR, mood: MOOD, outfit: WEAR, extra: EXTRA }, loops: Object.fromEntries(Object.entries(SCENES).map(([k, s]) => [k, { title: s.title, kind: s.world || s.kind || 'life' }])), groups: GROUPS, themes: THEMES, sets: THEME_SETS, langs: LANGS, logos: Object.entries(LOGOS).map(([k, v]) => [k, v[0]]), social: Object.entries(SOCIAL).map(([k, v]) => [k, v[0]]), lines: Object.keys(LUCIDE), components: Object.fromEntries([...COMPONENTS].map(([k, m]) => [k, { title: m.title, about: m.about, styles: m.styles, needs: m.needs, params: m.params, replaces: m.replaces, size: m.size }])) });
/** a private server only answers about its own people */
const allowed = user => { if (process.env.ONLY_USERS && !process.env.ONLY_USERS.toLowerCase().split(',').map(s => s.trim()).includes(user.toLowerCase())) throw new gh.Oops('This server is private', 'Run your own, it is free'); };
/** whose account a username is, so nobody takes home a stranger's numbers */
export async function who(user) { allowed(user); const p = await gh.basics(user); return { user: p.user, name: p.name, pic: p.avatarUrl }; }
/** the year behind /season, without the long lists */
export async function year(user, q) { allowed(user); const { langs, ...s } = await gh.season(user, q.get('year'), q.get('tz')); return { ...s, langs: langs.length }; }
/** what the roast page needs: the verdict, the old page, and enough to build a better one */
export async function report(user) {
  allowed(user); const [p, md, html] = await Promise.all([gh.basics(user), gh.readme(user), gh.readmeHtml(user)]), m = new Map(); p.list.forEach(r => r.langs.forEach(([n, , s]) => m.set(n, (m.get(n) || 0) + Math.sqrt(s)))); const stack = [...m].sort((a, b) => b[1] - a[1]).map(([n]) => find(n)).filter((k, i, A) => k && A.indexOf(k) === i).slice(0, 10), W = Object.keys(WORLDS); let h = 7; for (const c of p.user) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return { user: p.user, name: p.name, bio: p.bio.slice(0, 160), stack: stack.join(','), repos: p.list.filter(r => r.name.toLowerCase() !== p.user.toLowerCase()).slice(0, 2).map(r => `${p.user}/${r.name}`), world: W[h % W.length], html: html.slice(0, 600000), ...roast(md, p) };
}
const TYPE = { __proto__: null, html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', woff2: 'font/woff2', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml' };
/** a page with its shared head, header and footer put in */
const page2 = new Map(), whole = async (n, made) => { const get = f => readFile(new URL(`gallery/${f}.html`, ROOT), 'utf8'), [t0, ...P] = await Promise.all([made || get(n), ...['_head', '_nav', '_foot'].map(get)]), t = t0.replaceAll('{{year}}', gh.seasonYear('', new Date().toISOString())).replace('<!--heroes-->', heroes); page2.set(n, t); return ['head', 'nav', 'foot'].reduce((a, k, i) => a.replace(`<!--${k}-->`, () => P[i].trim()), t).replace('<!--first-->', () => first()); };
/** the first scene, drawn into the page so it is there before any script */
let scene1; const first = () => scene1 ||= `<template shadowrootmode="open"><style>:host{overflow:hidden}svg{position:absolute;inset:0;width:100%;height:100%}:host(.off) *{animation-play-state:paused!important}</style>${finish(COMPONENTS.get('view').draw({ style: 'ronin', width: '1600', height: '900', focus: '.7', radius: 0, room: '1' }, THEMES.ronin), { motion: 'subtle' }).replace('<svg ', '<svg preserveAspectRatio="xMaxYMid slice" ')}</template>`;
/** pages may only run their own scripts, whatever someone puts in a shared link */
let policy; const guard = async () => policy ||= `default-src 'self'; script-src 'self' 'sha256-${createHash('sha256').update((await readFile(new URL('gallery/_head.html', ROOT), 'utf8')).match(/<script>([\s\S]*?)<\/script>/)[1]).digest('base64')}'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; connect-src 'self' blob:; object-src 'none'; base-uri 'self' https://github.com; frame-ancestors 'self'; form-action 'self'`;
const site = h => /^[a-z\d.-]+(:\d{1,5})?$/i.test(h || '') ? (/^(localhost|127\.|\[)/.test(h) ? 'http://' : 'https://') + h : '', attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** what a shared link looks like in a chat or a feed. These need whole addresses, so the server fills in its own */
const card = (t, { base = '', q = new URLSearchParams(), path = '' } = {}) => {
  const who = gh.userOk(q.get('user')) ? q.get('user') : '', w = Object.hasOwn(WORLDS, q.get('world') || '') ? q.get('world') : '', now = gh.seasonYear(q.get('year'), new Date().toISOString()), own = path === 'season' ? { title: who ? `${who}, season ${now}` : 'Your year on GitHub, as an anime season', text: who ? `The year of ${who} on GitHub, as an anime season. What was yours?` : 'Type a GitHub username and watch the year as the opening of a show.', img: `/ui/art/season-${w || 'ronin'}.jpg` } : path === 'roast' && who ? { title: `Blip roasts the README of ${who}`, text: 'A ghost reads your profile page and says what everyone is too polite to say.' } : {};
  const title = own.title || t.match(/<title>([^<]*)/)?.[1] || 'README Store', text = own.text || t.match(/name="description" content="([^"]*)/)?.[1] || ''; return `<meta property="og:type" content="website"><meta property="og:site_name" content="README Store"><meta property="og:title" content="${attr(title)}"><meta property="og:description" content="${attr(text)}"><meta property="og:image" content="${base}${own.img || '/ui/og.png'}">${base ? `<meta property="og:url" content="${attr(base + '/' + path + (who ? '?user=' + who + (w ? '&world=' + w : '') : ''))}">` : ''}<meta name="twitter:card" content="summary_large_image">`; };
/** one address for every page, so a search engine never sees the same page twice: people's own seasons count as /season */
const main = base => process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : base, search = ({ base, path = '' }) => base ? `<link rel="canonical" href="${attr(main(base) + '/' + path)}">${facts(path, main(base))}` : '';
const html = async (page, status = 200, more = {}, made) => ({ status, body: (await whole(page, made)).replace('<!--card-->', () => card(page2.get(page) || '', more) + (status === 200 ? search(more) : '')), headers: { 'Content-Type': TYPE.html, 'Cache-Control': status === 200 ? 'public, max-age=0, s-maxage=600' : 'no-store', 'Content-Security-Policy': await guard(), ...SAFE } });
/** tells Google who looks after the official address. A copy of the store on another address does not answer to it */
const GOOGLE = 'googlee33c678c2d4eb411.html';
/** accept = what the visitor's program would like: a person gets a page when something is missing, a README gets a card */
export async function handle(url, accept = '', host = '') {
  const u = new URL(url, 'http://localhost'), path = (/^\/api\/?$/.test(u.pathname) && u.searchParams.has('__path') ? u.searchParams.get('__path') : decodeURIComponent(u.pathname)).replace(/^\/api(?=\/|$)/, '').replace(/^\/+|\/+$/g, ''), file = async (p, type, age = 86400) => ({ status: 200, body: await readFile(new URL(p, ROOT)), headers: { 'Content-Type': type, 'Cache-Control': `public, max-age=${age}`, ...SAFE } });
  if (url.length > 8000) return { status: 414, body: 'Too long', headers: SAFE };
  const page = { __proto__: null, '': 'index', 'index.html': 'index', browse: 'browse', studio: 'studio', roast: 'roast', season: 'season', guide: 'guide' }[path], base = site(host); if (page) return html(page, 200, { base, q: u.searchParams, path: page === 'index' ? '' : path });
  if (path === 'worlds') return html(path, 200, { base, path }, worldsPage()); const w = path.match(/^worlds\/([a-z]+)$/)?.[1]; if (w && isWorld(w)) return html(path, 200, { base, path }, worldPage(w, main(base)));
  if (path === 'sitemap.xml') return { status: 200, body: sitemap(main(base)), headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=86400', ...SAFE } };
  if (path === GOOGLE && host === 'readme-store.coldempire.de') return { status: 200, body: `google-site-verification: ${GOOGLE}`, headers: { 'Content-Type': TYPE.html, 'Cache-Control': 'public, max-age=3600', ...SAFE } };
  if (path === 'robots.txt') return { status: 200, body: `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${main(base)}/sitemap.xml\n` : ''}`, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600', ...SAFE } };
  const ui = path.match(/^ui\/((?:art\/)?[a-z\d-]+\.([a-z\d]+))$/); if (ui && TYPE[ui[2]] && ui[2] !== 'html') try { return await file('gallery/' + ui[1], TYPE[ui[2]], /^(woff2|webp|png|jpg|svg)$/.test(ui[2]) ? 86400 : 0); } catch { return { status: 404, body: 'Not found', headers: SAFE }; }
  if (path === 'catalogue.json') return { status: 200, body: JSON.stringify(catalogue()), headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache', ...SAFE } };
  const g = path.match(/^loops\/([a-z-]+)\.gif$/); if (g && COMPONENTS.get('loops').styles.includes(g[1])) return file(`loops/${g[1]}/${g[1]}.gif`, 'image/gif');
  const script = { __proto__: null, 'pack.js': 'kit/pack.js', 'lint.js': 'kit/lint.js', 'flow.js': 'kit/flow.js' }[path]; if (script) return file(script, TYPE.js, 0);
  const ask = { __proto__: null, 'roast.json': report, 'who.json': who, 'season.json': year }[path]; if (ask) { let out; try { out = await ask(u.searchParams.get('user') || '', u.searchParams); } catch (e) { const mine = e instanceof gh.Oops; if (!mine) console.error(`[${path}]`, e); out = { error: mine ? e.message : 'That did not work', hint: e.hint || 'Try again in a minute', ...(e.gone ? { gone: true } : {}) }; } return { status: 200, body: JSON.stringify(out), headers: { 'Content-Type': 'application/json', 'Cache-Control': out.error ? 'no-store' : 'public, max-age=600, s-maxage=3600, stale-while-revalidate=86400', ...SAFE } }; }
  if (path === 'favicon.ico') return { status: 204, body: '', headers: SAFE };
  const name = path.replace(/\.svg$/, ''); if (!COMPONENTS.has(name) && /text\/html/.test(accept)) return html('404', 404);
  const q = u.searchParams, shuffled = ['style', 'theme', 'world'].some(k => q.get(k) === 'shuffle'); let dealt = '';
  if (shuffled) { const w = dealt = await deal(q.get('deck') || q.get('user') || ''); for (const k of ['style', 'theme', 'world']) if (q.get(k) === 'shuffle') q.set(k, w); for (const [k, v] of [...q]) if (v.includes('{')) q.set(k, words(v, w)); }
  const r = await render(name, q, { demo: q.get('demo') === '1' });
  return { status: r.status, body: r.svg, headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', ...(r.ok ? {} : { 'X-Store': 'note' }), 'Cache-Control': path.startsWith('views') || shuffled ? 'no-cache, no-store, max-age=0, must-revalidate' : !r.ok ? 'public, max-age=60, s-maxage=60' : r.live ? 'public, max-age=3600, s-maxage=7200, stale-while-revalidate=604800' : 'public, max-age=3600, s-maxage=86400', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src data:", 'Access-Control-Allow-Origin': '*', ...(dealt ? { 'X-World': dealt } : {}), ...SAFE } };
}
