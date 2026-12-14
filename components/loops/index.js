import { Card } from '../../kit/svg.js';
import { SCENES, SCENE_NAMES } from '../../loops/scenes.js';
export default { name: 'loops', title: 'Loops', group: 'Loops', size: [480, 300], about: `${SCENE_NAMES.length} small scenes that repeat forever, drawn for this store. Each one is here as an SVG and as a GIF.`, styles: SCENE_NAMES, needs: '', replaces: 'copied GIFs', params: { radius: 'corner size, 0 to 150 (20)' },
  draw(q, t) { const s = SCENES[q.style] || SCENES.coffee, c = new Card(480, 300, s.title), r = q.radius === undefined ? 20 : Math.min(150, Math.max(0, +q.radius || 0)), k = c.clip(`<rect width="480" height="300" rx="${r}"/>`); c.group(`clip-path="${k}"`, () => s.draw(c, t)); return String(c); } };
