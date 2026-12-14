// Vercel sends every request here (see vercel.json)
import { handle } from '../kit/handler.js';
export default async function (req, res) { try { const r = await handle(req.url, req.headers?.accept, req.headers?.['x-forwarded-host'] || req.headers?.host); res.writeHead(r.status, r.headers); res.end(req.method === 'HEAD' ? '' : r.body); } catch (e) { console.error(e); res.writeHead(500, { 'Content-Type': 'text/plain' }); res.end('Something broke'); } }
