// The catalogue. To add a component: make a folder with an index.js, then add its name here.
import '../worlds/index.js';        // adds every world's palette to the themes
export const GROUPS = {
  'Anime and series': ['season', 'poster', 'cover', 'view', 'saga', 'tradingcard', 'mascot', 'pet', 'hero', 'manga', 'dialogue', 'episode', 'watching', 'chapter', 'trail'],
  'Live from GitHub': ['streak', 'stats', 'languages', 'graph', 'city', 'calendar', 'trophies', 'repo', 'contributors', 'stars', 'clock', 'activity', 'wrapped', 'profile', 'releases', 'verdict', 'views'],
  'Words and headers': ['banner', 'daytime', 'bento', 'desk', 'retro', 'typing', 'heading', 'divider', 'quote', 'joke', 'marquee', 'led', 'neon', 'footer'],
  'Icons and badges': ['icons', 'toolkit', 'badge', 'social', 'action', 'status', 'skills'],
  Blocks: ['terminal', 'code', 'tree', 'diagram', 'project', 'timeline', 'progress', 'countdown', 'music', 'weather', 'blog', 'books', 'radar'],
  'Scores from other sites': ['leetcode', 'codeforces', 'hackerrank', 'npm', 'pypi', 'wakatime', 'stackoverflow', 'chess', 'discord'],
  Loops: ['loops'],
};
export const NAMES = Object.values(GROUPS).flat();
export const COMPONENTS = new Map(await Promise.all(NAMES.map(async n => [n, (await import(`./${n}/index.js`)).default])));
