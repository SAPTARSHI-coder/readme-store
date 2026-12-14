import { Card, f, wrap } from '../../kit/svg.js';
import { lum, mix } from '../../kit/themes.js';
import { WORLDS, WORLD_NAMES, words, emblem } from '../../worlds/index.js';
import { look } from '../../worlds/views.js';
export default { name: 'cover', title: 'Film poster', group: 'Anime and series', size: [480, 720], about: `A tall poster with your name as the title. One for each of the ${WORLD_NAMES.length} worlds.`, styles: WORLD_NAMES, needs: '', replaces: 'wallpaper GIFs', params: { text: 'the title', sub: 'the line under it', radius: 'corner size (20)' },
  draw(q) {
    const s = WORLDS[q.style] ? q.style : 'ronin', w = WORLDS[s], W = 480, H = 720, T = words(q.text, w.title, 36), S = words(q.sub, w.line, 80), c = new Card(W, H, [T, S].filter(Boolean).join('. ')), deep = lum(w.theme.bg) < .2 ? w.theme.bg : mix(w.theme.text, '#000000', .25);
    c.group(`clip-path="${c.clip(`<rect width="${W}" height="${H}" rx="${q.radius ?? 20}"/>`)}"`, () => {
      c.rect(0, 0, W, H, { fill: deep }); look(s, c, W, H * .84, { x: .5, tall: true }); c.rect(0, H * .5, W, H * .5, { fill: c.linear([[0, deep, 0], [.42, deep, .55], [.66, deep, .98], [1, deep, 1]]) }); c.rect(0, 0, W, 120, { fill: c.linear([[0, deep, .5], [1, deep, 0]]) });
      let z = 66, L; do { L = wrap(T, 408, { size: z, weight: 800, track: -34 }, 3); z -= 2; } while (z > 30 && (L.length > 2 || L.join('').length < T.replace(/\s/g, '').length)); z += 2; const sub = wrap(S, 400, { size: 18.5, weight: 500 }, 2), y = H - 40 - sub.length * 25 - (L.length - 1) * z * .94; L.forEach((l, i) => c.text(34, y + i * z * .94, l, { size: z, weight: 800, track: -34, fill: '#FFFFFF' })); sub.forEach((l, i) => c.text(36, H - 40 - (sub.length - 1 - i) * 25, l, { size: 18.5, weight: 500, fill: '#FFFFFF', opacity: .82 })); emblem(c, s, 56, 54, .82); c.rect(.5, .5, W - 1, H - 1, { rx: Math.max(0, (q.radius ?? 20) - .5), stroke: '#FFFFFF', strokeOpacity: .16 });
    }); return String(c);
  } };
