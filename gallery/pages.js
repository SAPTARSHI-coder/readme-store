// The pages you can read: copy a line of code, and put your own name in all of them at once.
import { $, $$, copy, remember, keep, whois, login } from '/ui/ui.js';
for (const b of $$('[data-copy]')) b.onclick = () => copy(b.parentElement.querySelector('code').textContent, 'Copied. Paste it into README.md');
const me = $('.me'); if (me) {
  const box = $('input', me), bad = t => $('.bad').textContent = t, C = $$('.set code').map(c => [c, c.textContent]), I = $$('img[data-live]'), put = u => { for (const [c, t] of C) c.textContent = t.replaceAll('YOUR-NAME', u); for (const i of I) i.src = i.dataset.live.replace('YOUR-NAME', encodeURIComponent(u)); };
  me.onsubmit = async e => { e.preventDefault(); const u = login(box.value); if (!u) return bad('Type your GitHub username first.'); const b = $('.btn', me); b.disabled = true; bad(''); const a = await whois(u); b.disabled = false; if (a.error) return bad(a.error); keep('rsUser', a.user); box.value = a.user; put(a.user); };
  box.value = remember('rsUser');
}
