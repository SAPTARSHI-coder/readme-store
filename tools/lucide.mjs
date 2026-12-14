// Pull the line icons out of an installed copy of lucide-react into one small file.  node tools/lucide.mjs <lucide-react folder>
import { readdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
const src = process.argv[2], dir = src + '/dist/esm/icons/', out = {}, alias = {};
for (const file of readdirSync(dir).filter(f => f.endsWith('.mjs') && f !== 'index.mjs')) {
  const s = readFileSync(dir + file, 'utf8'), m = s.match(/const __iconData = (\{[\s\S]*?\n\});/), name = file.slice(0, -4); if (!m) { const a = s.match(/from '\.\/([\w-]+)\.mjs'/); if (a) alias[name] = a[1]; continue; }
  out[name] = new Function('return ' + m[1])().node.map(([tag, { key, ...a }]) => `<${tag}${Object.entries(a).map(([k, v]) => ` ${k.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}="${v}"`).join('')}/>`).join('');
}
for (const [a, b] of Object.entries(alias)) if (out[b]) out[a] = out[b];
writeFileSync('kit/lucide.json', JSON.stringify(out)); copyFileSync(src + '/LICENSE', 'kit/lucide.LICENSE'); console.log(Object.keys(out).length, 'icons');
