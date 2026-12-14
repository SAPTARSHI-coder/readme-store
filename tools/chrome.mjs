// A tiny driver for the Chrome you already have. It starts with an empty throwaway profile and never touches yours.
import { spawn } from 'node:child_process'; import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const APP = process.env.CHROME || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'google-chrome');
export async function chrome() {
  const dir = mkdtempSync(join(tmpdir(), 'readme-store-')), p = spawn(APP, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  // when a script stops early, its Chrome stops with it
  const end = () => { try { p.kill('SIGKILL'); rmSync(dir, { recursive: true, force: true }); } catch {} }; process.once('exit', end); for (const k of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.once(k, () => process.exit(1));
  const url = await new Promise((ok, no) => { let b = ''; p.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); p.on('error', no); setTimeout(() => no(new Error('Chrome did not start')), 20000).unref(); });
  const s = new WebSocket(url); await new Promise(r => s.onopen = r); let n = 0; const wait = new Map(); s.onmessage = e => { const m = JSON.parse(e.data); wait.get(m.id)?.(m); wait.delete(m.id); };
  const raw = (method, params = {}, sessionId) => new Promise((ok, no) => { const id = ++n; wait.set(id, m => m.error ? no(new Error(method + ': ' + m.error.message)) : ok(m.result)); s.send(JSON.stringify({ id, method, params, sessionId })); });
  const { targetId } = await raw('Target.createTarget', { url: 'about:blank' }), { sessionId } = await raw('Target.attachToTarget', { targetId, flatten: true }), send = (m, q) => raw(m, q, sessionId); await send('Page.enable');
  const run = async expression => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'page error'); return r.result.value; };
  return { send, run, show: async (html, w, h, scale = 1) => { await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: scale, mobile: false }); const { frameTree } = await send('Page.getFrameTree'); await send('Page.setDocumentContent', { frameId: frameTree.frame.id, html }); },
    shot: async (w, h) => Buffer.from((await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height: h, scale: 1 }, optimizeForSpeed: true })).data, 'base64'),
    close: async () => { const gone = new Promise(r => p.exitCode !== null || p.signalCode ? r() : p.once('exit', r)), late = setTimeout(() => p.kill('SIGKILL'), 4000); raw('Browser.close').catch(() => {}); await gone; clearTimeout(late); s.close(); process.off('exit', end); try { rmSync(dir, { recursive: true, force: true }); } catch {} } };
}
/** freeze every animation in the page at a time, in seconds */
export const FREEZE = `window.freeze = t => { for (const a of document.getAnimations({ subtree: true })) { a.pause(); a.currentTime = t * 1000; } for (const s of document.querySelectorAll('svg')) { s.pauseAnimations(); s.setCurrentTime(t); } return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }`;
