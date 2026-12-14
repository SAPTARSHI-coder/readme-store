# Adding something

New here? Issues marked `good first issue` are small, and say which file to open. Ask in the issue when you are stuck.

Everything is plain JavaScript that returns an SVG. No packages, no build step while you work: run `npm run dev`, change a file, restart.

## One rule

Draw your own. No characters, logos, frames or music from real shows or games. Tech logos are fine.

## A world

1. Add an entry to one of the files in [`worlds`](worlds): `title`, `kind` (`anime` or `series`), `about`, `line`, a `theme` of eleven colours, `who` for the lead character, `draw` for the close-up and `name` for the lettering.
2. Add its wide scene to `VIEWS` in [`worlds/views.js`](worlds/views.js). Measures are for a picture 900 high, and `x` says where the eye should land. It has to work as a banner, a full screen and a tall poster.
3. Add a small emblem to `EMBLEM` in [`worlds/index.js`](worlds/index.js).
4. `node tools/art.mjs your-world` makes its small pictures, `node tools/gif.mjs your-world` its loop.

Posters, stats, cards, loops, the home page and the theme list pick it up by themselves.

## A piece

The quick way. This makes the file, adds it to the catalogue, and it already works:

```sh
npm run new my-piece "Its title"
```

By hand, make `components/your-piece/index.js`:

```js
import { Card } from '../../kit/svg.js';
export default {
  name: 'your-piece', title: 'Your piece', group: 'Blocks', size: [400, 120],
  about: 'One sentence about what it shows.', styles: ['plain'], needs: '', replaces: '',
  params: { text: 'what people can change' },
  draw(q, t) { const c = new Card(400, 120, q.text || 'Hello'); c.rect(0, 0, 400, 120, { rx: 16, fill: t.bg }); c.text(24, 70, q.text || 'Hello', { size: 28, weight: 700, fill: t.text }); return String(c); },
};
```

Then add its name to a group in [`components/index.js`](components/index.js). `q` is already cleaned, `t` is the theme. Use `needs: 'user'` and a `load(q, gh)` if it wants live numbers, and give it made-up ones in `kit/demo.js`.

## A loop

Add a scene to [`loops/scenes.js`](loops/scenes.js), 480 by 300. Every movement has to divide the length `T`, or the end will not meet the beginning. `node tools/loopcheck.mjs your-loop` tells you.

## Before you send it

```sh
npm test
npm run build
```

The tests draw every look in every theme, throw nasty input at all of them, and check that text stays readable.
