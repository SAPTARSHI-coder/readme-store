// style=shuffle: every picture of one page load shows the same world, and the next load shows the next world.
// GitHub fetches all the pictures of a README within a second or two, so the first one deals a world and holds it for a moment.
// With a shared shelf (Vercel KV or Upstash) every server sees the same world; without one, this server keeps it.
import { WORLD_NAMES, WORLDS } from '../worlds/index.js';
import { cmd } from './shelf.js';
import { rng } from './svg.js';
/** every world once before any comes back, in an order where neighbours look different */
export const ORDER = (() => { const r = rng('shuffle'), a = [...WORLD_NAMES]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
export const HOLD = 2500;
const mem = new Map(), busy = new Map(), name = deck => 'rs1:shuffle:' + String(deck || 'all').toLowerCase().replace(/[^a-z\d_-]/g, '').slice(0, 40);
/** the world for this moment of this deck. A deck is a README: give every picture of it the same deck, like your username */
export function deal(deck, hold = HOLD, now = Date.now()) {
  const key = name(deck), m = mem.get(key); if (m && now < m.until) return Promise.resolve(m.w);
  if (busy.has(key)) return busy.get(key);
  const p = (async () => {
    const got = await cmd(['GET', key]); let w, until;
    if (typeof got === 'string' && got.includes('|')) [w, until] = [got.split('|')[0], +got.split('|')[1]];
    if (!WORLDS[w] || !(until > Date.now())) {
      const n = await cmd(['INCR', key + ':n']);
      if (typeof n === 'number') { const pick = ORDER[n % ORDER.length], end = Date.now() + hold, ok = await cmd(['SET', key, `${pick}|${end}`, 'NX', 'PX', hold]);
        if (ok === 'OK') { cmd(['EXPIRE', key + ':n', 2592000]); [w, until] = [pick, end]; } else { const again = await cmd(['GET', key]); [w, until] = typeof again === 'string' ? [again.split('|')[0], +again.split('|')[1]] : [pick, end]; } }
      else { const n2 = (m?.n ?? -1) + 1; [w, until] = [ORDER[n2 % ORDER.length], now + hold]; mem.set(key, { w, until, n: n2 }); return w; }        // no shelf: this server's own count
    }
    mem.set(key, { w, until, n: m?.n }); if (mem.size > 500) mem.delete(mem.keys().next().value); return WORLDS[w] ? w : ORDER[0];
  })().finally(() => busy.delete(key));
  busy.set(key, p); return p;
}
/** {world}, {n} and {count} in the words of a picture */
export const words = (s, w) => s.replace(/\{world\}/g, WORLDS[w].title).replace(/\{n\}/g, String(WORLD_NAMES.indexOf(w) + 1)).replace(/\{count\}/g, String(WORLD_NAMES.length));
