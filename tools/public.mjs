// Vercel runs this before going live: everything that never changes goes into public/, where it is served without waking a function.
import { cpSync, mkdirSync, readdirSync } from 'node:fs';
const root = new URL('../', import.meta.url).pathname, to = root + 'public/'; let n = 0; const put = (a, b) => { cpSync(root + a, to + b); n++; };
mkdirSync(to + 'ui/art', { recursive: true }); mkdirSync(to + 'loops', { recursive: true });
for (const f of readdirSync(root + 'gallery')) if (/\.(css|js|woff2|png|svg)$/.test(f)) put('gallery/' + f, 'ui/' + f); for (const f of readdirSync(root + 'gallery/art')) put('gallery/art/' + f, 'ui/art/' + f);
for (const f of ['pack', 'lint', 'flow']) put(`kit/${f}.js`, `${f}.js`); for (const d of readdirSync(root + 'loops', { withFileTypes: true })) if (d.isDirectory()) put(`loops/${d.name}/${d.name}.gif`, `loops/${d.name}.gif`);
console.log(n + ' files ready in public/');
