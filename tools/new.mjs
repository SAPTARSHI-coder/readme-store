// Start a new piece: npm run new my-piece "Its title"      makes the file, adds it to the catalogue and draws it once
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
const [, , name = '', title = ''] = process.argv, root = new URL('../', import.meta.url).pathname, dir = `${root}components/${name}`, T = (title || name.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase())).replace(/['\\]/g, '');
if (!/^[a-z][a-z\d-]{1,24}$/.test(name)) { console.error('Give it a short name: npm run new my-piece "Its title"'); process.exit(1); } if (existsSync(dir)) { console.error(`components/${name} is already there`); process.exit(1); }
mkdirSync(dir, { recursive: true }); writeFileSync(`${dir}/index.js`, `import { Card, shell } from '../../kit/svg.js';
import { isDark } from '../../kit/themes.js';
// c draws, t is the theme (bg, text, mut, line and the colours a, b, c, sun, hot), q is what people typed, already cleaned
const styles = {
  plain(c, t, q) { shell(c, t, q); c.text(26, 70, q.text || 'Hello', { size: 30, weight: 800, track: -16, fill: t.text, max: 350 }); c.edge(); },
  glow(c, t, q) { const k = shell(c, t, q); c.group(\`clip-path="\${k}"\`, () => c.glow(330, 20, 190, t.a, isDark(t) ? .4 : .25)); c.text(26, 70, q.text || 'Hello', { size: 30, weight: 800, track: -16, fill: t.text, max: 350 }); c.edge(); },
};
export default {
  name: '${name}', title: '${T}', group: 'Blocks', size: [400, 116],
  about: 'One sentence about what it shows.', styles: Object.keys(styles), needs: '', replaces: '',
  params: { text: 'the words on it' },
  draw(q, t) { const c = new Card(400, 116, q.text || 'Hello'); (styles[q.style] || styles.plain)(c, t, q); return String(c); },
};
`);
const f = root + 'components/index.js', s = readFileSync(f, 'utf8'); writeFileSync(f, s.replace(/(  Blocks: \[[^\]]*)\]/, (_, a) => `${a}, '${name}']`));
const { render } = await import('../kit/render.js'), r = await render(name, { text: T }); console.log(r.ok ? `Made components/${name}/index.js. It already works.\n\n  npm run dev     then open http://localhost:4321/browse and look for "${T}"\n  npm test        checks every look in every theme\n  npm run build   writes its README and pictures` : 'Something is wrong: ' + r.svg.slice(0, 200));
