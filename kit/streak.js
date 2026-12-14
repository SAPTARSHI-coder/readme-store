/** current run, longest run and total, from a list of { date, count } in order */
export function streakOf(user, days) {
  let end = days.length - 1; if (end >= 0 && !days[end].count) end--;                              // today may still be empty
  let current = 0; while (end - current >= 0 && days[end - current].count) current++;
  let longest = 0, run = 0; for (const d of days) { run = d.count ? run + 1 : 0; if (run > longest) longest = run; }
  return { user, days, current, longest, total: days.reduce((a, d) => a + d.count, 0), start: current ? days[end - current + 1].date : null };
}
