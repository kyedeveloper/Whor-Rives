/* =========================================================
   Whor'Rives v5 — fitur lanjutan (tempel di akhir app.js)
   ========================================================= */
const W5 = { replay: false };
W5.NEW = ['kisahnabi', 'niatsholat', 'webmeta', 'pingweb', 'shortlink', 'videodur', 'md2html', 'jsonfmt', 'csv2xls', 'gzipb64', 'tilang', 'pajak', 'liburnas', 'waris', 'promptlib', 'ocr', 'qroff', 'bundel'];
if (!CATS.some(c => c.id === 'baru')) CATS.push({ id: 'baru', name: 'Baru', icon: '✧' });
['#4ade80', '#22d3ee', '#f87171', '#e879f9', '#facc15', '#818cf8'].forEach(c => { if (!ACCENTS.includes(c)) ACCENTS.push(c); });
const LVLOCK = { '#4ade80': 3, '#22d3ee': 5, '#f87171': 8, '#e879f9': 12, '#facc15': 18, '#818cf8': 25 };
const WKEY_ALIAS = {
  qr: ['qr', 'qris', 'barcode', 'qrcode'], qris: ['qr'], barcode: ['qr'], wa: ['wa', 'whatsapp', 'chat'],
  foto: ['gambar', 'foto', 'image', 'img'], gambar: ['gambar', 'foto', 'img'], teks: ['teks', 'text', 'tulis'],
  text: ['teks', 'text'], uang: ['duit', 'hitung', 'kalkulator', 'pajak'], zakat: ['zakat', 'sedekah'],
  hari: ['tanggal', 'libur', 'hari'], waris: ['warisan', 'faraid', 'ahli waris'], excel: ['excel', 'xls', 'csv', 'tabel'],
  json: ['json', 'rapi', 'format'], foto2: ['foto'], md: ['markdown', 'md'], ocr: ['ocr', 'foto', 'teks', 'scan'],
  ai: ['ai', 'prompt'], prompt: ['prompt', 'ai'], suara: ['tts', 'suara', 'audio'], gambar2: ['gambar']
};
function lev1(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, diff = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++diff > 1) return false;
    if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
  }
  return diff + (a.length - i) + (b.length - j) <= 1;
}
function smartScore(t, q) {
  const hay = (t.name + ' ' + t.desc + ' ' + t.id + ' ' + catName(t.cat)).toLowerCase();
  const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
  let score = 0;
  for (const tk of toks) {
    const alts = WKEY_ALIAS[tk] || [tk];
    let hit = 0;
    for (const a of alts) {
      if (hay.includes(a)) { hit = Math.max(hit, a === tk ? 3 : 2); continue; }
      if (a.length >= 4) for (const w of hay.split(/[^a-z0-9]+/)) if (w.length >= 3 && lev1(w, a)) { hit = Math.max(hit, 1); break; }
    }
    if (!hit) return 0;
    score += hit;
    if (t.name.toLowerCase().includes(tk)) score += 2;
  }
  return score + Math.min(3, (t.id.startsWith(toks[0]) ? 2 : 0));
}
const _filtered5 = filtered;
filtered = function () {
  const q = (state.q || '').trim();
  if (!q) {
    if (state.cat === 'baru') return TOOLS.filter(t => W5.NEW.includes(t.id));
    return _filtered5();
  }
  const sv = state.q; let base;
  state.q = '';
  try { base = state.cat === 'baru' ? TOOLS.filter(t => W5.NEW.includes(t.id)) : _filtered5(); } finally { state.q = sv; }
  return base.map(t => ({ t, s: smartScore(t, q) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s || (a.t.name > b.t.name ? 1 : -1)).map(x => x.t);
};
const _rg5 = renderGrid;
renderGrid = function () {
  _rg5();
  $$('#grid .card').forEach(c => {
    const id = c.dataset.open || c.dataset.id || (c.querySelector('[data-open]') || {}).dataset?.open;
    if (id && W5.NEW.includes(id)) c.classList.add('is-new');
  });
};
const _buildCats5 = buildCats;
buildCats = function () {
  _buildCats5();
  const b = $('#cats .cat[data-cat="baru"]');
  if (b) { const cnt = b.querySelector('b'); if (cnt) cnt.textContent = W5.NEW.length; }
};
const _palRender5 = palRender;
palRender = function () {
  const q = palQ.value.trim().toLowerCase();
  if (!q) { _palRender5(); markPalNums(); return; }
  palItems = TOOLS.map(t => ({ t, s: smartScore(t, q) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 40).map(x => x.t);
  palIdx = Math.max(0, Math.min(palIdx, palItems.length - 1));
  palList.innerHTML = palItems.length ? palItems.map((t, i) =>
    '<button class="pal-item' + (i === palIdx ? ' on' : '') + '" type="button" data-id="' + t.id + '"><span class="pal-num">' + (i < 9 ? i + 1 : '·') + '</span><span class="pi">' + t.icon + '</span><b>' + esc(t.name) + (W5.NEW.includes(t.id) ? ' <em class="newb">🆕</em>' : '') + '</b><small>' + esc(catName(t.cat)) + '</small><kbd>↵</kbd></button>'
  ).join('') : '<div class="pal-empty">Nggak ketemu. Coba kata lain — "qr", "foto", "pajak"…</div>';
  markPalNums();
};
function markPalNums() {
  $$('#palList .pal-item').forEach((el, i) => {
    if (!el.querySelector('.pal-num')) el.insertAdjacentHTML('afterbegin', '<span class="pal-num">' + (i < 9 ? i + 1 : '·') + '</span>');
    if (i < 9) el.querySelector('.pal-num').textContent = i + 1;
  });
}
document.addEventListener('keydown', e => {
  if (!palette.classList.contains('show')) return;
  if (/^[1-9]$/.test(e.key) && document.activeElement === palQ && !palQ.value.trim()) { /* number typed in empty query = jump */ }
  if (/^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && (!palQ.value.trim() || document.activeElement === palQ)) {
    const t = palItems[+e.key - 1];
    if (t) { e.preventDefault(); closePalette(); openTool(t.id); }
  }
}, true);

/* ---------- riwayat hasil + share + statistik pemakaian ---------- */
const HKEY = id => 'wr-hist-' + id;
function readHist(id) { try { return JSON.parse(localStorage.getItem(HKEY(id)) || '[]'); } catch { return []; } }
function saveHistItem(t, res) {
  if (!t) return;
  const it = { ts: Date.now(), type: res.type };
  if (res.type === 'text') it.text = (res.text || '').slice(0, 4000);
  else if (res.type === 'html') it.html = (res.html || '').slice(0, 6000);
  else if (res.type === 'image') { if (res.url && res.url.startsWith('data:')) it.url = res.url.slice(0, 60000); it.caption = res.caption || ''; }
  else if (res.type === 'file') { it.name = res.name; it.size = res.blob ? res.blob.size : 0; }
  else return;
  const list = readHist(t.id).filter(x => !(x.type === it.type && x.text === it.text && x.caption === it.caption));
  list.unshift(it);
  const keep = list.slice(0, 5);
  try { localStorage.setItem(HKEY(t.id), JSON.stringify(keep)); } catch { try { localStorage.setItem(HKEY(t.id), JSON.stringify(keep.map(x => { if (x.url) delete x.url; return x; }))); } catch {} }
}
function drawHist(t) {
  let box = document.getElementById('drHist');
  if (!box) { box = document.createElement('div'); box.id = 'drHist'; drOut.appendChild(box); }
  const list = readHist(t.id);
  if (!list.length) { box.innerHTML = ''; return; }
  box.innerHTML = '<div class="hist-head"><span>Riwayat hasil</span><button class="linkbtn" type="button" id="histClr">Bersihkan</button></div><div class="hist-row">' +
    list.map((x, i) => {
      const pv = x.type === 'text' ? (x.text || '').replace(/\s+/g, ' ').slice(0, 34) : x.type === 'html' ? 'HTML' : x.type === 'image' ? '▣ ' + (x.caption || 'gambar').slice(0, 24) : '▤ ' + (x.name || 'file');
      return '<button type="button" class="hist-chip" data-h="' + i + '"><b>' + esc(pv) + '</b><small>' + timeAgo(x.ts) + '</small></button>';
    }).join('') + '</div>';
  const clr = box.querySelector('#histClr');
  if (clr) clr.onclick = () => { localStorage.removeItem(HKEY(t.id)); drawHist(t); toast('Riwayat dibersihkan'); };
  box.querySelectorAll('[data-h]').forEach(b => b.onclick = () => {
    const it = list[+b.dataset.h]; if (!it) return;
    W5.replay = true;
    try {
      if (it.type === 'text') _rr5orig({ type: 'text', text: it.text });
      else if (it.type === 'html') _rr5orig({ type: 'html', html: it.html });
      else if (it.type === 'image' && it.url) _rr5orig({ type: 'image', url: it.url, caption: it.caption });
      else toast('Hasil ini nggak bisa ditampilin ulang', 'warn');
    } finally { W5.replay = false; }
    drawHist(t);
  });
}
function topKey(id) { return 'wr-top'; }
function bumpTop(id) {
  try {
    const o = JSON.parse(localStorage.getItem('wr-top') || '{}');
    o[id] = (o[id] || 0) + 1;
    localStorage.setItem('wr-top', JSON.stringify(o));
  } catch {}
}
function renderTop() {
  let wrap = document.getElementById('topWrap');
  if (!wrap) {
    const anchor = document.querySelector('.recent-wrap') || $('#grid');
    if (!anchor) return;
    wrap = document.createElement('section');
    wrap.id = 'topWrap'; wrap.className = 'recent-wrap top-wrap';
    anchor.parentNode.insertBefore(wrap, anchor);
  }
  let o = {}; try { o = JSON.parse(localStorage.getItem('wr-top') || '{}'); } catch {}
  const top = Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([id, n]) => ({ t: TOOLS.find(x => x.id === id), n })).filter(x => x.t);
  if (!top.length) { wrap.innerHTML = ''; wrap.style.display = 'none'; return; }
  wrap.style.display = '';
  wrap.innerHTML = '<div class="recent-head"><span>▲ Paling rame kamu pakai</span></div><div class="recent-row">' +
    top.map(x => '<button class="r-chip" type="button" data-top="' + x.t.id + '"><i>' + icOf(x.t) + '</i>' + esc(x.t.name) + ' <small>' + x.n + '×</small></button>').join('') + '</div>';
  wrap.querySelectorAll('[data-top]').forEach(b => b.onclick = () => openTool(b.dataset.top));
}
const _rr5orig = renderResult;
renderResult = function (res) {
  _rr5orig(res);
  if (W5.replay || !cur || !res) return;
  bumpTop(cur.id);
  if (res.type === 'text' || res.type === 'html' || res.type === 'image' || res.type === 'file') saveHistItem(cur, res);
  const acts = drOut.querySelector('.out-actions');
  if (acts && !acts.querySelector('[data-share]')) {
    const b = document.createElement('button');
    b.className = 'btn'; b.type = 'button'; b.dataset.share = '1'; b.textContent = '↗ Bagikan';
    b.onclick = async () => {
      const txt = res.type === 'text' ? res.text : res.type === 'image' ? (res.caption || 'QR') : res.type === 'html' ? drOut.innerText.trim() : (res.name || 'file');
      try {
        if (res.type === 'file' && res.blob && navigator.canShare && navigator.canShare({ files: [new File([res.blob], res.name, { type: res.blob.type })] })) {
          await navigator.share({ files: [new File([res.blob], res.name, { type: res.blob.type })], title: cur ? cur.name : 'Whor\'Rives' });
        } else if (navigator.share) await navigator.share({ title: cur ? cur.name : 'Whor\'Rives', text: String(txt || '').slice(0, 1500) });
        else { await copyText(String(txt || ''), 'Hasil disalin — tempel di chat'); }
      } catch (e) { if (e && e.name !== 'AbortError') toast('Share gagal, hasil disalin', 'warn'); }
    };
    acts.appendChild(b);
  }
  if (acts && !acts.querySelector('[data-wa]')) {
    const txtOf = () => res.type === 'text' ? res.text : res.type === 'html' ? drOut.innerText.trim() : (res.caption || res.name || 'Cek hasil dari Whor\'Rives');
    const mk = (key, label, fn) => {
      const x = document.createElement('button');
      x.className = 'btn'; x.type = 'button'; x.dataset[key] = '1'; x.textContent = label;
      x.onclick = fn; acts.appendChild(x);
    };
    if (res.type === 'text' || res.type === 'html') {
      mk('wa', 'WA', () => window.open('https://wa.me/?text=' + encodeURIComponent(String(txtOf()).slice(0, 1800)), '_blank', 'noopener'));
      mk('tg', 'TG', () => window.open('https://t.me/share/url?url=' + encodeURIComponent(location.href) + '&text=' + encodeURIComponent(String(txtOf()).slice(0, 1500)), '_blank', 'noopener'));
    }
  }
  const live = drOut.querySelector('.live-host');
  if (live === null) drawHist(cur);
  else drawHist(cur);
  renderTop();
};

/* ---------- ripple + hold feedback ---------- */
document.addEventListener('pointerdown', e => {
  if (S.motion === false) return;
  const el = e.target.closest('.btn,.card,.chip,.rel-chip,.r-chip,.cat,.pal-item,.dr-run,#drRun,.fab,.nav-btn,.story,.ic-btn');
  if (!el) return;
  const r = el.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'rip';
  const size = Math.max(r.width, r.height) * 1.7;
  s.style.cssText = 'width:' + size + 'px;height:' + size + 'px;left:' + (e.clientX - r.left - size / 2) + 'px;top:' + (e.clientY - r.top - size / 2) + 'px';
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  el.appendChild(s);
  setTimeout(() => s.remove(), 620);
}, { passive: true });
