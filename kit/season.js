// A year on GitHub, told as a season: what happened, and which kind of hero that makes you. Plain numbers in, plain words out.
import { num } from './svg.js';
export const DAYS = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' '), MONTHS = 'January February March April May June July August September October November December'.split(' ');
const at = s => new Date(s + 'T00:00:00Z');
export const nice = s => `${at(s).getUTCDate()} ${MONTHS[at(s).getUTCMonth()]}`;
/** each kind: how strongly a year fits (1 = it fits), the world it lives in, and the reason, always with the number behind it */
export const KINDS = {
  unbroken: { title: 'The Unbroken', world: 'ronin', fit: s => s.run.days / 100, why: s => `${num(s.run.days)} days in a row without a miss` },
  storm: { title: 'The Storm', world: 'redstorm', fit: s => s.best.count < 30 ? 0 : s.best.count / Math.max(1, s.perDay) / 9, why: s => `One day held ${num(s.best.count)} contributions, ${Math.round(s.best.count / Math.max(1, s.perDay))} times a normal one` },
  weekend: { title: 'The Weekend Hero', world: 'rooftop', fit: s => s.total < 60 ? 0 : s.weekend / .38, why: s => `${Math.round(s.weekend * 100)}% of it happened on a Saturday or a Sunday` },
  mentor: { title: 'The Mentor', world: 'keep', fit: s => s.reviews < 12 ? 0 : s.reviews / s.work / .14, why: s => `${num(s.reviews)} reviews of other people's work` },
  guild: { title: 'The Guild Hunter', world: 'dungeon', fit: s => s.prs < 20 ? 0 : s.prs / s.work / .2, why: s => `${num(s.prs)} pull requests sent into the dungeon` },
  detective: { title: 'The Detective', world: 'caseboard', fit: s => s.issues < 12 ? 0 : s.issues / s.work / .16, why: s => `${num(s.issues)} cases opened, also known as issues` },
  comeback: { title: 'The Comeback', world: 'powerup', fit: s => s.total < 60 ? 0 : s.late / Math.max(1, s.early) / 3.2, why: s => `The second half of the year was ${s.early ? (s.late / s.early).toFixed(1).replace('.0', '') + ' times bigger than the first' : 'when it all began'}` },
  rocket: { title: 'The Rocket', world: 'starcrawl', fit: s => s.total < 60 ? 0 : s.early / Math.max(1, s.late) / 3.6, why: () => 'Most of it happened in the first half of the year' },
  clockwork: { title: 'The Clockwork', world: 'mecha', fit: s => s.active / Math.max(1, s.days) / .74, why: s => `Active on ${num(s.active)} of ${num(s.days)} days` },
  shapeshifter: { title: 'The Shapeshifter', world: 'starlight', fit: s => s.langs.length / 11, why: s => `${s.langs.length} languages, one person` },
  legend: { title: 'The Legend', world: 'voyage', fit: s => s.stars < 400 ? 0 : Math.log10(s.stars) / 3.1, why: s => `${num(s.stars)} stars up in the sky` },
  smith: { title: 'The Lone Smith', world: 'shadow', fit: s => s.commits < 100 ? 0 : s.commits / s.work / 1.02, why: s => `${num(s.commits)} commits, one blow of the hammer at a time` },
  origin: { title: 'The Origin Story', world: 'lantern', fit: s => s.total < 60 ? 2 : 0, why: s => s.total ? `${num(s.total)} contributions. Every hero starts small` : 'The first page is still empty. Good' },
  traveller: { title: 'The Traveller', world: 'neoncity', fit: () => .5, why: s => `${num(s.active)} days out on the road` },
};
/** days: the whole calendar. y: totals of that year. p: the account */
export function season(year, days, y = {}, p = {}) {
  const D = days.filter(d => d.date.startsWith(year + '-')), total = D.reduce((a, d) => a + d.count, 0), on = D.filter(d => d.count), best = D.reduce((a, d) => d.count > a.count ? d : a, { count: 0, date: `${year}-01-01` });
  let run = { days: 0 }, n = 0; D.forEach((d, i) => { n = d.count ? n + 1 : 0; if (n > run.days) run = { days: n, from: D[i - n + 1].date, to: d.date }; });
  const week = DAYS.map(() => 0), months = MONTHS.map(() => 0); D.forEach(d => { week[at(d.date).getUTCDay()] += d.count; months[at(d.date).getUTCMonth()] += d.count; });
  const half = months.slice(0, 6).reduce((a, b) => a + b, 0), langs = [...new Map((p.list || []).flatMap(r => r.langs || []).map(([n, c]) => [n, c]))], commits = y.commits || 0, prs = y.prs || 0, reviews = y.reviews || 0, issues = y.issues || 0, last = D.at(-1)?.date || `${year}-12-31`;
  const s = { year, user: p.user || '', name: p.name || p.user || '', total, days: D.length, active: on.length, perDay: total / Math.max(1, on.length), run, best: { count: best.count, date: best.date, label: nice(best.date), day: DAYS[at(best.date).getUTCDay()] }, week, day: DAYS[week.indexOf(Math.max(...week))], weekend: total ? (week[0] + week[6]) / total : 0, months, peak: MONTHS[months.indexOf(Math.max(...months))], early: half, late: total - half, langs, lang: p.lang || langs[0]?.[0] || '', tint: p.tint || langs[0]?.[1] || '', place: y.place || '', commits, prs, reviews, issues, work: Math.max(1, commits + prs + reviews + issues), stars: p.stars || 0, last, over: last === `${year}-12-31` };
  const kind = Object.keys(KINDS).map(k => [k, KINDS[k].fit(s)]).sort((a, b) => b[1] - a[1])[0][0]; return { ...s, kind, title: KINDS[kind].title, world: KINDS[kind].world, why: KINDS[kind].why(s) };
}
/** the seven parts. big = the giant words, over = the line before it, under = the lines after it, draw = a small chart */
export function parts(s) {
  const one = s.total === 1, quiet = !s.total;
  return [
    { over: `Season ${s.year}`, big: s.name || s.user, under: [quiet ? 'The pilot has not aired yet' : s.over ? `A story in ${s.days} days` : `A story in ${s.days} days, so far`] },
    { over: quiet ? 'It was a quiet year' : 'It took you', big: num(s.total), under: [`contribution${one ? '' : 's'}`, ...(s.active > 1 ? [`About ${num(Math.round(s.perDay))} on every day you showed up`] : [])], draw: 'months' },
    { over: 'You did not stop for', big: `${num(s.run.days)} day${s.run.days === 1 ? '' : 's'}`, under: s.run.days > 1 ? [`From ${nice(s.run.from)} to ${nice(s.run.to)}`] : ['A short run. There is always next season'] },
    { over: s.best.count ? `Then came ${s.best.day}, ${s.best.label}` : 'The big day', big: s.best.count ? num(s.best.count) : 'Soon', under: [s.best.count ? `contribution${s.best.count === 1 ? '' : 's'} in a single day` : 'It is still on its way'] },
    { over: 'The day that was yours', big: quiet ? 'Any day' : s.day + 's', under: quiet ? ['Pick one'] : [`${s.peak} was the loudest month`], draw: 'week' },
    { over: 'Your weapon of choice', big: s.lang || 'Bare hands', under: s.place ? [`Used most in ${s.place}`] : [], draw: 'weapon' },
    { over: 'So this is who you were', big: s.title, under: [s.why], draw: 'hero' },
  ];
}
