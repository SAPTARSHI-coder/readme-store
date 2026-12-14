// A made-up account, so previews never need the network. Nothing here is real.
import { rng } from './svg.js';
import { roast } from './roast.js';
import { streakOf } from './streak.js';
import { season, KINDS } from './season.js';
export { streakOf };
const iso = d => d.toISOString().slice(0, 10);
export function calendar(days = 760, streak = 128, end = new Date()) {
  const r = rng('readme-store'), out = [];
  for (let i = days - 1; i >= 0; i--) { const d = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate() - i)), wd = d.getUTCDay(), wave = .55 + .45 * Math.sin(i / 23), n = Math.floor((r() ** 1.8) * 19 * wave * (wd % 6 ? 1 : .45)) + (i < streak ? 1 : 0); out.push({ date: iso(d), count: i === streak ? 0 : i >= streak && r() < .16 ? 0 : n }); }
  return out;
}
export const DEMO = { streak: () => streakOf('demo', calendar()) };
const L = [['TypeScript', '#3178C6', 412], ['Python', '#3572A5', 301], ['Rust', '#DEA584', 188], ['CSS', '#663399', 121], ['Go', '#00ADD8', 96], ['HTML', '#E34C26', 74], ['Shell', '#89E051', 31], ['Lua', '#6A6AFF', 17]];
const sum = L.reduce((a, l) => a + l[2], 0);
export const PERSON = { user: 'demo', name: 'Ada Rivers', bio: 'Builds small tools that feel big', company: 'Night Shift Labs', location: 'Lisbon', since: '2019-04-12T00:00:00Z', followers: 1284, following: 96, repos: 47, stars: 3912, forks: 418, prs: 386, merged: 341, issues: 127, contributed: 58, commits: 8240, reviews: 214, list: [] };
Object.assign(DEMO, { stats: () => ({ ...PERSON, year: calendar().slice(-365).reduce((a, d) => a + d.count, 0) }), languages: () => ({ user: 'demo', name: 'Ada Rivers', langs: L.map(([name, color, size]) => ({ name, color, size, share: size / sum })) }), graph: () => ({ user: 'demo', days: calendar() }), city: () => streakOf('demo', calendar()) });
Object.assign(DEMO, { calendar: () => ({ user: 'demo', days: calendar() }) });
const NAMES = 'Ines Omar Yuki Lena Kofi Priya Mateo Aisha Noor Finn Zuri Leo Maya Igor Tala Hugo Wren Sami Rosa Arjun Elif Tomas Nia Pavel Juno Dara Milo Hana Cyrus Vera Otis Lila Bram Suki Ravi Cleo Ezra Anya Joao Mina Teo Safi Gwen Niko Ada Ida Rafa Uma'.split(' ');
Object.assign(DEMO, {
  trophies: () => ({ ...PERSON, streak: 128, years: 7 }),
  repo: () => ({ owner: 'ada-rivers', name: 'lantern', about: 'A tiny static site builder that lights up your notes. No config, no plugins, one command.', stars: 2814, forks: 193, issues: 12, prs: 4, lang: { name: 'TypeScript', color: '#3178C6' }, license: 'MIT', release: 'v2.4.0', topics: ['static-site', 'markdown'], langs: [], created: '2023-02-01T00:00:00Z' }),
  contributors: () => ({ repo: 'ada-rivers/lantern', people: NAMES.map((name, i) => ({ name, count: Math.round(900 / (i + 1) ** 1.2) + 1 })) }),
});
const grow = (n, from) => { const a = +new Date(from), b = Date.now(), r = rng('stars'), P = []; for (let i = 1; i <= n; i++) P.push(a + (b - a) * ((i / n) ** .55) * (.97 + r() * .03)); P.sort((x, y) => x - y); return P.map((v, i) => [new Date(Math.min(v, b)).toISOString(), i + 1]); };
Object.assign(DEMO, {
  stars: () => ({ repo: 'ada-rivers/lantern', stars: 814, created: '2023-02-01T00:00:00Z', points: grow(814, '2023-02-10') }),
  clock: () => ({ tz: 1, hours: [14, 9, 4, 1, 0, 0, 1, 3, 8, 14, 17, 15, 9, 12, 16, 19, 18, 13, 9, 12, 21, 27, 31, 24] }),
  activity: () => ({ user: 'demo', items: [['git-merge', 'b', 'Merged #212 in', 'ada-rivers/lantern', '2h'], ['git-commit-horizontal', 'a', 'Pushed to', 'ada-rivers/lantern', '5h'], ['star', 'sun', 'Starred', 'sharkdp/bat', '1d'], ['tag', 'c', 'Released v2.4.0 of', 'ada-rivers/lantern', '2d'], ['message-circle', 'a', 'Commented on #88 in', 'withastro/astro', '3d']].map(([icon, tint, verb, repo, ago]) => ({ icon, tint, verb, repo, ago })) }),
  wrapped: async () => { const { sumUp } = await import('../components/wrapped/index.js'); return sumUp('demo', calendar(), new Date().getUTCFullYear(), 'TypeScript'); },
  saga: () => { const s = streakOf('ada', calendar()); return { ...PERSON, streak: s.current, best: s.longest, total: 12840, since: s.start }; }, tradingcard: q => q?.user || !q ? PERSON : {},
  profile: () => ({ ...PERSON, pic: null }), views: () => ({ n: 48213 }),
});
const ahead = n => iso(new Date(Date.now() + n * 864e5)), wk = (n, a, b, seed) => { const r = rng(seed); return Array.from({ length: n }, (_, i) => Math.round((a + (b - a) * (i / n) ** 1.6) * (.86 + r() * .28))); };
Object.assign(DEMO, {
  weather: q => { const code = { clear: 0, part: 2, cloud: 3, fog: 45, rain: 63, snow: 73, storm: 95 }[q?.sky] ?? 2; return { city: 'Lisbon', country: 'Portugal', temp: code === 73 ? -2 : 17.4, code, day: q?.night !== '1', wind: 11, wet: 62, days: [[code, 19, 11], [0, 21, 12], [2, 20, 12], [63, 16, 11], [95, 15, 10], [3, 17, 9]].map(([c, hi, lo], i) => ({ date: ahead(i), code: c, hi, lo })) }; },
  blog: () => ({ title: 'Ada writes', posts: [['I rewrote my build tool and all I got was this tiny binary', 4, 'rust'], ['The case for boring databases', 19, 'postgres'], ['What a lighthouse taught me about caching', 41, 'design'], ['Ship it on a Tuesday', 66, 'habits'], ['Small tools, long lives', 90, 'essays'], ['Notes from my first conference talk', 120, 'life'], ['How Lantern renders 4,000 pages in a second', 150, 'performance']].map(([title, ago, tag]) => ({ title, date: ahead(-ago), tag })) }),
  leetcode: () => ({ user: 'ada', rank: 48210, solved: 612, of: 4142, levels: [{ name: 'Easy', n: 214, of: 980 }, { name: 'Medium', n: 331, of: 2162 }, { name: 'Hard', n: 67, of: 1000 }], rating: 1874, top: 6.4 }),
  codeforces: () => { const r = rng('cf'); let v = 1150; const points = Array.from({ length: 46 }, (_, i) => { v += (r() - .36) * 92; return [Date.now() - (46 - i) * 21 * 864e5, Math.round(v)]; }); return { user: 'ada', rating: points.at(-1)[1], best: Math.max(...points.map(p => p[1])), rank: '', bestRank: '', contests: 46, points }; },
  hackerrank: () => ({ user: 'ada', badges: [['Problem Solving', 6, 6, 202], ['Python', 5, 5, 88], ['C++', 5, 5, 40], ['SQL', 4, 5, 51], ['30 Days of Code', 3, 5, 22], ['Java', 2, 5, 14]].map(([name, stars, of, solved]) => ({ name, stars, of, solved })) }),
  npm: () => { const weeks = wk(52, 9000, 61000, 'npm'); return { name: 'lantern-cli', version: '2.4.0', about: 'A tiny static site builder that lights up your notes.', weeks, week: weeks.at(-1), year: weeks.reduce((a, b) => a + b, 0) }; },
  stackoverflow: () => ({ name: 'Ada Rivers', rep: 24817, gold: 12, silver: 64, bronze: 148, year: 1320 }),
});
Object.assign(DEMO, {
  releases: () => ({ repo: 'ada-rivers/lantern', items: [['v3.0.0', 5, 'A new renderer, twice as fast, and dark mode for every theme'], ['v2.4.1', 31, 'Fixes links with spaces in them'], ['v2.4.0', 52, 'Footnotes, side notes and a much calmer search'], ['v2.3.0', 97, 'Live preview while you type'], ['v2.2.0', 140, 'Themes you can share']].map(([tag, ago, note]) => ({ tag, name: '', note, date: ahead(-ago) })) }),
  wakatime: () => ({ user: 'ada', total: '28 hrs 14 mins', daily: '4 hrs 2 mins', editor: 'VS Code', languages: [['TypeScript', 46.2, '13 hrs 2 mins', '#3178C6'], ['Rust', 24.8, '7 hrs 1 min', '#DEA584'], ['Python', 15.1, '4 hrs 16 mins', '#3572A5'], ['CSS', 8.4, '2 hrs 22 mins', '#663399'], ['Markdown', 5.5, '1 hr 33 mins', '#083FA1']].map(([name, percent, text, color]) => ({ name, percent, text, color })) }),
  pypi: () => ({ name: 'lantern', version: '2.4.0', about: 'A tiny static site builder that lights up your notes.', day: 1840, week: 12630, month: 51900 }),
});
Object.assign(DEMO, {
  // invented shows, so no real title is ever used to sell this
  watching: () => ({ user: 'ada', count: 212, minutes: 71800, list: [['The Last Lighthouse', 7, 24, '#E4572E'], ['Moon Bakery', 3, 12, '#F7B538'], ['Iron Petals', 18, 26, '#8E44EC'], ['Static Hearts', 11, 12, '#12B5CB'], ['Kite Academy', 5, 13, '#3FA35A'], ['Salt and Thunder', 64, 0, '#2E4A9E'], ['Cat Who Debugs', 9, 10, '#D63384'], ['Paper Samurai', 2, 11, '#C7362F']].map(([title, at, of, color]) => ({ title, at, of, color, kind: 'Episode' })) }),
  discord: () => ({ user: 'ada.rivers', name: 'Ada', pic: null, status: 'online', words: '', song: 'Neon Tide', artist: 'The Night Shift', game: '', detail: '' }),
  chess: q => ({ user: 'ada-rivers', site: q?.site === 'lichess' ? 'Lichess' : 'Chess.com', list: [{ name: 'Rapid', rating: 1874, win: 412, loss: 318, draw: 64 }, { name: 'Blitz', rating: 1752, win: 988, loss: 940, draw: 87 }, { name: 'Bullet', rating: 1611, win: 310, loss: 342, draw: 21 }, { name: 'Daily', rating: 1702, win: 40, loss: 22, draw: 6 }] }),
});
DEMO.pet = q => ({ user: 'demo', total: 4210, streak: 128, today: 7, idle: 0, stars: 3912, merged: 341, followers: 1284, langs: L.map(([n, k, v]) => [n, k, v / sum]) });
DEMO.season = q => { const y = new Date().getUTCFullYear(), s = season(y, calendar(), { commits: 2140, prs: 386, reviews: 214, issues: 61, place: 'ada-rivers/lantern' }, { ...PERSON, list: [{ langs: L }], lang: 'TypeScript', tint: '#3178C6' }), k = Object.keys(KINDS).find(k => KINDS[k].world === q?.style) || ['shapeshifter', 'detective', 'mentor', 'guild', 'smith', 'clockwork'][(q?.style || '').length % 6]; return q?.style && q.style !== 'yours' ? { ...s, kind: k, title: KINDS[k].title, why: KINDS[k].why(s) } : s; };        // samples show a different hero in each world
DEMO.verdict = () => ({ user: 'ada', roast: roast('### Hi there\n' + '![x](https://img.shields.io/badge/a) '.repeat(17), { user: 'ada', repos: 47, stars: 3912 }) });
