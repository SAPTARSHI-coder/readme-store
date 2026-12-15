// A shared shelf for answers, so every server does not have to ask again. Needs KV_REST_API_URL and KV_REST_API_TOKEN (Vercel KV or Upstash); without them it does nothing.
import { gzipSync, gunzipSync } from 'node:zlib';
/** where the key-value store is. Vercel may put a word in front of the names, like STORAGE_KV_REST_API_URL, and Upstash has names of its own */
export const at = (env = process.env) => { for (const [a, b] of [['KV_REST_API_URL', 'KV_REST_API_TOKEN'], ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN']]) for (const n of Object.keys(env).filter(n => n === a || n.endsWith('_' + a)).sort((p, q) => p.length - q.length)) { const u = env[n], k = env[n.slice(0, -a.length) + b]; if (u && k && /^https:\/\//.test(u)) return { u: u.replace(/\/+$/, ''), k }; } return null; };
const call = async (s, cmd) => { const r = await fetch(s.u, { method: 'POST', headers: { Authorization: 'Bearer ' + s.k, 'Content-Type': 'application/json' }, body: JSON.stringify(cmd), signal: AbortSignal.timeout(1500) }); if (!r.ok) throw new Error('shelf ' + r.status); return (await r.json()).result; };
/** one command on the shelf, like ['GET', key]; undefined when there is no shelf or it does not answer */
export async function cmd(c) { const s = at(); if (!s) return undefined; try { return await call(s, c); } catch { return undefined; } }
/** { v, at } or null; a shelf that is slow or down never gets in the way */
export async function take(key) { const s = at(); if (!s) return null; try { const x = await call(s, ['GET', 'rs1:' + key]); return x ? JSON.parse(gunzipSync(Buffer.from(x, 'base64')).toString()) : null; } catch { return null; } }
/** keep for a week, so there is something to show when GitHub is down */
export async function lay(key, v) { const s = at(); if (!s) return; try { const x = gzipSync(JSON.stringify({ v, at: Date.now() })).toString('base64'); if (x.length < 9e5) await call(s, ['SET', 'rs1:' + key, x, 'EX', 604800]); } catch {} }
