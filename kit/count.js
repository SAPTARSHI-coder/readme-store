// Visitor numbers. On a server set KV_REST_API_URL and KV_REST_API_TOKEN (Vercel KV or Upstash, both have a free plan).
// Without them the count lives in a small file, which is fine on your own machine.
import { readFileSync, writeFileSync } from 'node:fs';
import { Oops } from './github.js';
const FILE = new URL('../.counts.json', import.meta.url); let mem = null;
export async function bump(key, add = true) {
  const { KV_REST_API_URL: u, KV_REST_API_TOKEN: k } = process.env;
  if (u && k) { const r = await fetch(`${u}/${add ? 'incr' : 'get'}/${encodeURIComponent('views:' + key)}`, { headers: { Authorization: 'Bearer ' + k }, signal: AbortSignal.timeout(4000) }); return +(await r.json()).result || 0; }
  if (process.env.VERCEL) throw new Oops('This counter is not set up yet', 'The server needs a key-value store');        // nothing written here would last
  mem ??= (() => { try { return JSON.parse(readFileSync(FILE, 'utf8')); } catch { return {}; } })(); if (add) { mem[key] = (mem[key] || 0) + 1; try { writeFileSync(FILE, JSON.stringify(mem)); } catch {} } return mem[key] || 0;
}
