import { Card } from '../../kit/svg.js';
import { WORLDS, WORLD_NAMES } from '../../worlds/index.js';
import { look } from '../../worlds/views.js';
const num = (v, d, a, b) => Math.min(b, Math.max(a, Math.round(+v) || d));
export default { name: 'view', title: 'Wide view', group: 'Anime and series', size: [840, 360], about: 'The land of a world, with someone small in it. A banner that needs no words.', styles: WORLD_NAMES, needs: '', replaces: 'wallpaper GIFs', params: { width: '320 to 2400 (840)', height: '180 to 1400 (360)', focus: 'where the eye lands, 0 to 1 (0.68)', radius: 'corner size (16)' },
  draw(q) { const s = WORLDS[q.style] ? q.style : 'ronin', W = num(q.width, 840, 320, 2400), H = num(q.height, 360, 180, 1400), c = new Card(W, H, `${WORLDS[s].title}. ${WORLDS[s].about}`), r = q.radius ?? 16; c.group(`clip-path="${c.clip(`<rect width="${W}" height="${H}" rx="${r}"/>`)}"`, () => look(s, c, W, H, { x: Math.min(.95, Math.max(.05, +q.focus || .68)), room: q.room === '1' })); return String(c); } };
