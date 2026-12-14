// node tools/pixels.mjs   samples every logo on a 20 x 20 grid and writes kit/pixels.json (needs Chrome)
import { writeFileSync } from 'node:fs';
import { Card } from '../kit/svg.js'; import { LOGOS, SOCIAL, logo } from '../kit/logos.js'; import { chrome } from './chrome.mjs';
const N = 20, Z = 8, b = await chrome(), out = {};
await b.show('<canvas id="c" width="160" height="160"></canvas>', 200, 200);
for (const [set, L] of [['', LOGOS], ['s:', SOCIAL]]) for (const [k, m] of Object.entries(L)) {
  const c = new Card(160, 160, k); logo(c, m, 2, 2, 156, { on: '#0D1117' });
  const px = await b.run(`(async()=>{const i=new Image();i.src='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(${JSON.stringify(String(c))})));await i.decode();const g=document.querySelector('#c').getContext('2d',{willReadFrequently:true});g.clearRect(0,0,160,160);g.drawImage(i,0,0,160,160);const d=g.getImageData(0,0,160,160).data,R=[];for(let y=0;y<${N};y++)for(let x=0;x<${N};x++){const M=new Map();let a=0;for(let v=0;v<${Z};v++)for(let u=0;u<${Z};u++){const o=((y*${Z}+v)*160+x*${Z}+u)*4;if(d[o+3]>127){a++;const q=[d[o],d[o+1],d[o+2]].map(z=>Math.round(z/24)*24).join();M.set(q,(M.get(q)||0)+1)}}if(a<${Z * Z * .42}){R.push('');continue}const t=[...M].sort((p,q)=>q[1]-p[1])[0][0].split(',').map(z=>Math.min(255,+z).toString(16).padStart(2,'0')).join('');R.push('#'+t.toUpperCase())}return R})()`);
  // keep a small palette, the way a sprite would
  const near = (p, q) => { const f = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), [x, y] = [f(p), f(q)]; return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); }, count = new Map(); px.forEach(p => p && count.set(p, (count.get(p) || 0) + 1));
  const pal = []; for (const [p] of [...count].sort((x, y) => y[1] - x[1])) if (pal.length < 7 && pal.every(q => near(p, q) > 46)) pal.push(p);
  out[set + k] = [pal, px.map(p => p ? pal.reduce((a, q, i) => near(p, q) < near(p, pal[a]) ? i : a, 0) : '.').join('')];
}
await b.close(); writeFileSync(new URL('../kit/pixels.json', import.meta.url), JSON.stringify(out)); console.log(Object.keys(out).length, 'sprites');
