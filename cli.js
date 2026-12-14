#!/usr/bin/env node
// Make cards as files, so your README needs no server at all.
//   node cli.js streak user=octocat style=flame theme=ember out=assets/streak.svg
//   node cli.js --config readme-store.json
//   node cli.js readme powerup user=octocat name="Mona" out=my-readme      a whole README with its pictures: a world, a kind of work (ai, indie, student…) or project
//   node cli.js play setup user=octocat                                    a Blip on your profile that visitors can feed
//   node cli.js lint README.md                                             what GitHub would break, and how to fix it
import { mkdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs'; import { dirname, resolve } from 'node:path';
process.env.README_STORE_CLI = '1';
const { render } = await import('./kit/render.js'), { COMPONENTS } = await import('./components/index.js'), A = process.argv.slice(2);
const help = () => console.log(`node cli.js <component> [name=value ...] out=file.svg\nnode cli.js --config readme-store.json\nnode cli.js readme <world, ai, indie, student… or project> user=your-name\nnode cli.js lint README.md\n\n${[...COMPONENTS].map(([n, m]) => n.padEnd(15) + m.styles.join(', ')).join('\n')}`);
let jobs = [], bad = 0;
if (A[0] === 'lint') {
  const { lint } = await import('./kit/lint.js'), f = resolve(A[1] || 'README.md'); if (!existsSync(f)) { console.error(`There is no ${A[1] || 'README.md'} here`); process.exit(1); }
  const md = readFileSync(f, 'utf8'), sizes = {}; for (const [, u] of md.matchAll(/(?:src=["']|\]\()([^"')\s]+)/g)) if (!/^[a-z]+:|^#/i.test(u)) { const p = resolve(dirname(f), decodeURI(u.split(/[?#]/)[0])); if (existsSync(p)) sizes[u] = statSync(p).size; }
  const r = lint(md, { sizes }); console.log(`${r.score} of 100. ${r.images} pictures, ${r.words} words.${r.notes.length ? '' : ' Nothing to fix.'}`); for (const n of r.notes) console.log(`${{ stop: '✗', fix: '!', tip: '·' }[n.level]} ${n.text}${n.how ? '. ' + n.how : ''}`); process.exit(r.notes.some(n => n.level === 'stop') ? 1 : 0);
}
if (A[0] === 'action') { const { action } = await import('./kit/action.js'); process.exit(await action()); }
if (A[0] === 'play') { const { play } = await import('./kit/play.js'); process.exit(await play(Object.fromEntries(A.slice(1).map(a => { const i = a.indexOf('='); return [a.slice(0, i), a.slice(i + 1)]; })))); }
if (A[0] === 'readme') {
  const { WORLDS, WORLD_NAMES } = await import('./worlds/index.js'), { pack, packRole, packRepo, ROLES, toMarkdown, layoutOf } = await import('./kit/pack.js'), w = A[1], me = Object.fromEntries(A.slice(2).map(a => { const i = a.indexOf('='); return [a.slice(0, i), a.slice(i + 1)]; })), dir = resolve(me.out || 'my-readme');
  if (!Object.hasOwn(WORLDS, w || '') && !Object.hasOwn(ROLES, w || '') && w !== 'project') { console.error(`Pick a world: ${WORLD_NAMES.join(', ')}\nor what you do: ${Object.keys(ROLES).join(', ')}\nor: project`); process.exit(1); }
  if (existsSync(dir + '/README.md') && me.force !== '1') { console.error(`There is already a README.md in ${dir}. Add force=1 to replace it.`); process.exit(1); }
  if (me.user && !me.name) me.name = (await (await import('./kit/github.js')).basics(me.user).catch(() => ({}))).name || '';
  const W = WORLDS[w], blocks = w === 'project' ? packRepo(me, me.theme) : !W ? packRole(w, me, me.theme) : pack(w, { layout: layoutOf(w, W.kind, WORLD_NAMES.indexOf(w)), ...me }, { line: W.line, title: W.title, a: W.theme.a, b: W.theme.b }), seen = new Map(), todo = [];
  const md = toMarkdown(blocks, (c, q) => { const k = JSON.stringify([c, q]); if (!seen.has(k)) { const n = [...seen.values()].filter(v => v.startsWith(`assets/${c}`)).length; seen.set(k, `assets/${c}${n ? '-' + (n + 1) : ''}.svg`); todo.push([c, q, seen.get(k)]); } return seen.get(k); });
  mkdirSync(dir + '/assets', { recursive: true }); for (const [c, q, f] of todo) { const r = await render(c, q, { demo: !me.user && ['user', 'repo'].includes(COMPONENTS.get(c).needs) }); writeFileSync(`${dir}/${f}`, r.svg); console.log(`${r.ok ? '✓' : '✗'} ${f}${r.ok ? '' : ': ' + r.svg.match(/<title>([^<]*)/)?.[1]}`); if (!r.ok) bad++; }
  writeFileSync(dir + '/README.md', md); console.log(`\n${me.out || 'my-readme'}/README.md is ready, with ${todo.length} pictures.${me.user ? '' : ' The numbers are made up: add user=your-name for yours.'}`); process.exit(bad ? 1 : 0);
}
if (A[0] === '--config') { const c = JSON.parse(readFileSync(A[1] || 'readme-store.json', 'utf8')); jobs = (c.cards || []).map(j => ({ ...c.defaults, ...j })); } else if (COMPONENTS.has(A[0])) jobs = [{ card: A[0], ...Object.fromEntries(A.slice(1).map(a => { const i = a.indexOf('='); return i < 0 ? [a, '1'] : [a.slice(0, i), a.slice(i + 1)]; })) }];
if (!jobs.length) { help(); process.exit(A.length && !/^-{0,2}h(elp)?$/.test(A[0]) ? 1 : 0); }
for (const { card, out, ...q } of jobs) {
  const r = await render(card, q), file = resolve(out || `${card}.svg`); if (!r.ok) { bad++; console.error(`✗ ${card}: ${r.svg.match(/<title>([^<]*)/)?.[1]}${existsSync(file) ? ' (kept the old file)' : ''}`); if (existsSync(file)) continue; }
  mkdirSync(dirname(file), { recursive: true }); if (r.ok) { if (!existsSync(file) || readFileSync(file, 'utf8') !== r.svg) writeFileSync(file, r.svg); console.log(`✓ ${card} → ${out || card + '.svg'}`); }
}
process.exitCode = bad && bad === jobs.length ? 1 : 0;
