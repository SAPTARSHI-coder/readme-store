// Every world: a scene, a palette, a lead, a title style and a small emblem. Their palettes work as themes for all other pieces too.
import { f, measure } from '../kit/svg.js';
import { THEMES, THEME_NAMES, mix } from '../kit/themes.js';
import { stroke } from '../kit/fx.js';
import { ANIME } from './anime.js'; import { ANIME2 } from './anime2.js'; import { ANIME3 } from './anime3.js'; import { SERIES } from './series.js';
export const WORLDS = { __proto__: null, ...ANIME, ...ANIME2, ...ANIME3, ...SERIES };
export const WORLD_NAMES = Object.keys(WORLDS);
for (const k of WORLD_NAMES) if (!THEMES[k]) { THEMES[k] = WORLDS[k].theme; THEME_NAMES.push(k); }
const I = '#1B1426', star = (n, R, r) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, q = i % 2 ? r : R; d += `${i ? 'L' : 'M'}${f(q * Math.sin(a))} ${f(-q * Math.cos(a))}`; } return d + 'z'; };
// small emblems inside a 48 x 48 box centred on 0, 0. spin = it rolls along the line
const P = (c, d, k, o = {}) => c.path(d, { fill: k, stroke: I, strokeWidth: 2.4, strokeLinejoin: 'round', ...o });
export const EMBLEM = { __proto__: null,
  powerup: { draw: c => { P(c, 'M4-22L-14 4H-2L-6 22L14-6H2Z', '#FFD84A'); } },
  shadow: { spin: 1, draw: c => { P(c, 'M0-22L6-6L22 0L6 6L0 22L-6 6L-22 0L-6-6Z', '#DDE3F5'); c.circle(0, 0, 4, { fill: I }); } },
  ronin: { draw: c => { c.circle(0, 0, 17, { fill: '#D5332B' }); P(c, 'M-21 7Q0-24 21 7Q0-1-21 7Z', '#D9B36C'); } },
  tide: { draw: c => { P(c, 'M-21 14C-18-10-2-22 12-14C22-8 20 6 10 6C4 6 2 0 6-4C-4-6-8 8 2 14Z', '#2E93D6'); c.circle(13, -13, 4.4, { fill: '#FFFFFF' }); c.circle(19, -5, 3.2, { fill: '#FFFFFF' }); } },
  mecha: { draw: c => { P(c, 'M-15-9L0-17L15-9L13 10L0 18L-13 10Z', '#3D4A6B'); P(c, 'M-15-9L-22-20L-5-14ZM15-9L22-20L5-14Z', '#FF8A2B'); c.path('M-10-3L-2 1L-3 5L-9 3ZM10-3L2 1L3 5L9 3Z', { fill: '#8CFFEA' }); } },
  starlight: { spin: 1, draw: c => P(c, star(5, 21, 9), '#FFD84A') },
  lantern: { draw: c => { P(c, 'M-12-12Q-19 0-12 12H12Q19 0 12-12Z', '#FF7A3A'); c.path('M-15-5H15M-15 5H15', { stroke: '#FFD88A', strokeWidth: 2 }); c.rect(-7, -17, 14, 5, { fill: I }); c.rect(-7, 12, 14, 5, { fill: I }); } },
  voyage: { draw: c => { P(c, 'M-21 6H21L14 17H-14Z', '#A7673A'); P(c, 'M-10-19H11Q17-8 11 3H-10Q-5-8-10-19Z', '#FFF8E8'); c.path('M0 3V6', { stroke: I, strokeWidth: 3 }); c.circle(2, -7, 4, { fill: '#23457F' }); } },
  kaiju: { draw: c => { P(c, 'M-20 17C-20-2-12-14 0-14C12-14 20-2 20 17Z', '#2A1422'); P(c, 'M-13-9L-18-22L-4-13ZM13-9L18-22L4-13Z', '#7A2A44'); [[-7, 0], [7, 0], [0, -6]].forEach(([x, y]) => c.circle(x, y, 2.8, { fill: '#FFE14A' })); c.path('M-12 9l4 5 4-5 4 5 4-5 4 5 4-5', { stroke: '#FFE9C2', strokeWidth: 2.2 }); } },
  neoncity: { draw: c => { c.rect(-20, -10, 40, 17, { rx: 8, fill: '#12F7FF', stroke: I, strokeWidth: 2.4 }); c.path('M-20 0a8 8 0 0 1 0-2M-2 7H12A8 8 0 0 0 20-1V-2A8 8 0 0 0 12-10H6Z', { fill: '#FF2E9A' }); c.path('M-14-6l8-1-5 10-5-2z', { fill: '#FFFFFF', opacity: .7 }); } },
  dungeon: { draw: c => { P(c, 'M-17 20V-3A17 17 0 0 1 17-3V20Z', '#2A2246'); c.path('M-10 20V-2A10 10 0 0 1 10-2V20Z', { fill: '#9A6BFF' }); c.path('M-5 20V0A5 5 0 0 1 5 0V20Z', { fill: '#E9DEFF' }); } },
  rooftop: { draw: c => P(c, 'M-22 2L22-16L2 18L-4 7ZM22-16L-4 7L-8 17L-11 4', '#FFFFFF') },
  exorcist: { draw: c => { P(c, 'M-11-20H11V20H-11Z', '#FFF6DE'); stroke(c, 'M0-14V-4M-5-10H5M-4-2L4 7M4-2L-4 7M0 7V14', '#D8344A', 2.4); } },
  noodle: { draw: c => { P(c, 'M-21-2H21C20 12 11 18 0 18C-11 18-20 12-21-2Z', '#E5473A'); P(c, 'M-21-2Q0-10 21-2Q0 5-21-2Z', '#F2B45A'); stroke(c, 'M4-6L20-20M9-5L22-14', '#8A4A2A', 2.8); } },
  encore: { draw: c => { P(c, 'M-4 0L-2 20H4L6 0Z', '#2A2146'); c.circle(1, -9, 11, { fill: '#E9E4F5', stroke: I, strokeWidth: 2.4 }); c.path('M-8-12H10M-8-6H10M-3-18V0M5-18V0', { stroke: '#8E84AE', strokeWidth: 1.5 }); } },
  final: { spin: 1, draw: c => { c.circle(0, 0, 19, { fill: '#FFFFFF', stroke: I, strokeWidth: 2.4 }); c.path('M-18-5C-8-12 8-12 18-4L13-13L0-19L-13-13Z', { fill: '#FFD84A' }); stroke(c, 'M-18-5C-8-12 8-12 18-4M-18 3C-8-4 8-4 18 4M-5 18C-8 8-5 0 3-7M5 18C1 10 2 3 9-3', I, 1.8); } },
  redstorm: { draw: c => { [-11, 11].forEach(x => c.circle(x, 7, 8.5, { stroke: '#FFEDEA', strokeWidth: 2.8 })); stroke(c, 'M-11 7L-3-5H7L11 7M-3-5L2 7L7-5M2 7H-11M7-5L9-12H13M-5-8H0', '#FFEDEA', 2.6); } },
  heist: { draw: c => { P(c, 'M-15-4L-18-20L-6-13H6L18-20L15-4C15 8 8 14 0 19C-8 14-15 8-15-4Z', '#FFF8EC'); c.path('M-12-3Q-7-8-2-1Q-7 2-12-3ZM12-3Q7-8 2-1Q7 2 12-3Z', { fill: I }); c.path('M0-11v6M-4-10l2 4M4-10l-2 4', { stroke: '#E5302B', strokeWidth: 1.8 }); } },
  lab: { draw: c => { P(c, 'M-5-19V-7L-17 13A5 5 0 0 0-13 20H13A5 5 0 0 0 17 13L5-7V-19Z', '#F3FBFF'); c.path('M-11 4H11L16 14A3.500 3.500 0 0 1 13 18.500H-13A3.500 3.500 0 0 1-16 14Z', { fill: '#B9D93B' }); c.circle(-3, 11, 2.4, { fill: '#FFFFFF' }); c.circle(5, 8, 1.8, { fill: '#FFFFFF' }); } },
  keep: { draw: c => { P(c, 'M-18 20V-6H-12V-12H-6V-6H6V-12H12V-6H18V20Z', '#5C7D96'); P(c, 'M-6 20V8A6 6 0 0 1 6 8V20Z', '#1A2634'); P(c, 'M0-6V-22L13-17L0-13', '#C2352B'); } },
  starcrawl: { draw: c => { P(c, 'M22 0L-2 6L-18 5V-5L-2-6Z', '#E9EDF5'); P(c, 'M0-5L-14-18H-20L-16-4ZM0 5L-14 18H-20L-16 4Z', '#FF5A4A'); c.path('M12-2h-7v4h7z', { fill: '#58C7FF' }); } },
  caseboard: { draw: c => { stroke(c, 'M8 8L19 19', I, 8); stroke(c, 'M8 8L18 18', '#8A5A34', 4.4); c.circle(-3, -3, 14, { fill: '#DDF1F7', stroke: I, strokeWidth: 4 }); c.path('M-11-5a9 9 0 0 1 8-7', { stroke: '#FFFFFF', strokeWidth: 3, strokeLinecap: 'round' }); } },
  nightschool: { draw: c => { P(c, 'M-21 13Q0 4 21 13Q0 22-21 13Z', '#3B2F73'); P(c, 'M-12 11L3-21L8-14L13 11Q0 5-12 11Z', '#3B2F73'); c.path('M-11 8Q0 3 12 8L12.500 12Q0 6-12 12Z', { fill: '#E8B84A' }); c.path(star(4, 4.4, 1.6), { fill: '#FFDF8A', transform: 'translate(2 -5)' }); } },
  deadroad: { draw: c => { P(c, 'M-3 20L-5-6C-8-16-6-22 0-22C6-22 8-16 5-6L3 20Z', '#B98A54', { transform: 'rotate(35)' }); stroke(c, 'M2-18L-5-23M12-18L13-26M17-11L24-13M4-9L-3-12', I, 2.6); } },
};
/** draw an emblem centred on x, y; s = 1 is 48 wide */
export const emblem = (c, w, x, y, s = 1) => { c.add(`<g transform="translate(${f(x)} ${f(y)}) scale(${f(s, 3)})">`); (EMBLEM[w] || EMBLEM.powerup).draw(c); c.add('</g>'); };
/** the palette of a world, or the theme someone asked for instead */
export const tone = (w, q, t) => q.theme || q.bg || q.accent ? t : THEMES[w];
export const words = (s, d, n) => [...String(s ?? d)].slice(0, n).join('');
export { mix, measure };
