// A README people can play with, with no server: a visitor clicks a snack, GitHub opens an issue, the workflow runs this, and Blip has eaten.
// Nothing a visitor types is ever used. Only their GitHub username, and a snack from our own list.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'; import { dirname, resolve } from 'node:path';
import { SNACKS } from '../components/pet/index.js'; import { render } from './render.js'; import { userOk } from './github.js';
const STORE = 'SAPTARSHI-coder/readme-store', STATE = 'assets/blip.json',        // STORE: where the workflow gets this code. Your own copy works too: store=you/readme-store
  A = '<!-- blip:start -->', Z = '<!-- blip:end -->', DAY = 864e5;
const read = f => { try { const s = JSON.parse(readFileSync(f, 'utf8')); return { visits: Array.isArray(s.visits) ? s.visits.filter(v => userOk(v?.who) && SNACKS[v.snack] && Number.isFinite(v.at)).slice(-500) : [], total: Math.max(0, Math.floor(+s.total) || 0), style: s.style || 'room', theme: s.theme || '', name: s.name || '' }; } catch { return { visits: [], total: 0, style: 'room', theme: '', name: '' }; } };
/** "blip: ramen" from the list, or nothing */
export const wish = title => { const m = /^blip: ([a-z]{3,8})$/.exec(String(title || '').trim()); return m && SNACKS[m[1]] ? m[1] : ''; };
/** one visitor may feed Blip once a day */
export function feed(s, who, snack, now = Date.now()) { if (!userOk(who) || !SNACKS[snack]) return { ok: false, say: 'That is not on the menu.' }; if (s.visits.some(v => v.who.toLowerCase() === who.toLowerCase() && now - v.at < DAY)) return { ok: false, say: 'Blip is still full from your last visit. Come back tomorrow!' }; s.visits.push({ who, snack, at: now }); s.visits = s.visits.slice(-500); s.total++; return { ok: true, say: `Blip ate ${SNACKS[snack][0]}. Thank you! The picture on the profile changes in a moment.` }; }
/** the part of the README that visitors see */
export const block = (user, s) => { const L = s.visits.slice(-8).reverse(), seen = [...new Set(L.map(v => v.who))]; return `${A}
<p align="center"><img src="assets/blip.svg" width="100%" alt="Blip the ghost, the pet of ${user}"></p>
<p align="center"><b>Feed Blip:</b> ${Object.keys(SNACKS).map(k => `<a href="https://github.com/${user}/${user}/issues/new?title=blip%3A%20${k}&body=Just%20press%20the%20green%20button.%20Blip%20does%20the%20rest.">${k}</a>`).join(' · ')}</p>
<p align="center"><sub>${s.total ? `Fed ${s.total.toLocaleString('en')} time${s.total === 1 ? '' : 's'}. Last guests: ${seen.map(u => `<a href="https://github.com/${u}">@${u}</a>`).join(', ')}` : 'Nobody has fed Blip yet. Be the first.'}</sub></p>
${Z}`; };
export const put = (md, part) => { const a = md.indexOf(A), z = md.indexOf(Z); return a >= 0 && z > a ? md.slice(0, a) + part + md.slice(z + Z.length) : md.trimEnd() + '\n\n' + part + '\n'; };
export const FLOW = `# Lets visitors feed Blip on this profile. Made with README Store.
name: Blip
on:
  issues: { types: [opened] }
  schedule: [{ cron: '23 */6 * * *' }]   # not on the hour, when GitHub is busiest
  workflow_dispatch:
permissions: { contents: write, issues: write }
concurrency: { group: blip, cancel-in-progress: false }
jobs:
  blip:
    if: "github.event_name != 'issues' || startsWith(github.event.issue.title, 'blip: ')"
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/checkout@v4
        with: { repository: YOUR-STORE-REPO, path: .store }
      - run: node .store/cli.js play
        env: { GITHUB_TOKEN: '\${{ github.token }}' }
      - run: |
          rm -rf .store
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add README.md assets
          git diff --cached --quiet || (git commit -m "Blip had a visitor" && git pull --rebase && git push)
      - if: github.event_name == 'issues'
        env: { GH_TOKEN: '\${{ github.token }}', N: '\${{ github.event.issue.number }}' }
        run: gh issue close "$N" --comment "$(cat "$RUNNER_TEMP/blip.txt")"
`;
async function draw(user, s) { const v = s.visits.at(-1), r = await render('pet', { user, style: s.style, theme: s.theme, name: s.name, ...(v && Date.now() - v.at < 3 * DAY ? { friend: v.who, snack: v.snack } : {}) }); if (r.ok) { mkdirSync('assets', { recursive: true }); writeFileSync('assets/blip.svg', r.svg); } else console.error('Kept the old picture: ' + r.svg.match(/<title>([^<]*)/)?.[1]); return r.ok; }
export async function play(q = {}) {
  const s = read(STATE), save = () => { mkdirSync(dirname(STATE), { recursive: true }); writeFileSync(STATE, JSON.stringify(s, null, 1) + '\n'); };
  if ('setup' in q || process.argv.includes('setup')) {
    const user = q.user || ''; if (!userOk(user)) { console.error('Add your GitHub username: user=your-name'); return 1; } for (const k of ['style', 'theme', 'name']) if (q[k]) s[k] = q[k].slice(0, 30); save(); await draw(user, s); const f = '.github/workflows/blip.yml'; mkdirSync(dirname(f), { recursive: true }); if (existsSync(f)) console.log(f + ' is already there, so it stays as it is'); else writeFileSync(f, FLOW.replace('YOUR-STORE-REPO', /^[\w-]+\/[\w.-]+$/.test(q.store || '') ? q.store : STORE));
    writeFileSync('README.md', put(existsSync('README.md') ? readFileSync('README.md', 'utf8') : `# ${user}\n`, block(user, s))); console.log(`Ready. Push these to github.com/${user}/${user}:\n  README.md\n  assets/blip.svg\n  assets/blip.json\n  ${f}`); return 0;
  }
  const owner = process.env.GITHUB_REPOSITORY_OWNER || q.user || ''; if (!userOk(owner)) { console.error('Run this from the workflow, or add user=your-name'); return 1; } let say = ''; if (process.env.GITHUB_EVENT_NAME === 'issues' && process.env.GITHUB_EVENT_PATH) { const e = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')); const r = feed(s, e.issue?.user?.login, wish(e.issue?.title)); say = r.say; if (r.ok) save(); writeFileSync(resolve(process.env.RUNNER_TEMP || '.', 'blip.txt'), say); }
  await draw(owner, s); if (existsSync('README.md')) { const md = readFileSync('README.md', 'utf8'), next = put(md, block(owner, s)); if (next !== md) writeFileSync('README.md', next); } console.log(say || 'Blip is up to date'); return 0;
}
