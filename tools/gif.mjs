// node tools/gif.mjs [scene ...]   writes loops/<scene>/<scene>.svg and .gif (needs Chrome and ffmpeg)
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, statSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { SCENES, SCENE_NAMES } from '../loops/scenes.js'; import { THEMES } from '../kit/themes.js'; import loops from '../components/loops/index.js'; import { chrome, FREEZE } from './chrome.mjs';
const root = new URL('../loops/', import.meta.url).pathname, want = process.argv.slice(2).filter(n => SCENES[n]), b = await chrome();
for (const n of want.length ? want : SCENE_NAMES) {
  const { T } = SCENES[n], step = SCENES[n].world ? 10 : SCENES[n].kind ? T > 4 ? 10 : 6 : T > 4 ? 8 : 5, N = Math.round(T * 100 / step), dir = root + n, tmp = mkdtempSync(join(tmpdir(), 'loop-')); mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/${n}.svg`, loops.draw({ style: n }, THEMES.midnight)); await b.show(`<style>body{margin:0}svg{display:block}</style>${loops.draw({ style: n, radius: '0' }, THEMES.midnight)}`, 480, 300); await b.run(FREEZE);
  for (let i = 0; i < N; i++) { await b.run(`freeze(${T * 12 + i * step / 100})`); writeFileSync(`${tmp}/${String(i).padStart(4, '0')}.png`, await b.shot(480, 300)); }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(100 / step), '-i', `${tmp}/%04d.png`, '-vf', `split[a][b];[a]palettegen=max_colors=${SCENES[n].world || SCENES[n].kind === 'desk' ? 128 : SCENES[n].kind === 'blip' ? 96 : 200}:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`, '-loop', '0', `${dir}/${n}.gif`]); rmSync(tmp, { recursive: true }); console.log(n.padEnd(14), `${N} frames`, `${Math.round(statSync(`${dir}/${n}.gif`).size / 1024)} KB`);
}
await b.close();
