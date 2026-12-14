// Take one component with you: node tools/pack.mjs streak ../my-profile/tools/streak-card
// Copies its code, the parts of the kit it needs, and a slimmer set of letters.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { dirname, join, normalize, relative, resolve } from 'node:path';
const root = new URL('../', import.meta.url).pathname, [name, to] = process.argv.slice(2);
if (!name || !to) { console.error('node tools/pack.mjs <component> <folder>'); process.exit(1); }
const out = resolve(to), seen = new Set(), todo = [`components/${name}/index.js`, 'kit/github.js'], assets = new Set();
while (todo.length) {
  const f = todo.pop(); if (seen.has(f)) continue; seen.add(f); const s = readFileSync(root + f, 'utf8');
  for (const m of s.matchAll(/^(?:import|export)\s[^;]*?from '(\.[^']+)'/gm)) todo.push(normalize(join(dirname(f), m[1])));
  for (const m of s.matchAll(/\(import\.meta\.url\)\('(\.[^']+\.json)'\)/g)) assets.add(normalize(join(dirname(f), m[1])));
}
for (const f of seen) { mkdirSync(join(out, dirname(f)), { recursive: true }); copyFileSync(root + f, join(out, f)); }
const keep = c => c >= ' ' && c <= '~' || '–—’…·'.includes(c), code = [...seen].map(f => readFileSync(root + f, 'utf8')).join('');
for (const a of assets) {
  if (!a.endsWith('fonts.json')) { copyFileSync(root + a, join(out, a)); continue; }
  const F = JSON.parse(readFileSync(root + a, 'utf8')), slim = {};
  for (const [face, v] of Object.entries(F)) if (face === 'sans' || face === 'mono' || code.includes(`'${face}'`)) slim[face] = { w: Object.fromEntries(Object.entries(v.w).map(([w, g]) => [w, Object.fromEntries(Object.entries(g).filter(([c]) => keep(c)))])), k: Object.fromEntries(Object.entries(v.k).filter(([p]) => [...p].every(keep))) };
  writeFileSync(join(out, a), JSON.stringify(slim)); copyFileSync(root + 'kit/FONTS.LICENSE', join(out, 'kit/FONTS.LICENSE'));
}
copyFileSync(root + 'LICENSE', join(out, 'LICENSE')); writeFileSync(join(out, 'package.json'), '{ "type": "module" }\n');
console.log(`${name}: ${seen.size + assets.size} files in ${relative(process.cwd(), out) || '.'}`);
