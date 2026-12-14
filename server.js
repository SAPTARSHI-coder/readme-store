// npm run dev, then open http://localhost:4321
import http from 'node:http';
import { handle } from './kit/handler.js';
try { process.loadEnvFile(new URL('.env', import.meta.url).pathname); } catch {}
const port = +process.env.PORT || 4321, host = process.env.HOST || '127.0.0.1';
http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  try { const r = await handle(req.url, req.headers.accept, req.headers.host); res.writeHead(r.status, r.headers); res.end(req.method === 'HEAD' ? '' : r.body); } catch (e) { const bad = e instanceof URIError; if (!bad) console.error(e); res.writeHead(bad ? 400 : 500, { 'Content-Type': 'text/plain' }); res.end(bad ? 'Bad address' : 'Something broke'); }
}).listen(port, host, () => console.log(`README Store on http://localhost:${port}${process.env.GITHUB_TOKEN || process.env.GITHUB_TOKENS ? '' : '\nNo GITHUB_TOKEN set, so live GitHub cards show a note. Everything else works.'}`));
