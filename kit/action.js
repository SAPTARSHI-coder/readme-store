// The GitHub Action: a name and a world in, pictures in your repository out. Reads only its own settings, never anything typed by a visitor.
import { readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync } from 'node:fs'; import { dirname, resolve, relative } from 'node:path';
import { COMPONENTS } from '../components/index.js'; import { WORLDS } from '../worlds/index.js'; import { THEMES } from './themes.js'; import { render } from './render.js'; import { userOk } from './github.js';
/** "season, pet:camp" to jobs. A world dresses what it can: pieces that are drawn in worlds wear it as their look, the rest as their colours */
export function plan({ user = '', world = '', cards = '', folder = 'assets' } = {}) {
  const jobs = [], notes = [], seen = new Set(), w = world.trim().toLowerCase(), known = Object.hasOwn(THEMES, w) ? w : ''; if (w && !known) notes.push(`There is no world or theme called "${w}", so the standard colours are used`);
  for (const part of cards.split(/[\s,]+/).filter(Boolean)) {
    const [card, style = ''] = part.toLowerCase().split(':'), m = COMPONENTS.get(card); if (!m) { notes.push(`There is no piece called "${card}"`); continue; } if (style && !m.styles.includes(style)) notes.push(`"${card}" has no look called "${style}". It has: ${m.styles.slice(0, 8).join(', ')}`);
    const look = m.styles.includes(style) ? style : known && m.styles.includes(known) ? known : '', name = `${card}${style && m.styles.includes(style) && seen.has(card) ? '-' + style : ''}`, out = `${folder.replace(/\/+$/, '') || '.'}/${name}.svg`; if (seen.has(out)) continue; seen.add(card).add(out);
    jobs.push({ card, out, ...(user ? { user } : {}), ...(look ? { style: look } : {}), ...(known && look !== known ? { theme: known } : {}), ...(known && Object.hasOwn(WORLDS, known) && m.params.world ? { world: known } : {}) });
  }
  return { jobs, notes };
}
export async function action(env = process.env) {
  const root = env.GITHUB_WORKSPACE || process.cwd(), inside = f => { const r = relative(root, resolve(root, f)); return r && !r.startsWith('..') && !r.startsWith('/') ? resolve(root, f) : ''; }, warn = t => console.log(`::warning::${t.replace(/[\r\n%]+/g, ' ')}`), user = env.RS_USER || '', file = env.RS_CONFIG || (existsSync(resolve(root, 'readme-store.json')) ? 'readme-store.json' : '');
  if (user && !userOk(user)) { console.log(`::error::"${user.replace(/[\r\n%]+/g, ' ')}" is not a GitHub username`); return 1; } let jobs, notes = [];
  if (file) { try { const c = JSON.parse(readFileSync(resolve(root, file), 'utf8')); jobs = (c.cards || []).map(j => ({ ...(user ? { user } : {}), ...c.defaults, ...j, out: j.out || `${env.RS_FOLDER || 'assets'}/${j.card}.svg` })); } catch (e) { console.log(`::error::Could not read ${file}: ${e.message.replace(/[\r\n%]+/g, ' ')}`); return 1; } } else ({ jobs, notes } = plan({ user, world: env.RS_WORLD, cards: env.RS_CARDS, folder: env.RS_FOLDER || 'assets' }));
  notes.forEach(warn); if (!jobs.length) { console.log('::error::Nothing to draw. Try cards: season, pet, saga'); return 1; } const good = [];
  for (const { card, out, ...q } of jobs) { const to = inside(out); if (!to) { warn(`${out} is outside the repository, so it is skipped`); continue; } const r = await render(card, q); if (!r.ok) { warn(`${card}: ${r.svg.match(/<title>([^<]*)/)?.[1]}${existsSync(to) ? '. The old picture stays' : ''}`); continue; } mkdirSync(dirname(to), { recursive: true }); if (!existsSync(to) || readFileSync(to, 'utf8') !== r.svg) writeFileSync(to, r.svg); good.push([relative(root, to), COMPONENTS.get(card).title]); console.log(`✓ ${card} → ${out}`); }
  if (env.RUNNER_TEMP) writeFileSync(resolve(env.RUNNER_TEMP, 'readme-store.txt'), good.map(g => g[0]).join('\n') + (good.length ? '\n' : ''));
  if (env.GITHUB_STEP_SUMMARY && good.length) appendFileSync(env.GITHUB_STEP_SUMMARY, `### ${good.length} picture${good.length === 1 ? ' is' : 's are'} ready\n\nPaste this into your README once. The pictures renew themselves.\n\n\`\`\`md\n${good.map(([f, t]) => `![${t}](${f})`).join('\n')}\n\`\`\`\n\nMore worlds and pieces: https://readme-store.coldempire.de\n`);
  return good.length ? 0 : 1;
}
