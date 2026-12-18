// The fixed bridge between the page and the wasm UI.
const token = new URLSearchParams(location.search).get('t');
const $ = id => document.getElementById(id);
const enc = new TextEncoder(), dec = new TextDecoder();
let wasm, seq = 0, timer, poll;
const cstr = p => { const b = new Uint8Array(wasm.memory.buffer); let e = p; while (b[e]) e++; return dec.decode(b.subarray(p, e)); };

function decorate() {
  for (const t of document.querySelectorAll('time')) t.textContent = new Date(t.dataset.ts * 1000).toLocaleString();
  const q = $('q').value;
  let re;
  const words = (q.match(/"[^"]+"|[^\s"]+/g) || []).map(w => w.replace(/"/g, ''));
  try { re = words.length && new RegExp(words.map(w => '(?:' + w + ')').join('|'), 'gi'); } catch { return; }
  if (!re) return;
  for (const el of document.querySelectorAll('.snip, h2')) {
    const text = el.textContent, out = [];
    let last = 0;
    for (const m of text.matchAll(re)) {
      if (!m[0]) continue;
      const mark = document.createElement('mark');
      mark.textContent = m[0];
      out.push(text.slice(last, m.index), mark);
      last = m.index + m[0].length;
    }
    if (out.length) el.replaceChildren(...out, text.slice(last));
  }
}

async function search() {
  const mine = ++seq;
  $('status').textContent = 'Searching…';
  const res = await fetch('/api/search?t=' + token + '&q=' + encodeURIComponent($('q').value) + '&src=' + $('src').value);
  const bytes = enc.encode(await res.text() + '\0');
  if (mine !== seq) return;   // a newer search is already running
  const p = Number(wasm.alloc_export(BigInt(bytes.length)));
  new Uint8Array(wasm.memory.buffer).set(bytes, p);
  wasm.render(BigInt(p));
}

const env = {
  ui_set: (id, html) => { $(cstr(id)).innerHTML = cstr(html); },
  ui_done: indexing => { decorate(); clearTimeout(poll); if (indexing) poll = setTimeout(search, 3000); },
};
const nop = () => 0;
const wasi = new Proxy({}, { get: () => nop });

$('q').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 300); });
$('src').addEventListener('change', search);
$('refresh').addEventListener('click', async () => { await fetch('/api/reindex?t=' + token); setTimeout(search, 500); });
document.addEventListener('click', e => {
  const cmd = e.target.dataset && e.target.dataset.cmd;
  if (!cmd) return;
  const a = document.createElement('textarea');
  a.value = cmd; document.body.appendChild(a); a.select();
  e.target.textContent = document.execCommand('copy') ? 'Copied' : 'Select and Ctrl+C';
  a.remove();
  setTimeout(() => { e.target.textContent = 'Copy'; }, 1500);
});

(async () => {
  const bin = await (await fetch('/app.wasm')).arrayBuffer();
  wasm = (await WebAssembly.instantiate(bin, { env, wasi_snapshot_preview1: wasi })).instance.exports;
  wasm._initialize?.();
  $('q').value = new URLSearchParams(location.search).get('q') || '';
  search();
})().catch(e => { $('status').textContent = 'Could not start the UI: ' + e; });
