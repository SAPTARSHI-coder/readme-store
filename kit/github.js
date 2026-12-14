// Everything the cards need from GitHub, cached, with the token kept on the server.
import { streakOf } from './streak.js';
import { take, lay } from './shelf.js';
import { season as tell } from './season.js';
const TTL = 60 * 60e3, OLD = 7 * 24 * 3600e3, store = new Map();
export class Oops extends Error { constructor(msg, hint = '') { super(msg); this.hint = hint; } }
const tokens = () => (process.env.GITHUB_TOKENS || process.env.GITHUB_TOKEN || '').split(',').map(s => s.trim()).filter(Boolean);
let turn = 0;
/** keep an answer for an hour: in this server's memory, and on the shared shelf when there is one. Once there is an old answer nobody waits long: if GitHub needs more than a moment, the old one is shown and the new one is ready for the next visitor */
const PATIENCE = 1500;
export async function cached(key, fn, ttl = TTL) {
  const h = store.get(key), now = Date.now(); if (h && (h.busy || now - h.at < ttl)) return h.busy || h.v;
  const busy = (async () => {
    const s = ttl >= TTL ? await take(key) : null; if (s && now - s.at < ttl) { store.set(key, s); return s.v; }
    const old = [h, s].filter(x => x?.v && now - x.at < OLD).sort((a, b) => b.at - a.at)[0], fresh = (async () => {
      try { const v = await fn(); store.set(key, { v, at: Date.now() }); if (ttl >= TTL) after(lay(key, v)); return v; }
      catch (e) { if (old && !e.gone) { store.set(key, { v: old.v, at: now - ttl + 60e3 }); return old.v; } store.delete(key); throw e; }
    })(); if (!old) return fresh;
    after(fresh); return Promise.race([fresh, new Promise(ok => { const t = setTimeout(() => ok(old.v), PATIENCE); t.unref?.(); fresh.finally(() => clearTimeout(t)).catch(() => {}); })]);
  })(); store.set(key, { ...h, busy }); if (store.size > 3000) store.delete(store.keys().next().value); return busy;
}
/** let something finish after the answer has gone out, also on a server that goes to sleep at once */
const after = p => { p = Promise.resolve(p).catch(() => {}); globalThis[Symbol.for('@vercel/request-context')]?.get?.()?.waitUntil?.(p); };
export async function get(url, { headers = {}, as = 'json', timeout = 9000, method = 'GET', body } = {}) {
  let r; try { r = await fetch(url, { method, body, headers: { 'User-Agent': 'readme-store', ...headers }, signal: AbortSignal.timeout(timeout) }); } catch { throw new Oops('That site took too long to answer', 'It will try again by itself'); }
  if (r.status === 404) throw new Oops('Not found'); if (r.status === 403 || r.status === 429) throw new Oops('Too many requests right now', 'It will try again by itself'); if (!r.ok) throw new Oops(`That site answered with an error (${r.status})`, 'It will try again by itself');
  return as === 'buffer' ? { type: r.headers.get('content-type') || '', data: Buffer.from(await r.arrayBuffer()) } : as === 'text' ? r.text() : as === 'raw' ? { json: await r.json(), headers: r.headers } : r.json();
}
export const rest = (path, o = {}) => { const T = tokens(); return get('https://api.github.com' + path, { ...o, headers: { Accept: 'application/vnd.github+json', ...(T.length ? { Authorization: 'Bearer ' + T[turn++ % T.length] } : {}), ...o.headers } }); };
export async function gql(query, variables = {}) {
  const T = tokens(); if (!T.length) throw new Oops('No GitHub token on the server', 'Set GITHUB_TOKEN, see the README');
  for (let i = 0; i < Math.min(3, T.length + 1); i++) {
    let d; try { d = await get('https://api.github.com/graphql', { method: 'POST', body: JSON.stringify({ query, variables }), headers: { Authorization: 'Bearer ' + T[turn++ % T.length], 'Content-Type': 'application/json' } }); } catch (e) { if (i) throw e; continue; }
    if (d.data && !(d.errors || []).some(e => e.type === 'NOT_FOUND')) return d.data;
    const e = (d.errors || [])[0] || {}; if (e.type === 'NOT_FOUND') throw Object.assign(new Oops(variables.n ? 'No such repository' : `No GitHub user called ${variables.u || ''}`.trim(), 'Check the spelling'), { gone: true });
    if (e.type !== 'RATE_LIMITED' && i) throw new Oops('GitHub could not answer that', 'It will try again by itself');
  }
  throw new Oops('GitHub is busy', 'It will try again by itself');
}
export const userOk = u => /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(u || '');
const need = u => { if (!userOk(u)) throw new Oops(u ? 'That is not a GitHub username' : 'Add your GitHub username', '?user=your-name'); return u; };
const today = tz => new Date(Date.now() + (+tz || 0) * 3600e3).toISOString().slice(0, 10);

/** ask for several years at once, a few per question, all questions together */
const yearly = async (user, years, fields, per = 3) => Object.assign({}, ...(await Promise.all(Array.from({ length: Math.ceil(years.length / per) }, (_, i) => years.slice(i * per, i * per + per)).map(part => gql(`query($u:String!){user(login:$u){${part.map(v => `y${v}:contributionsCollection(from:"${v}-01-01T00:00:00Z",to:"${v}-12-31T23:59:59Z"){${fields}}`).join(' ')}}}`, { u: user })))).map(d => d.user));
/** who it is, and in which years they were active. One question, used by everything */
const about = user => cached('abt:' + need(user).toLowerCase(), async () => (await gql(`query($u:String!){user(login:$u){login name bio company location createdAt avatarUrl(size:160) followers{totalCount} following{totalCount} all:repositories(ownerAffiliations:OWNER,privacy:PUBLIC){totalCount}
    prs:pullRequests{totalCount} merged:pullRequests(states:MERGED){totalCount} issues{totalCount} to:repositoriesContributedTo(first:1,contributionTypes:[COMMIT,ISSUE,PULL_REQUEST]){totalCount} contributionsCollection{contributionYears}}}`, { u: user })).user);
const DAYS = 'contributionCalendar{weeks{contributionDays{date contributionCount}}}', flat = c => c.contributionCalendar.weeks.flatMap(w => w.contributionDays.map(x => ({ date: x.date, count: x.contributionCount })));
/** every year at once: the days, the commits and the reviews. Years that are over never change, so they are asked for once a week */
const history = user => cached('his:' + need(user).toLowerCase(), async () => {
  const y = (await about(user)).contributionsCollection.contributionYears.slice().sort(), now = new Date().getUTCFullYear(), past = y.filter(v => v < now), fields = 'totalCommitContributions restrictedContributionsCount totalPullRequestReviewContributions ' + DAYS, small = d => Object.values(d).map(c => ({ days: flat(c), commits: c.totalCommitContributions + c.restrictedContributionsCount, reviews: c.totalPullRequestReviewContributions }));
  const [a, b] = await Promise.all([past.length ? cached(`old:${user.toLowerCase()}:${past.length}:${past.at(-1)}`, async () => small(await yearly(user, past, fields)), 7 * 24 * 3600e3) : [], y.at(-1) >= now ? yearly(user, [y.at(-1)], fields).then(small) : []]), all = [...a, ...b];
  return { days: all.flatMap(x => x.days).sort((p, q) => p.date < q.date ? -1 : 1), commits: all.reduce((n, x) => n + x.commits, 0), reviews: all.reduce((n, x) => n + x.reviews, 0) };
});
/** every day since the account's first contribution */
export const calendar = (user, tz) => history(user).then(({ days }) => { const t = today(tz); return days.filter(d => d.date <= t || d.count); });       // drop the empty days that have not happened yet
export const streak = async (user, tz) => streakOf(user, await calendar(user, tz));
/** name, totals that need no counting, languages and repositories */
export const basics = user => cached('bas:' + need(user).toLowerCase(), async () => {
  const [u, b] = await Promise.all([about(user), gql(`query($u:String!){user(login:$u){repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC,orderBy:{field:STARGAZERS,direction:DESC}){nodes{name description stargazerCount forkCount primaryLanguage{name color} languages(first:12,orderBy:{field:SIZE,direction:DESC}){edges{size node{name color}}}}}}}`, { u: user })]), R = b.user.repositories.nodes;
  return { years: u.contributionsCollection.contributionYears, user: u.login, name: u.name || u.login, bio: u.bio || '', company: u.company || '', location: u.location || '', since: u.createdAt, avatarUrl: u.avatarUrl, followers: u.followers.totalCount, following: u.following.totalCount, repos: u.all.totalCount, stars: R.reduce((a, r) => a + r.stargazerCount, 0), forks: R.reduce((a, r) => a + r.forkCount, 0), prs: u.prs.totalCount, merged: u.merged.totalCount, issues: u.issues.totalCount, contributed: u.to.totalCount,
    list: R.map(r => ({ name: r.name, about: r.description || '', stars: r.stargazerCount, forks: r.forkCount, lang: r.primaryLanguage, langs: r.languages.edges.map(e => [e.node.name, e.node.color || '#8B949E', e.size]) })) };
});
/** the same, plus every commit and review ever */
export const person = user => cached('who:' + need(user).toLowerCase(), async () => { const [p, h] = await Promise.all([basics(user), history(user)]); return { ...p, commits: h.commits, reviews: h.reviews }; });
/** which year a season is about. In January that is still the year that has just ended: nobody wants to share three days */
export const seasonYear = (year, day) => { const now = +day.slice(0, 4), y = Math.round(+year); return y >= 2005 && y <= now ? y : day.slice(5, 7) === '01' ? now - 1 : now; };
/** one year, told as a season. Only public repositories are ever named */
export const season = (user, year, tz) => { const y = seasonYear(year, today(tz)); return cached(`sea:${need(user).toLowerCase()}:${y}:${+tz || 0}`, async () => {
  const [p, c] = await Promise.all([basics(user), gql(`query($u:String!){user(login:$u){contributionsCollection(from:"${y}-01-01T00:00:00Z",to:"${y}-12-31T23:59:59Z"){totalCommitContributions totalIssueContributions totalPullRequestContributions totalPullRequestReviewContributions ${DAYS} commitContributionsByRepository(maxRepositories:20){repository{nameWithOwner isPrivate} contributions{totalCount}}}}}`, { u: user }).then(d => d.user.contributionsCollection)]), L = await languages(user, { count: 30 }), top = c.commitContributionsByRepository.filter(r => !r.repository.isPrivate).sort((a, b) => b.contributions.totalCount - a.contributions.totalCount)[0];
  const t = today(tz), days = flat(c).filter(d => d.date <= t || d.count); return tell(y, days, { commits: c.totalCommitContributions, issues: c.totalIssueContributions, prs: c.totalPullRequestContributions, reviews: c.totalPullRequestReviewContributions, place: top?.repository.nameWithOwner || '' }, { ...p, list: [{ langs: L.langs.map(l => [l.name, l.color]) }], lang: L.langs[0]?.name, tint: L.langs[0]?.color }); }); };
export const languages = async (user, { skip = [], hide = [], count = 8 } = {}) => { const p = await basics(user), m = new Map(); for (const r of p.list) if (!skip.includes(r.name.toLowerCase())) for (const [n, c, s] of r.langs) if (!hide.includes(n.toLowerCase())) m.set(n, { name: n, color: c, size: (m.get(n)?.size || 0) + s }); const a = [...m.values()].sort((x, y) => y.size - x.size), t = a.reduce((x, y) => x + y.size, 0) || 1; return { user: p.user, name: p.name, langs: a.slice(0, count).map(l => ({ ...l, share: l.size / t })) }; };
/** a picture as a data: address, so it can live inside the SVG */
export const picture = (url, ttl = 12 * 3600e3) => cached('img:' + url, async () => { const b = await get(url, { as: 'buffer' }); return `data:${b.type.split(';')[0] || 'image/png'};base64,${b.data.toString('base64')}`; }, ttl);
const repoOk = r => /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?\/[\w.-]{1,100}$/i.test(r || '');
export const split = r => { if (!repoOk(r)) throw new Oops('Add a repository', '?repo=owner/name'); return r.split('/'); };
export const repo = r => cached('repo:' + split(r).join('/').toLowerCase(), async () => { const [o, n] = split(r), d = (await gql('query($o:String!,$n:String!){repository(owner:$o,name:$n){name description stargazerCount forkCount pushedAt createdAt isArchived owner{login avatarUrl(size:80)} licenseInfo{spdxId} primaryLanguage{name color} issues(states:OPEN){totalCount} pullRequests(states:OPEN){totalCount} latestRelease{tagName} repositoryTopics(first:4){nodes{topic{name}}} languages(first:6,orderBy:{field:SIZE,direction:DESC}){edges{size node{name color}}}}}', { o, n })).repository; return { owner: d.owner.login, name: d.name, about: d.description || '', stars: d.stargazerCount, forks: d.forkCount, issues: d.issues.totalCount, prs: d.pullRequests.totalCount, lang: d.primaryLanguage, license: d.licenseInfo?.spdxId, release: d.latestRelease?.tagName, topics: d.repositoryTopics.nodes.map(x => x.topic.name), langs: d.languages.edges.map(e => [e.node.name, e.node.color || '#8B949E', e.size]), pushed: d.pushedAt, created: d.createdAt }; });
export const contributors = (r, max = 48) => cached(`who:${split(r).join('/').toLowerCase()}:${max}`, async () => { const [o, n] = split(r), a = (await rest(`/repos/${o}/${n}/contributors?per_page=100`)).filter(u => u.type !== 'Bot').slice(0, max), tot = (await repo(r)); const pics = await Promise.all(a.map(u => picture(u.avatar_url + (u.avatar_url.includes('?') ? '&' : '?') + 's=64').catch(() => null))); return { repo: `${tot.owner}/${tot.name}`, people: a.map((u, i) => ({ name: u.login, count: u.contributions, pic: pics[i] })) }; }, 6 * 3600e3);
/** when each star arrived; big repositories are sampled evenly */
export const starTimes = r => cached('stars:' + split(r).join('/').toLowerCase(), async () => { const [o, n] = split(r), d = await repo(r), pages = Math.ceil(Math.min(d.stars, 40000) / 100), want = pages <= 10 ? Array.from({ length: pages }, (_, i) => i + 1) : Array.from({ length: 10 }, (_, i) => 1 + Math.round(i * (pages - 1) / 9)), P = []; for (const p of [...new Set(want)]) { const a = await rest(`/repos/${o}/${n}/stargazers?per_page=100&page=${p}`, { headers: { Accept: 'application/vnd.github.star+json' } }).catch(e => { throw e.message === 'Not found' ? new Oops('GitHub only shares star dates with the owner of a repository', 'Run this with the owner’s token') : e; }); if (pages <= 10) a.forEach((s, i) => P.push([s.starred_at, (p - 1) * 100 + i + 1])); else if (a[0]) P.push([a[0].starred_at, (p - 1) * 100 + 1]); } P.push([new Date().toISOString(), d.stars]); return { repo: `${d.owner}/${d.name}`, stars: d.stars, created: d.created, points: P }; }, 3 * 3600e3);
/** someone's profile README: the text, or '' when there is none */
export const readme = user => cached('rd:' + need(user).toLowerCase(), () => rest(`/repos/${user}/${user}/readme`).then(d => Buffer.from(d.content || '', 'base64').toString('utf8'), e => { if (e.message === 'Not found') return ''; throw e; }));
/** the same README the way GitHub draws it, already cleaned by GitHub */
export const readmeHtml = user => cached('rh:' + need(user).toLowerCase(), () => rest(`/repos/${user}/${user}/readme`, { as: 'text', headers: { Accept: 'application/vnd.github.html' } }).catch(e => { if (e.message === 'Not found') return ''; throw e; }));
/** the last releases with the first useful line of their notes */
export const releases = r => cached('rel:' + split(r).join('/').toLowerCase(), async () => { const [o, n] = split(r), a = await rest(`/repos/${o}/${n}/releases?per_page=10`), line = s => String(s || '').replace(/<!--[\s\S]*?-->|<[^>]+>/g, '').split('\n').map(l => l.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^[\s#>*-]+|[*_`]/g, '').trim()).find(l => l.length > 14 && !/^(what'?s changed|changelog|full changelog|highlights|features|fixes|new contributors)/i.test(l)) || ''; return { repo: `${o}/${n}`, items: a.filter(v => !v.draft).map(v => ({ tag: v.tag_name, name: v.name || '', date: v.published_at, note: line(v.body).slice(0, 220) })) }; });
export const events = user => cached('ev:' + need(user).toLowerCase(), async () => { const a = []; for (const p of [1, 2, 3]) { const b = await rest(`/users/${user}/events/public?per_page=100&page=${p}`); a.push(...b); if (b.length < 100) break; } return a; });
