/* ============================================================
   Whor'Rives — sistem ikon elemen: garis SVG + monogram
   (tanpa emoji, biar rapi & elegan di semua perangkat)
   ============================================================ */
const _sv = d => '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const ICO = {
  home: _sv('<path d="M3.5 10.6 12 3.5l8.5 7.1V20a1 1 0 0 1-1 1h-4.6v-6.3H9.1V21H4.5a1 1 0 0 1-1-1z"/>'),
  info: _sv('<circle cx="12" cy="12" r="9"/><path d="M12 11.2v5"/><circle cx="12" cy="7.7" r=".8" fill="currentColor" stroke="none"/>'),
  user: _sv('<circle cx="12" cy="8" r="3.5"/><path d="M4.6 20.2c.9-3.5 3.8-5.5 7.4-5.5s6.5 2 7.4 5.5"/>'),
  sliders: _sv('<path d="M4 7h8M17.5 7H20M4 17h3M12.5 17H20"/><circle cx="15" cy="7" r="2.2"/><circle cx="9.7" cy="17" r="2.2"/>'),
  sparkle: _sv('<path d="M11 3.5l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z"/><path d="M18.6 15.4l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z"/>'),
  moon: _sv('<path d="M20 14.4A8.4 8.4 0 1 1 9.6 4a6.9 6.9 0 0 0 10.4 10.4z"/>'),
  sun: _sv('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/>'),
  search: _sv('<circle cx="11" cy="11" r="6.3"/><path d="m15.6 15.6 4.6 4.6"/>'),
  camera: _sv('<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.2" r="3.3"/>'),
  pencil: _sv('<path d="m4 20 1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="m14.4 6.6 3 3"/>'),
  pin: _sv('<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/>'),
  link: _sv('<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>'),
  layers: _sv('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12.8 9 5 9-5"/><path d="m3 17 9 5 9-5"/>'),
  palette: _sv('<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-.7-.4-1.2-.4-1.8 0-.8.6-1.2 1.5-1.2H17a4 4 0 0 0 4-4c0-4.7-4-8-9-8z"/><circle cx="7.8" cy="11.2" r=".9"/><circle cx="10.4" cy="7.6" r=".9"/><circle cx="14.6" cy="7.8" r=".9"/><circle cx="16.9" cy="11.4" r=".9"/>'),
  db: _sv('<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>'),
  mail: _sv('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'),
  lock: _sv('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
  trophy: _sv('<path d="M7 4h10v4.5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5A3.5 3.5 0 0 1 16.5 11"/><path d="M12 13.5V17M9 20.5h6"/>'),
  activity: _sv('<path d="M3 12h4l2.5-6 5 12L17 12h4"/>'),
  chart: _sv('<path d="M4 4v16h16"/><path d="m7 15 4-4 3 3 5-6"/>'),
  image: _sv('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>'),
  file: _sv('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>'),
  shuffle: _sv('<path d="M4 7h3.5c4 0 5 10 9 10H20M4 17h3.5c1.3 0 2.3-1 3.2-2.5M20 7h-3.5c-1.3 0-2.3 1-3.2 2.5"/><path d="m17.6 4.6 2.4 2.4-2.4 2.4M17.6 14.6 20 17l-2.4 2.4"/>'),
  close: _sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  copy: _sv('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>'),
  download: _sv('<path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14"/>'),
  upload: _sv('<path d="M12 16V5M7.5 9 12 4.5 16.5 9M5 20h14"/>'),
  share: _sv('<path d="M14 4h5v5M19 4l-8 8"/><path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>'),
  target: _sv('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'),
  flame: _sv('<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2 2 2.5 0-3-1-5 1-8z"/>'),
  trash: _sv('<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"/>'),
  eye: _sv('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  edit: _sv('<path d="M4 20h4l10-10-4-4L4 16v4zM14 6l4 4"/>'),
  back: _sv('<path d="M15 5l-7 7 7 7"/>'),
  send: _sv('<path d="M4 12l16-8-6 16-3-6-7-2z"/>'),
  plus: _sv('<path d="M12 5v14M5 12h14"/>')
};
function hydrateIcons(root = document) {
  root.querySelectorAll('[data-ico]').forEach(el => {
    if (el.dataset.icoDone) return;
    el.innerHTML = ICO[el.dataset.ico] || '';
    el.dataset.icoDone = '1';
  });
}

/* monogram 2 huruf dari nama tool — elegan, konsisten, tanpa emoji */
const MONO_SKIP = new Set(['ke', 'dari', 'dan', 'di', 'yang', 'untuk', 'alat', 'kalkulator', 'generator', 'pembuat', 'cek', 'hitung', 'konversi', 'ubah', 'acak', 'tool', 'online', 'buat', 'bikin', 'daftar', 'info', 'simulasi', 'praktis', 'cepat', 'instan', 'teks', 'gambar', 'foto', 'file', 'angka', 'kata', 'huruf', 'nomor']);
function monoOf(name) {
  const words = String(name || '').replace(/[^A-Za-z0-9 ]+/g, ' ').split(/\s+/).filter(Boolean);
  if (!words.length) return 'WR';
  const sig = words.filter(w => !MONO_SKIP.has(w.toLowerCase()));
  const pick = (sig.length ? sig : words).slice(0, 2);
  if (pick.length >= 2) return (pick[0][0] + pick[1][0]).toUpperCase();
  const w = pick[0];
  return (w.length === 1 ? w + w : w.slice(0, 2)).toUpperCase();
}
const icOf = t => monoOf(t && t.name);
/* pengganti simbol bersih buat ikon aktivitas/lencana */
const SYM = { '⚡': '▴', '📌': '⊙', '📝': '✎', '✉️': '✉', '★': '★', '🎨': '◐', '🖼️': '▣', '🃏': '▤', '👤': '○', '⬇': '↓', '🔥': '◈', '✨': '✦', '🎉': '✦', '🚀': '▲', '👣': '◇', '⭐': '★', '🗂️': '▤', '🌋': '◆', '🏅': '♛', '👑': '♚', '💎': '◈', '🎯': '◎', '🆕': '✧' };
const sym = s => SYM[s] || s;


/* ============================================================
   Whor'Rives — single-file toolbox
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = s => String(s ?? '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const enc = encodeURIComponent;
const rnd = (n = 1e9) => Math.floor(Math.random() * n);
const nf = (n, d = 0) => new Intl.NumberFormat('id-ID', { maximumFractionDigits: d }).format(n);
const rp = n => 'Rp ' + nf(Math.round(n));
const bytes = n => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(2) + ' MB';

async function J(url, opt) {
  let r;
  try { r = await fetch(url, opt); } catch (e) { throw new Error('Koneksi ke server gagal. Cek internet, terus coba lagi.'); }
  if (!r.ok) throw new Error('Server membalas ' + r.status + '. Coba lagi sebentar.');
  return r.json();
}
async function TX(url, opt) {
  let r;
  try { r = await fetch(url, opt); } catch (e) { throw new Error('Koneksi ke server gagal. Cek internet, terus coba lagi.'); }
  if (!r.ok) throw new Error('Server membalas ' + r.status + '. Coba lagi sebentar.');
  return r.text();
}
const readURL = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('Gagal membaca file')); r.readAsDataURL(f); });
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('Gambar tidak bisa dibaca')); i.src = src; });
async function toCanvas(file, maxW) {
  const img = await loadImg(await readURL(file));
  let w = img.naturalWidth, h = img.naturalHeight;
  if (maxW && w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
  return c;
}
const canvasBlob = (c, type, q) => new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('Gagal membuat file')), type, q));
const baseName = (f, ext) => (f.name || 'gambar').replace(/\.[^.]+$/, '') + '.' + ext;

/* ---------- category meta ---------- */
const CATS = [
  { id: 'all', name: 'Semua', icon: '✦' },
  { id: 'teks', name: 'Teks', icon: 'Aa' },
  { id: 'gambar', name: 'Gambar', icon: '▧' },
  { id: 'web', name: 'Web', icon: '◎' },
  { id: 'data', name: 'Hitung', icon: '∑' },
  { id: 'seru', name: 'Seru', icon: '✿' },
  { id: 'ai', name: 'AI', icon: '✧' },
  { id: 'dl', name: 'Unduh', icon: '⬇' },
  { id: 'dev', name: 'Dev', icon: '</>' },
  { id: 'produktif', name: 'Produktif', icon: '✓' },
  { id: 'hibur', name: 'Hiburan', icon: '♪' },
];
const catName = id => (CATS.find(c => c.id === id) || { name: id }).name;

const TOOLS = [];
const tool = (id, cat, name, desc, icon, fields, run, opt) => TOOLS.push(Object.assign({ id, cat, name, desc, icon, fields, run }, opt || {}));

/* ============================================================
   TEKS
   ============================================================ */
const b64e = s => { const b = new TextEncoder().encode(s), CH = 0x8000; let bin = ''; for (let i = 0; i < b.length; i += CH) bin += String.fromCharCode.apply(null, b.subarray(i, i + CH)); return btoa(bin); };
const b64d = s => { const bin = atob(String(s).replace(/\s+/g, '')), b = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i); return new TextDecoder().decode(b); };

tool('base64', 'teks', 'Base64', 'Encode atau decode teks Base64, otomatis atau manual.', '🔤',
  [{ k: 'mode', type: 'select', label: 'Mode', opts: [['auto', 'Deteksi otomatis'], ['enc', 'Encode'], ['dec', 'Decode']], def: 'auto' }, { k: 'v', type: 'textarea', ph: 'Tulis teks, atau tempel Base64…' }],
  ({ mode, v }) => {
    if (!v) throw new Error('Isi teksnya dulu');
    let out, note;
    const looks = /^[A-Za-z0-9+/=\s]+$/.test(v) && v.replace(/\s/g, '').length % 4 === 0;
    let dec = null;
    if (looks) { try { const r = b64d(v); if (r && !/[\u0000-\u0008\u000e-\u001f]/.test(r)) dec = r; } catch (e) {} }
    if (mode === 'dec' || (mode === 'auto' && dec !== null)) { out = dec !== null ? dec : b64d(v); note = 'Decode Base64'; }
    else { out = b64e(v); note = 'Encode Base64 (UTF-8)'; }
    return { type: 'text', text: out, note };
  }, { local: true });

tool('urlcode', 'teks', 'URL Encode / Decode', 'Bikin teks aman buat URL, atau balikin lagi.', '🔗',
  [{ k: 'mode', type: 'select', label: 'Mode', opts: [['enc', 'Encode'], ['dec', 'Decode']], def: 'enc' }, { k: 'v', type: 'textarea', ph: 'Teks atau URL…' }],
  ({ mode, v }) => {
    if (!v) throw new Error('Isi teksnya dulu');
    let out;
    try { out = mode === 'dec' ? decodeURIComponent(v.replace(/\+/g, ' ')) : enc(v); }
    catch (e) { throw new Error('Teks URL-nya nggak valid'); }
    return { type: 'text', text: out, note: mode === 'dec' ? 'Decode' : 'Encode' };
  }, { local: true });

tool('case', 'teks', 'Ubah Huruf', 'UPPER, lower, Title Case, sentence, sampai terbalik.', '🔠',
  [{ k: 'mode', type: 'select', label: 'Gaya', opts: [['upper', 'HURUF BESAR'], ['lower', 'huruf kecil'], ['title', 'Title Case'], ['sentence', 'Sentence case'], ['alt', 'aLtErNaTiNg'], ['rev', 'Terbalik']], def: 'upper' }, { k: 'v', type: 'textarea', ph: 'Tulis teks…' }],
  ({ mode, v }) => {
    if (!v) throw new Error('Isi teksnya dulu');
    let out;
    if (mode === 'upper') out = v.toUpperCase();
    else if (mode === 'lower') out = v.toLowerCase();
    else if (mode === 'title') out = v.toLowerCase().replace(/\b\p{L}/gu, c => c.toUpperCase());
    else if (mode === 'sentence') out = v.toLowerCase().replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu, c => c.toUpperCase());
    else if (mode === 'alt') out = [...v].map((c, i) => i % 2 ? c.toLowerCase() : c.toUpperCase()).join('');
    else out = [...v].reverse().join('');
    return { type: 'text', text: out };
  }, { local: true });

tool('count', 'teks', 'Hitung Kata', 'Jumlah kata, karakter, kalimat, baris, dan estimasi baca.', '🔢',
  [{ k: 'v', type: 'textarea', ph: 'Tempel teks…' }],
  ({ v }) => {
    const t = v.trim(); if (!t) throw new Error('Isi teksnya dulu');
    const words = (t.match(/\S+/g) || []).length;
    const sentences = (t.match(/[^.!?]+[.!?]+/g) || []).length || 1;
    const lines = t.split(/\n/).length;
    const read = Math.max(1, Math.round(words / 200));
    return { type: 'text', text: ['Karakter (dengan spasi) : ' + t.length, 'Karakter (tanpa spasi) : ' + t.replace(/\s/g, '').length, 'Kata                   : ' + words, 'Kalimat                : ' + sentences, 'Baris                  : ' + lines, 'Estimasi baca          : ~' + read + ' menit'].join('\n') };
  }, { local: true });

tool('json', 'teks', 'JSON Formatter', 'Rapikan, minify, atau validasi JSON sekalian ketemu error-nya.', '🧩',
  [{ k: 'mode', type: 'select', label: 'Mode', opts: [['pretty', 'Rapikan'], ['min', 'Minify'], ['valid', 'Validasi']], def: 'pretty' }, { k: 'v', type: 'textarea', ph: '{"nama":"Whor","ok":true}' }],
  ({ mode, v }) => {
    if (!v) throw new Error('Tempel JSON dulu');
    let o;
    try { o = JSON.parse(v); } catch (e) { throw new Error('JSON tidak valid — ' + e.message); }
    if (mode === 'valid') return { type: 'text', text: 'JSON valid ✓\nTipe: ' + (Array.isArray(o) ? 'array (' + o.length + ' item)' : typeof o) + '\nUkuran minify: ' + bytes(new TextEncoder().encode(JSON.stringify(o)).length) };
    return { type: 'text', text: JSON.stringify(o, null, mode === 'pretty' ? 2 : 0) };
  }, { local: true });

tool('hash', 'teks', 'Hash SHA', 'Hitung hash SHA-256 / SHA-1 / SHA-512 dari teks.', '#️⃣',
  [{ k: 'algo', type: 'select', label: 'Algoritma', opts: [['SHA-256', 'SHA-256'], ['SHA-1', 'SHA-1'], ['SHA-512', 'SHA-512']], def: 'SHA-256' }, { k: 'v', type: 'textarea', ph: 'Teks yang mau di-hash…' }],
  async ({ algo, v }) => {
    if (!v) throw new Error('Isi teksnya dulu');
    const b = await crypto.subtle.digest(algo, new TextEncoder().encode(v));
    return { type: 'text', text: [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), note: algo + ' · hex' };
  }, { local: true });

tool('password', 'teks', 'Generator Password', 'Bikin password kuat atau PIN acak.', '🔑',
  [{ k: 'len', type: 'number', label: 'Panjang', def: '20', req: false }, { k: 'mode', type: 'select', label: 'Jenis', opts: [['all', 'Simbol lengkap'], ['easy', 'Mudah dibaca'], ['pin', 'Angka (PIN)']], def: 'all' }],
  ({ len, mode }) => {
    const n = Math.max(4, Math.min(64, parseInt(len, 10) || 20));
    const sets = { all: 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%^&*_-+=?', easy: 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789', pin: '0123456789' };
    const chars = sets[mode] || sets.all;
    const gen = () => { const a = new Uint32Array(n); crypto.getRandomValues(a); return [...a].map(x => chars[x % chars.length]).join(''); };
    return { type: 'text', text: [gen(), gen(), gen()].join('\n'), note: '3 opsi · ' + n + ' karakter · dibuat di browser' };
  }, { local: true });

tool('uuid', 'teks', 'UUID Generator', 'Bikin UUID v4 buat ID unik.', '🆔', [],
  () => {
    const g = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = rnd(16), v = c === 'x' ? r : (r & 3 | 8); return v.toString(16); }));
    return { type: 'text', text: [g(), g(), g(), g(), g()].join('\n'), note: 'UUID v4 · 5 buah' };
  }, { local: true });

tool('slug', 'teks', 'Slug Generator', 'Ubah judul jadi slug URL yang rapi.', '➖',
  [{ k: 'v', type: 'textarea', ph: 'Judul: Cara Bikin Website Cepat & Mudah!' }],
  ({ v }) => {
    if (!v) throw new Error('Isi teksnya dulu');
    const s = v.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return { type: 'text', text: s || '(kosong)' };
  }, { local: true });

tool('diff', 'teks', 'Diff Dua Teks', 'Bandingin dua teks baris-per-baris.', '🪄',
  [{ k: 'a', type: 'textarea', label: 'Teks lama', ph: 'Baris lama…' }, { k: 'b', type: 'textarea', label: 'Teks baru', ph: 'Baris baru…' }],
  ({ a, b }) => {
    if (!a && !b) throw new Error('Isi minimal satu teks');
    const A = a.split('\n'), B = b.split('\n');
    if (A.length > 500 || B.length > 500) throw new Error('Maksimal 500 baris');
    const m = A.length, n = B.length, dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const out = []; let i = 0, j = 0, add = 0, del = 0;
    while (i < m && j < n) {
      if (A[i] === B[j]) { out.push('  ' + A[i]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push('- ' + A[i]); i++; del++; }
      else { out.push('+ ' + B[j]); j++; add++; }
    }
    while (i < m) { out.push('- ' + A[i++]); del++; }
    while (j < n) { out.push('+ ' + B[j++]); add++; }
    return { type: 'text', text: out.join('\n'), note: '+' + add + ' ditambah · -' + del + ' dihapus' };
  }, { local: true });

tool('regex', 'teks', 'Regex Tester', 'Tes regex dan lihat semua match + posisinya.', '.*',
  [{ k: 'p', type: 'text', label: 'Pattern', ph: '\\b\\w+@\\w+\\.\\w+', def: '' }, { k: 'f', type: 'select', label: 'Flag', opts: [['g', 'g (semua)'], ['gi', 'gi (case-insensitive)'], ['gm', 'gm (multiline)'], ['gim', 'gim']], def: 'gi' }, { k: 'v', type: 'textarea', label: 'Teks', ph: 'halo@contoh.com dan tes@web.id' }],
  ({ p, f, v }) => {
    if (!p) throw new Error('Isi pattern regex-nya');
    if (!v) throw new Error('Isi teks yang mau dites');
    let re;
    try { re = new RegExp(p, f); } catch (e) { throw new Error('Regex tidak valid — ' + e.message); }
    const rows = []; let m, guard = 0;
    while ((m = re.exec(v)) && guard++ < 500) {
      rows.push('[' + m.index + '] ' + m[0] + (m.length > 1 ? '  → grup: ' + m.slice(1).map((x, i) => '#' + (i + 1) + '=' + (x === undefined ? '∅' : JSON.stringify(x))).join(', ') : ''));
      if (m[0] === '') re.lastIndex++;
    }
    return { type: 'text', text: rows.length ? rows.join('\n') : '(tidak ada match)', note: rows.length + ' match' };
  }, { local: true });

let ttsVoices = [];
if ('speechSynthesis' in window) { const loadV = () => { ttsVoices = speechSynthesis.getVoices(); }; loadV(); speechSynthesis.onvoiceschanged = loadV; }
tool('tts', 'teks', 'Text to Speech', 'Bacain teks pakai suara browser.', '🔊',
  [{ k: 'v', type: 'textarea', ph: 'Tulis kalimat yang mau dibacakan…', def: '' },
   { k: 'voice', label: 'Suara', type: 'select', opts: 'voices', def: '' },
   { k: 'rate', label: 'Kecepatan', type: 'select', opts: [['0.7', 'Lambat (0.7×)'], ['1', 'Normal (1×)'], ['1.3', 'Cepat (1.3×)']], def: '1' }],
  ({ v, voice, rate }) => {
    if (!v) throw new Error('Tulis teksnya dulu');
    if (!('speechSynthesis' in window)) throw new Error('Browser ini tidak mendukung text-to-speech');
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(v);
    const pick = voice !== undefined && voice !== '' ? ttsVoices[+voice] : ttsVoices.find(x => /^id/i.test(x.lang));
    u.lang = pick && pick.lang ? pick.lang : 'id-ID';
    if (pick) u.voice = pick;
    u.rate = parseFloat(rate) || 1; u.pitch = 1;
    speechSynthesis.speak(u);
    return { type: 'text', text: v, note: 'Dibacakan pakai ' + (pick ? pick.name : 'suara default') + ' — klik lagi buat ulang' };
  }, { local: true });

tool('wiki', 'teks', 'Wikipedia', 'Cari artikel dan ringkasan dari Wikipedia Indonesia.', '📚',
  [{ k: 'v', type: 'text', ph: 'Soekarno, fotosintesis, Jakarta…' }],
  async ({ v }) => {
    if (!v) throw new Error('Tulis yang mau dicari');
    try {
      const s = await J('https://id.wikipedia.org/api/rest_v1/page/summary/' + enc(v.trim().replace(/ /g, '_')));
      if (s.extract) return { type: 'html', html: '<div class="rich"><h3>' + esc(s.title) + '</h3><p>' + esc(s.extract) + '</p>' + (s.content_urls ? '<a href="' + esc(s.content_urls.desktop.page) + '" target="_blank" rel="noopener">Baca lengkap di Wikipedia →</a>' : '') + '</div>' };
    } catch (e) {}
    const r = await J('https://id.wikipedia.org/w/rest.php/v1/search/page?q=' + enc(v) + '&limit=6');
    if (!r.pages || !r.pages.length) throw new Error('Artikel tidak ditemukan');
    return { type: 'html', html: '<div class="rich">' + r.pages.map(p => '<div class="ri"><a href="https://id.wikipedia.org/wiki/' + enc(p.key) + '" target="_blank" rel="noopener"><b>' + esc(p.title) + '</b></a><p>' + esc(strip(p.excerpt || p.description || '')) + '</p></div>').join('') + '</div>' };
  });

/* ============================================================
   TEKS (tambahan)
   ============================================================ */
const ta = (ph, label) => ({ k: 'v', type: 'textarea', label, ph });
const LOC = { local: true };
tool('terjemah', 'teks', 'Terjemahan', 'Terjemahin kalimat ke belasan bahasa.', '🌏', [
  { k: 'a', type: 'select', label: 'Dari', opts: [['en', 'Inggris'], ['id', 'Indonesia'], ['ja', 'Jepang'], ['ko', 'Korea'], ['ar', 'Arab'], ['zh-CN', 'Mandarin'], ['ms', 'Melayu'], ['de', 'Jerman'], ['fr', 'Prancis'], ['es', 'Spanyol']], def: 'en' },
  { k: 'b', type: 'select', label: 'Ke', opts: [['id', 'Indonesia'], ['en', 'Inggris'], ['ja', 'Jepang'], ['ko', 'Korea'], ['ar', 'Arab'], ['zh-CN', 'Mandarin'], ['ms', 'Melayu'], ['jv', 'Jawa'], ['su', 'Sunda'], ['de', 'Jerman'], ['fr', 'Prancis'], ['es', 'Spanyol']], def: 'id' }, ta('Maksimal 500 karakter…')],
  async ({ a, b, v }) => {
    if (a === b) throw new Error('Pilih dua bahasa yang beda');
    if (v.length > 500) throw new Error('Maksimal 500 karakter sekali jalan');
    const d = await J('https://api.mymemory.translated.net/get?q=' + enc(v) + '&langpair=' + enc(a + '|' + b));
    if (+d.responseStatus !== 200) throw new Error('Kuota terjemahan hari ini habis, coba lagi besok');
    return { type: 'text', text: strip(d.responseData.translatedText), note: 'MyMemory' };
  });
tool('kamus', 'teks', 'Kamus Inggris', 'Arti, contoh, dan pengucapan kata Inggris.', '📕', [{ k: 'v', type: 'text', label: 'Kata', ph: 'resilient' }], async ({ v }) => {
  const r = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + enc(v)); if (r.status === 404) throw new Error('Kata itu nggak ada di kamus'); if (!r.ok) throw new Error('Server kamus membalas ' + r.status);
  const d = (await r.json())[0], au = (d.phonetics.find(p => p.audio) || {}).audio;
  return T.h('<h3>' + esc(d.word) + '</h3><p>' + esc(d.phonetic || '') + '</p>' + (safeUrl(au) ? '<audio controls src="' + esc(au) + '"></audio>' : '') + d.meanings.map(m => '<div class="ri"><b>' + esc(m.partOfSpeech) + '</b>' + m.definitions.slice(0, 3).map(x => '<p>• ' + esc(x.definition) + (x.example ? '<br><i>“' + esc(x.example) + '”</i>' : '') + '</p>').join('') + '</div>').join(''));
});
const FONTS = [['Tebal', 0x1D400, 0x1D41A, 0x1D7CE], ['Sans tebal', 0x1D5D4, 0x1D5EE, 0x1D7EC], ['Miring tebal', 0x1D468, 0x1D482], ['Script', 0x1D4D0, 0x1D4EA], ['Gothic', 0x1D56C, 0x1D586], ['Monospace', 0x1D670, 0x1D68A, 0x1D7F6], ['Garis ganda', 0x1D538, 0x1D552, 0x1D7D8], ['Lingkaran', 0x24B6, 0x24D0]];
const DBL = { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' };
tool('font', 'teks', 'Font Keren', 'Gaya huruf unik buat bio IG, TikTok, dan nick game.', '✨', [{ k: 'v', type: 'text', label: 'Teks', ph: 'Whor Rives' }], ({ v }) => ({
  type: 'list', items: FONTS.map(([n, U, l, d]) => [n, [...v].map(c => { if (n === 'Garis ganda' && DBL[c]) return DBL[c]; const x = c.charCodeAt(0); return x >= 65 && x <= 90 ? String.fromCodePoint(U + x - 65) : x >= 97 && x <= 122 ? String.fromCodePoint(l + x - 97) : d && x >= 48 && x <= 57 ? String.fromCodePoint(d + x - 48) : c; }).join('')]).concat([['Coret', [...v].map(c => c + '\u0336').join('')], ['Garis bawah', [...v].map(c => c + '\u0332').join('')]])
}), LOC);
const MORSE = { a: '.-', b: '-...', c: '-.-.', d: '-..', e: '.', f: '..-.', g: '--.', h: '....', i: '..', j: '.---', k: '-.-', l: '.-..', m: '--', n: '-.', o: '---', p: '.--.', q: '--.-', r: '.-.', s: '...', t: '-', u: '..-', v: '...-', w: '.--', x: '-..-', y: '-.--', z: '--..', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.', '.': '.-.-.-', ',': '--..--', '?': '..--..' };
tool('morse', 'teks', 'Kode Morse', 'Teks ke Morse atau sebaliknya, otomatis.', '📡', [ta('SOS atau ... --- ...')], ({ v }) => {
  if (/^[.\-\s\/]+$/.test(v)) { const R = Object.fromEntries(Object.entries(MORSE).map(x => [x[1], x[0]])); return T.t(v.trim().split(/\s*\/\s*/).map(w => w.split(/\s+/).map(c => R[c] || '?').join('')).join(' ').toUpperCase()); }
  return T.t(v.toLowerCase().split(/\s+/).map(w => [...w].map(c => MORSE[c] || '').filter(Boolean).join(' ')).join(' / '));
}, LOC);
tool('biner', 'teks', 'Teks ke Biner', 'Teks jadi 0 dan 1, atau balikin lagi.', '💾', [ta('halo atau 01101000 01100001')], ({ v }) => {
  if (/^[01\s]+$/.test(v) && v.replace(/\s/g, '').length % 8 === 0) return T.t(new TextDecoder().decode(new Uint8Array(v.replace(/\s/g, '').match(/.{8}/g).map(x => parseInt(x, 2)))));
  return T.t([...new TextEncoder().encode(v)].map(x => x.toString(2).padStart(8, '0')).join(' '));
}, LOC);
tool('baris', 'teks', 'Rapikan Baris', 'Urutkan, hapus duplikat, acak, atau beri nomor.', '📑', [{ k: 'm', type: 'select', label: 'Aksi', opts: [['uniq', 'Hapus duplikat'], ['az', 'Urutkan A–Z'], ['za', 'Urutkan Z–A'], ['rand', 'Acak urutan'], ['num', 'Beri nomor'], ['empty', 'Hapus baris kosong']], def: 'uniq' }, ta('Satu item per baris…')], ({ m, v }) => {
  let a = v.split(/\r?\n/); const n = a.length;
  if (m === 'uniq') a = [...new Set(a)]; else if (m === 'az') a.sort((x, y) => x.localeCompare(y, 'id', { numeric: true })); else if (m === 'za') a.sort((x, y) => y.localeCompare(x, 'id', { numeric: true })); else if (m === 'rand') shuffle(a); else if (m === 'num') a = a.map((x, i) => (i + 1) + '. ' + x); else a = a.filter(x => x.trim());
  return { type: 'text', text: a.join('\n'), note: n + ' → ' + a.length + ' baris' };
}, LOC);
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
tool('ganti', 'teks', 'Cari & Ganti', 'Ganti semua kata dalam teks sekaligus.', '🔁', [{ k: 'a', type: 'text', label: 'Cari', ph: 'kata lama' }, { k: 'b', type: 'text', label: 'Ganti dengan', ph: 'boleh kosong', req: false }, ta('Teks…')], ({ a, b, v }) => { const p = v.split(a); return { type: 'text', text: p.join(b), note: (p.length - 1) + ' diganti' }; }, LOC);
tool('frekuensi', 'teks', 'Frekuensi Kata', 'Kata yang paling sering muncul di tulisan.', '📊', [ta('Tempel artikel…')], ({ v }) => { const m = {}; (v.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).forEach(w => m[w] = (m[w] || 0) + 1); return T.t(Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 30).map(x => String(x[1]).padStart(4) + '×  ' + x[0]).join('\n') || 'Nggak ada kata'); }, LOC);
tool('lorem', 'teks', 'Lorem Ipsum', 'Teks contoh buat ngisi desain.', '📝', [{ k: 'n', type: 'number', label: 'Jumlah paragraf', def: '2' }], ({ n }) => { const W = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat'.split(' '); return T.t(Array.from({ length: Math.min(20, Math.max(1, +n || 1)) }, () => Array.from({ length: 5 }, () => { const s = Array.from({ length: 7 + rnd(7) }, () => W[rnd(W.length)]).join(' '); return s[0].toUpperCase() + s.slice(1) + '.'; }).join(' ')).join('\n\n')); }, LOC);
tool('sandi', 'teks', 'Sandi Caesar', 'Geser huruf buat pesan rahasia ringan.', '🕵️', [{ k: 'n', type: 'number', label: 'Geseran (minus buat balikin)', def: '3' }, ta('Pesan…')], ({ n, v }) => { const s = ((parseInt(n, 10) || 0) % 26 + 26) % 26; return T.t(v.replace(/[a-z]/gi, c => { const b = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + s) % 26 + b); })); }, LOC);
tool('wa', 'teks', 'Link WhatsApp', 'Chat nomor WA tanpa simpan kontak.', '💬', [{ k: 'p', type: 'tel', label: 'Nomor', ph: '0812…' }, { k: 'v', type: 'textarea', label: 'Pesan (opsional)', ph: 'Halo kak…', req: false }], ({ p, v }) => { let n = p.replace(/\D/g, ''); if (n[0] === '0') n = '62' + n.slice(1); if (n.length < 9 || n.length > 15) throw new Error('Nomornya kurang tepat'); const u = 'https://wa.me/' + n + (v ? '?text=' + enc(v) : ''); return { type: 'list', items: [['Link', u]], open: u }; }, LOC);


/* ============================================================
   GAMBAR
   ============================================================ */
tool('qr', 'gambar', 'QR Code', 'Bikin QR code dari teks, link, atau apa aja.', '🔳',
  [{ k: 'v', type: 'textarea', ph: 'https://contoh.com atau teks apa aja…', rows: 3 }],
  ({ v }) => {
    if (!v) throw new Error('Isi teks buat QR-nya');
    const url = 'https://api.qrserver.com/v1/create-qr-code/?size=1000x1000&margin=18&level=M&data=' + enc(v);
    return { type: 'image', url, caption: 'QR via api.qrserver.com' };
  });

tool('jpg', 'gambar', 'PNG ke JPG', 'Konversi gambar PNG/WebP ke JPG, langsung di browser.', '🖼️',
  [{ k: 'f', type: 'image', label: 'Gambar' }],
  async ({ f }) => {
    const c = await toCanvas(f, 4000);
    const blob = await canvasBlob(c, 'image/jpeg', 0.92);
    return { type: 'file', blob, name: baseName(f, 'jpg'), note: 'JPG · ' + c.width + '×' + c.height + ' · ' + bytes(blob.size) };
  }, { local: true });

tool('resize', 'gambar', 'Resize Gambar', 'Ubah lebar gambar, rasio tetap aman.', '📐',
  [{ k: 'f', type: 'image', label: 'Gambar' }, { k: 'w', type: 'number', label: 'Lebar baru (px)', def: '800' }, { k: 'fmt', type: 'select', label: 'Format', opts: [['jpg', 'JPG'], ['png', 'PNG']], def: 'jpg' }],
  async ({ f, w, fmt }) => {
    const W = Math.max(16, Math.min(6000, parseInt(w, 10) || 800));
    const c = await toCanvas(f, W);
    const blob = await canvasBlob(c, fmt === 'png' ? 'image/png' : 'image/jpeg', 0.92);
    return { type: 'file', blob, name: baseName(f, fmt), note: c.width + '×' + c.height + ' · ' + bytes(blob.size) };
  }, { local: true });

tool('compress', 'gambar', 'Kompres Gambar', 'Kecilin ukuran gambar tanpa upload ke server.', '🗜️',
  [{ k: 'f', type: 'image', label: 'Gambar' }, { k: 'q', type: 'select', label: 'Kualitas', opts: [['0.85', 'Tinggi (85%)'], ['0.72', 'Sedang (72%)'], ['0.55', 'Kecil (55%)']], def: '0.72' }],
  async ({ f, q }) => {
    const c = await toCanvas(f, 2400);
    const blob = await canvasBlob(c, 'image/jpeg', parseFloat(q));
    return { type: 'file', blob, name: baseName(f, 'jpg'), note: 'Asli ' + bytes(f.size) + ' → ' + bytes(blob.size) + ' (' + Math.max(0, 100 - Math.round(blob.size / f.size * 100)) + '% lebih kecil)' };
  }, { local: true });

tool('img2pdf', 'gambar', 'Gambar ke PDF', 'Bikin PDF satu halaman dari gambar.', '📄',
  [{ k: 'f', type: 'image', label: 'Gambar' }],
  async ({ f }) => {
    const c = await toCanvas(f, 2400);
    const jpg = await canvasBlob(c, 'image/jpeg', 0.92);
    const buf = new Uint8Array(await jpg.arrayBuffer());
    const pw = 595, ph = 842, pad = 28;
    const sc = Math.min((pw - pad * 2) / c.width, (ph - pad * 2) / c.height);
    const dw = c.width * sc, dh = c.height * sc, x = (pw - dw) / 2, y = (ph - dh) / 2;
    const content = 'q ' + dw.toFixed(2) + ' 0 0 ' + dh.toFixed(2) + ' ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' cm /Im0 Do Q';
    const te = new TextEncoder(), parts = []; let len = 0;
    const push = d => { const b = typeof d === 'string' ? te.encode(d) : d; parts.push(b); len += b.length; };
    push('%PDF-1.4\n');
    const objs = {
      1: '<< /Type /Catalog /Pages 2 0 R >>',
      2: '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      3: '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>',
      4: '<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream',
    };
    const off = [];
    for (let i = 1; i <= 5; i++) {
      off[i] = len; push(i + ' 0 obj\n');
      if (i === 5) { push('<< /Type /XObject /Subtype /Image /Width ' + c.width + ' /Height ' + c.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + buf.length + ' >>\nstream\n'); push(buf); push('\nendstream\nendobj\n'); }
      else push(objs[i] + '\nendobj\n');
    }
    const xp = len; push('xref\n0 6\n0000000000 65535 f \n');
    for (let i = 1; i <= 5; i++) push(String(off[i]).padStart(10, '0') + ' 00000 n \n');
    push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xp + '\n%%EOF\n');
    return { type: 'file', blob: new Blob(parts, { type: 'application/pdf' }), name: baseName(f, 'pdf'), note: 'PDF 1 halaman A4 · dibuat di browser' };
  }, { local: true });

tool('ascii', 'gambar', 'Image to ASCII', 'Ubah gambar jadi seni teks ASCII.', '🔡',
  [{ k: 'f', type: 'image', label: 'Gambar' }],
  async ({ f }) => {
    const img = await loadImg(await readURL(f));
    const w = Math.max(20, Math.min(110, img.naturalWidth > 110 ? 110 : img.naturalWidth));
    const h = Math.max(8, Math.round(img.naturalHeight * (w / img.naturalWidth) / 2.1));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data, chars = '@%#*+=-:. ';
    let out = '';
    for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, l = (d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114) / 255; out += chars[Math.min(chars.length - 1, Math.floor((1 - l) * (chars.length - 1) + .5))]; } out += '\n'; }
    return { type: 'text', text: out, note: w + '×' + h + ' karakter' };
  }, { local: true });

tool('img2b64', 'gambar', 'Gambar ke Base64', 'Dapat data URL Base64 dari gambar (buat CSS/embed).', '🧬',
  [{ k: 'f', type: 'image', label: 'Gambar' }],
  async ({ f }) => {
    const u = await readURL(f);
    return { type: 'text', text: u, note: f.name + ' · ' + bytes(u.length) };
  }, { local: true });

tool('ssweb', 'gambar', 'Screenshot Web', 'Ambil screenshot halaman web dari URL-nya.', '📸',
  [{ k: 'v', type: 'text', label: 'URL halaman', ph: 'https://example.com' }],
  ({ v }) => {
    if (!/^https?:\/\//i.test(v)) throw new Error('URL harus diawali http:// atau https://');
    return { type: 'image', url: 'https://image.thum.io/get/width/1200/crop/900/' + v, caption: 'Screenshot via thum.io' };
  });

/* ============================================================
   GAMBAR (tambahan, semua diproses di browser)
   ============================================================ */
const IMG = { k: 'f', type: 'image', label: 'Gambar' };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
async function src(f, max = 3000) { const i = await loadImg(await readURL(f)); let w = i.naturalWidth || 1024, h = i.naturalHeight || 1024; const s = Math.min(1, max / Math.max(w, h)); return { i, w: Math.round(w * s), h: Math.round(h * s) }; }
async function out(c, f, tag, mime = 'image/png') { const b = await canvasBlob(c, mime, .93); const ext = ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' })[b.type] || 'png'; return { type: 'file', blob: b, name: baseName(f, ext), note: c.width + '×' + c.height + ' · ' + bytes(b.size) }; }
const imgTool = (id, name, desc, icon, fields, draw, mime) => tool(id, 'gambar', name, desc, icon, [IMG].concat(fields), async v => { const s = await src(v.f); const ext = mime === 'image/jpeg' ? 'jpg' : mime === 'image/webp' ? 'webp' : 'png'; return out(await draw(s, v), v.f, ext, mime || 'image/png'); }, LOC);
const sel = (k, label, opts) => ({ k, type: 'select', label, opts, def: opts[0][0] });
const plain = s => { const c = mk(s.w, s.h), g = c.getContext('2d'); g.drawImage(s.i, 0, 0, s.w, s.h); return [c, g]; };
imgTool('webp', 'Gambar ke WebP', 'Format modern, ukuran jauh lebih kecil.', '🪶', [], s => plain(s)[0], 'image/webp');
imgTool('topng', 'Gambar ke PNG', 'JPG, WebP, atau SVG jadi PNG.', '🎞️', [], s => plain(s)[0]);
imgTool('putar', 'Putar & Balik', 'Rotasi 90°, 180°, atau cermin.', '🔄', [sel('m', 'Arah', [['90', 'Putar kanan 90°'], ['270', 'Putar kiri 90°'], ['180', 'Putar 180°'], ['h', 'Cermin horizontal'], ['v', 'Cermin vertikal']])], (s, { m }) => { const r = +m || 0, sw = r === 90 || r === 270, c = mk(sw ? s.h : s.w, sw ? s.w : s.h), g = c.getContext('2d'); g.translate(c.width / 2, c.height / 2); g.rotate(r * Math.PI / 180); g.scale(m === 'h' ? -1 : 1, m === 'v' ? -1 : 1); g.drawImage(s.i, -s.w / 2, -s.h / 2, s.w, s.h); return c; });
imgTool('crop', 'Potong Rasio', 'Pas buat feed, story, atau thumbnail.', '✂️', [sel('r', 'Rasio', [['1', '1:1 — feed / profil'], ['0.8', '4:5 — feed potret'], ['0.5625', '9:16 — story / reels'], ['1.7778', '16:9 — YouTube'], ['1.3333', '4:3']])], (s, { r }) => { let w = s.w, h = w / r; if (h > s.h) { h = s.h; w = h * r; } const c = mk(w, h); c.getContext('2d').drawImage(s.i, (w - s.w) / 2, (h - s.h) / 2, s.w, s.h); return c; });
imgTool('fit', 'Foto Tanpa Crop', 'Jadi kotak 1:1 dengan latar blur otomatis.', '🔲', [sel('r', 'Rasio', [['1', '1:1'], ['0.8', '4:5'], ['0.5625', '9:16']])], (s, { r }) => { const W = 1080, H = Math.round(W / r), c = mk(W, H), sm = mk(24, 24 / r), a = sm.getContext('2d'), g = c.getContext('2d'); let k = Math.max(sm.width / s.w, sm.height / s.h); a.drawImage(s.i, (sm.width - s.w * k) / 2, (sm.height - s.h * k) / 2, s.w * k, s.h * k); g.imageSmoothingQuality = 'high'; g.drawImage(sm, 0, 0, W, H); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, 0, W, H); k = Math.min(W / s.w, H / s.h); g.drawImage(s.i, (W - s.w * k) / 2, (H - s.h * k) / 2, s.w * k, s.h * k); return c; }, 'image/jpeg');
const px = (s, fn) => { const [c, g] = plain(s), d = g.getImageData(0, 0, c.width, c.height), a = d.data; for (let i = 0; i < a.length; i += 4) fn(a, i); g.putImageData(d, 0, 0); return c; };
imgTool('filter', 'Filter Foto', 'Hitam putih, sepia, vintage, cerah, kontras, invert.', '🎚️', [sel('m', 'Filter', [['bw', 'Hitam putih'], ['sepia', 'Sepia'], ['vin', 'Vintage'], ['bright', 'Cerah'], ['contrast', 'Kontras'], ['inv', 'Invert']])], (s, { m }) => px(s, (a, i) => { const r = a[i], g = a[i + 1], b = a[i + 2], l = .299 * r + .587 * g + .114 * b; let o; if (m === 'bw') o = [l, l, l]; else if (m === 'sepia') o = [l * 1.07 + 18, l * .95 + 8, l * .76]; else if (m === 'vin') o = [r * .9 + 28, g * .85 + 20, b * .72 + 34]; else if (m === 'bright') o = [r * 1.12 + 12, g * 1.12 + 12, b * 1.12 + 12]; else if (m === 'contrast') o = [r, g, b].map(x => (x - 128) * 1.35 + 128); else o = [255 - r, 255 - g, 255 - b]; a[i] = o[0]; a[i + 1] = o[1]; a[i + 2] = o[2]; }));
imgTool('pixel', 'Pixelate', 'Efek kotak-kotak ala game retro.', '👾', [{ k: 'n', type: 'number', label: 'Ukuran kotak (px)', def: '12' }], (s, { n }) => { const k = Math.max(2, +n || 12), a = mk(s.w / k, s.h / k), c = mk(s.w, s.h), g = c.getContext('2d'); a.getContext('2d').drawImage(s.i, 0, 0, a.width, a.height); g.imageSmoothingEnabled = false; g.drawImage(a, 0, 0, s.w, s.h); return c; });
imgTool('watermark', 'Watermark Teks', 'Tempel nama lu biar foto nggak dicolong.', '©️', [{ k: 't', type: 'text', label: 'Teks', ph: '@username' }, sel('p', 'Posisi', [['br', 'Pojok kanan bawah'], ['c', 'Tengah'], ['tile', 'Penuh berulang']])], (s, { t, p }) => { const [c, g] = plain(s), z = Math.max(14, s.w / 24); g.font = '700 ' + z + 'px sans-serif'; g.fillStyle = 'rgba(255,255,255,.72)'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = z / 5; if (p === 'tile') { g.globalAlpha = .45; g.translate(s.w / 2, s.h / 2); g.rotate(-.5); const w = g.measureText(t).width + z * 3, R = Math.hypot(s.w, s.h) / 2; for (let y = -R; y < R; y += z * 4) for (let x = -R; x < R; x += w) g.fillText(t, x, y); } else { g.textAlign = p === 'c' ? 'center' : 'right'; g.fillText(t, p === 'c' ? s.w / 2 : s.w - z * .7, p === 'c' ? s.h / 2 : s.h - z * .7); } return c; });
imgTool('memegen', 'Bikin Meme', 'Teks atas dan bawah di gambar lu sendiri.', '🤣', [{ k: 'a', type: 'text', label: 'Teks atas', ph: 'WAKTU NGODING', req: false }, { k: 'b', type: 'text', label: 'Teks bawah', ph: 'TERNYATA KURANG TITIK KOMA', req: false }], (s, { a, b }) => { const [c, g] = plain(s); g.textAlign = 'center'; g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineJoin = 'round'; const put = (t, top) => { if (!t) return; t = t.toUpperCase(); const z = s.w / 11; g.font = '900 ' + z + 'px Impact,"Arial Black",sans-serif'; g.lineWidth = z / 7; const L = []; let l = ''; t.split(/\s+/).forEach(w => { if (l && g.measureText(l + ' ' + w).width > s.w * .92) { L.push(l); l = w; } else l = l ? l + ' ' + w : w; }); L.push(l); L.forEach((x, i) => { const y = top ? z * 1.1 * (i + 1) : s.h - z * .4 - z * 1.1 * (L.length - 1 - i); g.strokeText(x, s.w / 2, y, s.w * .96); g.fillText(x, s.w / 2, y, s.w * .96); }); }; put(a, true); put(b, false); return c; }, 'image/jpeg');
imgTool('bulat', 'Foto Bulat', 'Potong jadi lingkaran, latar transparan.', '⭕', [], s => { const d = Math.min(s.w, s.h), c = mk(d, d), g = c.getContext('2d'); g.beginPath(); g.arc(d / 2, d / 2, d / 2, 0, 7); g.clip(); g.drawImage(s.i, (d - s.w) / 2, (d - s.h) / 2, s.w, s.h); return c; });
imgTool('stiker', 'Stiker WhatsApp', 'WebP 512×512 siap dijadiin stiker.', '🧸', [], s => { const c = mk(512, 512), k = Math.min(512 / s.w, 512 / s.h); c.getContext('2d').drawImage(s.i, (512 - s.w * k) / 2, (512 - s.h * k) / 2, s.w * k, s.h * k); return c; }, 'image/webp');
imgTool('favicon', 'Favicon', 'Ikon website dari logo lu.', '🌟', [sel('n', 'Ukuran', [['32', '32 × 32'], ['180', '180 × 180 (Apple)'], ['192', '192 × 192 (Android)'], ['512', '512 × 512 (PWA)']])], (s, { n }) => { const c = mk(+n, +n), k = Math.min(n / s.w, n / s.h), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(s.i, (n - s.w * k) / 2, (n - s.h * k) / 2, s.w * k, s.h * k); return c; });
imgTool('hapusbg', 'Hapus Latar Polos', 'Bikin transparan latar satu warna (logo, tanda tangan).', '🪄', [{ k: 'n', type: 'number', label: 'Toleransi (5–120)', def: '40' }], (s, { n }) => { const [c, g] = plain(s), d = g.getImageData(0, 0, s.w, s.h), a = d.data, W = s.w, H = s.h, t = (+n || 40) ** 2 * 3, seen = new Uint8Array(W * H), R = a[0], G = a[1], B = a[2], st = []; for (let x = 0; x < W; x++) st.push(x, (H - 1) * W + x); for (let y = 0; y < H; y++) st.push(y * W, y * W + W - 1); while (st.length) { const p = st.pop(); if (seen[p]) continue; seen[p] = 1; const i = p * 4; if ((a[i] - R) ** 2 + (a[i + 1] - G) ** 2 + (a[i + 2] - B) ** 2 > t) continue; a[i + 3] = 0; const x = p % W; if (x) st.push(p - 1); if (x < W - 1) st.push(p + 1); if (p >= W) st.push(p - W); if (p < W * (H - 1)) st.push(p + W); } g.putImageData(d, 0, 0); return c; });
tool('palet', 'gambar', 'Palet Warna Foto', 'Ambil warna dominan dari gambar.', '🎨', [IMG], async ({ f }) => { const s = await src(f, 120), [, g] = plain(s), a = g.getImageData(0, 0, s.w, s.h).data, m = {}; for (let i = 0; i < a.length; i += 4) { if (a[i + 3] < 128) continue; const k = [a[i] >> 5, a[i + 1] >> 5, a[i + 2] >> 5].join(), o = m[k] || (m[k] = [0, 0, 0, 0]); o[0]++; o[1] += a[i]; o[2] += a[i + 1]; o[3] += a[i + 2]; } return { type: 'colors', colors: Object.values(m).sort((x, y) => y[0] - x[0]).slice(0, 8).map(o => hex(o[1] / o[0], o[2] / o[0], o[3] / o[0])) }; }, LOC);
const hex = (r, g, b) => '#' + [r, g, b].map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
tool('imginfo', 'gambar', 'Info Gambar', 'Dimensi, rasio, format, dan ukuran file.', '🔍', [IMG], async ({ f }) => { const i = await loadImg(await readURL(f)), w = i.naturalWidth, h = i.naturalHeight, G = (a, b) => b ? G(b, a % b) : a, d = G(w, h) || 1; return T.t('Nama     : ' + f.name + '\nFormat   : ' + f.type + '\nUkuran   : ' + bytes(f.size) + '\nDimensi  : ' + w + ' × ' + h + ' px\nRasio    : ' + w / d + ':' + h / d + '\nResolusi : ' + nf(w * h / 1e6, 2) + ' MP'); }, LOC);
tool('fotobebas', 'gambar', 'Cari Foto Gratis', 'Jutaan foto lisensi Creative Commons.', '🏙️', [{ k: 'v', type: 'text', label: 'Cari', ph: 'mountain, coffee…' }], async ({ v }) => { const d = await J('https://api.openverse.org/v1/images/?page_size=12&q=' + enc(v)); if (!d.results.length) throw new Error('Nggak ketemu, coba kata bahasa Inggris'); return T.h('<div class="gal">' + d.results.map(x => '<a href="' + esc(safeUrl(x.foreign_landing_url)) + '" target="_blank" rel="noopener"><img loading="lazy" src="' + esc(x.thumbnail) + '" alt="' + esc(x.title) + '"><small>' + esc(x.creator || '') + ' · CC ' + esc(x.license) + '</small></a>').join('') + '</div>'); });



/* ============================================================
   WEB & INFO
   ============================================================ */
tool('ip', 'web', 'Info IP', 'Lihat info IP publik lu sekarang juga.', '🌐', [],
  async () => {
    const d = await J('https://ipwho.is/');
    if (d.success === false) throw new Error(d.message || 'Gagal baca IP');
    const row = [['IP', d.ip], ['Kota', [d.city, d.region].filter(Boolean).join(', ')], ['Negara', (d.flag ? d.flag.emoji + ' ' : '') + d.country], ['ISP', d.connection ? d.connection.isp : '-'], ['Zona waktu', d.timezone ? d.timezone.id + ' (UTC' + d.timezone.utc + ')' : '-'], ['Koordinat', d.latitude + ', ' + d.longitude]];
    return { type: 'text', text: row.map(r => r[0].padEnd(12) + ': ' + r[1]).join('\n') };
  });

const WCODE = { 0: ['Cerah', '○'], 1: ['Cerah berawan', '◔'], 2: ['Berawan', '◑'], 3: ['Mendung', '●'], 45: ['Berkabut', '≋'], 48: ['Kabut beku', '≋'], 51: ['Gerimis ringan', '≂'], 53: ['Gerimis', '≂'], 55: ['Gerimis lebat', '≂'], 61: ['Hujan ringan', '≡'], 63: ['Hujan sedang', '≡'], 65: ['Hujan lebat', '≡'], 71: ['Salju ringan', '✳'], 73: ['Salju', '✳'], 75: ['Salju lebat', '✳'], 80: ['Hujan lokal', '≂'], 81: ['Hujan lokal', '≂'], 82: ['Hujan deras', '◈'], 95: ['Badai petir', '◈'], 96: ['Badai + es', '◈'], 99: ['Badai + es', '◈'] };
const wc = c => WCODE[c] || ['Cuaca ' + c, '◌'];
const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
tool('cuaca', 'web', 'Cuaca & Prakiraan', 'Cek cuaca sekarang dan 4 hari ke depan buat kota mana pun.', '🌤️',
  [{ k: 'v', type: 'text', label: 'Kota', ph: 'Jakarta, Bandung, Surabaya…' }],
  async ({ v }) => {
    if (!v) throw new Error('Tulis nama kotanya');
    const geo = await J('https://geocoding-api.open-meteo.com/v1/search?name=' + enc(v) + '&count=1&language=id&format=json');
    if (!geo.results || !geo.results.length) throw new Error('Kota "' + v + '" tidak ditemukan');
    const g = geo.results[0];
    const w = await J('https://api.open-meteo.com/v1/forecast?latitude=' + g.latitude + '&longitude=' + g.longitude + '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=4');
    const cur = w.current, cw = wc(cur.weather_code);
    let h = '<div class="rich"><div class="tagline">' + esc(g.name + (g.admin1 ? ', ' + g.admin1 : '') + ' · ' + g.country) + '</div>';
    h += '<div class="big">' + cw[1] + ' ' + Math.round(cur.temperature_2m) + '°C</div><p style="margin-top:4px">' + esc(cw[0]) + ' · terasa ' + Math.round(cur.apparent_temperature) + '°C</p>';
    h += '<div class="row"><div class="stat"><small>Kelembapan</small><b>' + cur.relative_humidity_2m + '%</b></div><div class="stat"><small>Angin</small><b>' + Math.round(cur.wind_speed_10m) + ' km/j</b></div></div>';
    h += '<div class="row">';
    w.daily.time.forEach((t, i) => { const d = new Date(t + 'T12:00:00'), c = wc(w.daily.weather_code[i]); h += '<div class="stat"><small>' + DAYS[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + '</small><b>' + c[1] + ' ' + Math.round(w.daily.temperature_2m_max[i]) + '° / ' + Math.round(w.daily.temperature_2m_min[i]) + '°</b></div>'; });
    h += '</div></div>';
    return { type: 'html', html: h };
  });

const CURS = [['USD', 'USD — Dolar AS'], ['IDR', 'IDR — Rupiah'], ['EUR', 'EUR — Euro'], ['SGD', 'SGD — Dolar Singapura'], ['MYR', 'MYR — Ringgit'], ['JPY', 'JPY — Yen'], ['GBP', 'GBP — Poundsterling'], ['AUD', 'AUD — Dolar Australia'], ['CNY', 'CNY — Yuan'], ['SAR', 'SAR — Riyal'], ['KRW', 'KRW — Won'], ['INR', 'INR — Rupee']];
tool('kurs', 'web', 'Kurs Mata Uang', 'Konversi valuta asing pakai kurs referensi harian.', '💱',
  [{ k: 'amt', type: 'number', label: 'Jumlah', def: '1' }, { k: 'from', type: 'select', label: 'Dari', opts: CURS, def: 'USD' }, { k: 'to', type: 'select', label: 'Ke', opts: CURS, def: 'IDR' }],
  async ({ amt, from, to }) => {
    const a = parseFloat(String(amt).replace(',', '.'));
    if (!(a >= 0)) throw new Error('Jumlahnya belum benar');
    if (from === to) return { type: 'text', text: nf(a, 4) + ' ' + from + ' = ' + nf(a, 4) + ' ' + to };
    let rate, date;
    try {
      const d = await J('https://api.frankfurter.app/latest?from=' + from + '&to=' + to);
      rate = d.rates[to]; date = d.date;
    } catch (e) {
      const d2 = await J('https://open.er-api.com/v6/latest/' + from);
      if (!d2.rates || !d2.rates[to]) throw new Error('Data kurs tidak tersedia buat ' + from + ' → ' + to);
      rate = d2.rates[to]; date = (d2.time_last_update_utc || '').slice(0, 16);
    }
    if (!rate) throw new Error('Kurs ' + from + ' → ' + to + ' tidak tersedia');
    const res = a * rate;
    return { type: 'text', text: nf(a, 4) + ' ' + from + '  =  ' + nf(res, 4) + ' ' + to + '\n\n1 ' + from + ' = ' + nf(rate, 6) + ' ' + to + '\nKurs per ' + date + '\nSumber: frankfurter.app (ECB) / open.er-api.com' };
  });

tool('kripto', 'web', 'Harga Kripto', 'Harga coin terkini plus perubahan 24 jam.', '🪙',
  [{ k: 'coin', type: 'select', label: 'Coin', opts: [['bitcoin', 'Bitcoin (BTC)'], ['ethereum', 'Ethereum (ETH)'], ['solana', 'Solana (SOL)'], ['bnb', 'BNB'], ['xrp', 'XRP'], ['dogecoin', 'Dogecoin (DOGE)'], ['cardano', 'Cardano (ADA)'], ['tron', 'TRON (TRX)'], ['litecoin', 'Litecoin (LTC)']], def: 'bitcoin' }, { k: 'fiat', type: 'select', label: 'Mata uang', opts: [['idr', 'IDR'], ['usd', 'USD'], ['eur', 'EUR']], def: 'idr' }],
  async ({ coin, fiat }) => {
    const d = await J('https://api.coingecko.com/api/v3/simple/price?ids=' + coin + '&vs_currencies=' + fiat + '&include_24hr_change=true');
    const x = d[coin];
    if (!x || x[fiat] === undefined) throw new Error('Harga tidak tersedia');
    const ch = x[fiat + '_24h_change'];
    return { type: 'text', text: coin.toUpperCase() + '\n\nHarga  : ' + (fiat === 'idr' ? rp(x[fiat]) : '$' + nf(x[fiat], 4)) + '\n24 jam : ' + (ch !== undefined ? (ch >= 0 ? '+' : '') + ch.toFixed(2) + '%' : '-') + '\n\nSumber: CoinGecko' };
  });

tool('github', 'web', 'Profil GitHub', 'Lihat profil GitHub orang dari username-nya.', '🐙',
  [{ k: 'v', type: 'text', label: 'Username', ph: 'torvalds' }],
  async ({ v }) => {
    if (!v) throw new Error('Tulis username GitHub-nya');
    const d = await J('https://api.github.com/users/' + enc(v.trim().replace(/^@/, '')));
    const h = '<div class="rich">' + (d.avatar_url ? '<img class="cover" src="' + esc(d.avatar_url) + '&s=300" alt="avatar" loading="lazy" style="max-width:150px;border-radius:50%;margin-bottom:10px">' : '') + '<h3>' + esc(d.name || d.login) + '</h3><div class="tagline">@' + esc(d.login) + '</div>' + (d.bio ? '<p>' + esc(d.bio) + '</p>' : '') + '<div class="row"><div class="stat"><small>Followers</small><b>' + nf(d.followers) + '</b></div><div class="stat"><small>Following</small><b>' + nf(d.following) + '</b></div><div class="stat"><small>Repo publik</small><b>' + nf(d.public_repos) + '</b></div></div>' + (d.location ? '<p>📍 ' + esc(d.location) + '</p>' : '') + '<a href="' + esc(d.html_url) + '" target="_blank" rel="noopener">Buka profil GitHub →</a></div>';
    return { type: 'html', html: h };
  });

tool('rute', 'web', 'Rute & Jarak', 'Hitung jarak dan estimasi waktu tempuh antara dua tempat.', '🛣️',
  [{ k: 'a', type: 'text', label: 'Dari', ph: 'Jakarta' }, { k: 'b', type: 'text', label: 'Ke', ph: 'Bandung' }],
  async ({ a, b }) => {
    if (!a || !b) throw new Error('Isi kota asal dan tujuan');
    const geo = async q => {
      const r = await J('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + enc(q), { headers: { Accept: 'application/json' } });
      if (!r.length) throw new Error('Tempat "' + q + '" tidak ditemukan');
      return { lat: r[0].lat, lon: r[0].lon, name: r[0].display_name };
    };
    const [A, B] = await Promise.all([geo(a), geo(b)]);
    const d = await J('https://router.project-osrm.org/route/v1/driving/' + A.lon + ',' + A.lat + ';' + B.lon + ',' + B.lat + '?overview=false');
    if (!d.routes || !d.routes.length) throw new Error('Rute tidak ditemukan');
    const r = d.routes[0], jam = Math.floor(r.duration / 3600), mnt = Math.round(r.duration % 3600 / 60);
    return { type: 'text', text: 'Jarak   : ' + nf(r.distance / 1000, 1) + ' km\nWaktu   : ~' + (jam ? jam + ' jam ' : '') + mnt + ' menit (mobil)\n\nDari    : ' + A.name + '\nKe      : ' + B.name + '\n\nRute via OpenStreetMap + OSRM' };
  });

tool('tempat', 'web', 'Cari Tempat', 'Cari tempat/alamat dan dapat koordinatnya.', '📍',
  [{ k: 'v', type: 'text', label: 'Nama tempat', ph: 'Monas, Jalan Malioboro, Pantai Kuta…' }],
  async ({ v }) => {
    if (!v) throw new Error('Tulis nama tempatnya');
    const r = await J('https://nominatim.openstreetmap.org/search?format=json&limit=6&addressdetails=1&q=' + enc(v), { headers: { Accept: 'application/json' } });
    if (!r.length) throw new Error('Tempat tidak ditemukan');
    return { type: 'html', html: '<div class="rich">' + r.map(x => '<div class="ri"><a href="https://www.openstreetmap.org/?mlat=' + x.lat + '&mlon=' + x.lon + '#map=16/' + x.lat + '/' + x.lon + '" target="_blank" rel="noopener"><b>' + esc(x.name || x.display_name.split(',')[0]) + '</b></a><p>' + esc(x.display_name) + '</p><p style="font-family:var(--mono);font-size:10px;color:var(--dim)">' + x.lat + ', ' + x.lon + '</p></div>').join('') + '</div>' };
  });

tool('stack', 'web', 'Cari di Stack Overflow', 'Cari jawaban pertanyaan pemrograman.', '💬',
  [{ k: 'v', type: 'text', label: 'Kata kunci', ph: 'fetch async await javascript' }],
  async ({ v }) => {
    if (!v) throw new Error('Tulis yang mau dicari');
    const d = await J('https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=relevance&pagesize=6&site=stackoverflow&q=' + enc(v));
    if (!d.items || !d.items.length) throw new Error('Nggak ada pertanyaan yang cocok');
    return { type: 'html', html: '<div class="rich">' + d.items.map(x => '<div class="ri"><a href="' + esc(x.link) + '" target="_blank" rel="noopener"><b>' + esc(strip(x.title)) + '</b></a><p>' + nf(x.score) + ' poin · ' + x.answer_count + ' jawaban' + (x.is_answered ? ' · ✓ terjawab' : '') + '</p></div>').join('') + '</div>' };
  });

tool('negara', 'web', 'Info Negara', 'Ibukota, mata uang, dan populasi sebuah negara.', '🗺️',
  [{ k: 'v', type: 'text', label: 'Nama negara', ph: 'Indonesia, Jepang, Brazil…' }],
  async ({ v }) => {
    if (!v) throw new Error('Tulis nama negaranya');
    const post = async ep => { try { const r = await fetch('https://countriesnow.space/api/v0.1/countries/' + ep + '/q?country=' + enc(v)); if (!r.ok) return null; const j = await r.json(); return j.error ? null : j.data; } catch (e) { return null; } };
    const [cap, cur, pop] = await Promise.all([post('capital'), post('currency'), post('population')]);
    if (!cap && !cur) throw new Error('Negara "' + v + '" tidak ditemukan');
    let p = '';
    if (pop && pop.populationCounts && pop.populationCounts.length) { const last = pop.populationCounts[pop.populationCounts.length - 1]; p = nf(last.value) + ' (' + last.year + ')'; }
    const row = [['Negara', cap ? cap.name : (cur ? cur.name : v)], ['Ibukota', cap ? cap.capital : '-'], ['Mata uang', cur ? cur.currency : '-'], ['Populasi', p || '-'], ['Kode ISO', cap ? cap.iso2 + ' / ' + cap.iso3 : '-']];
    return { type: 'text', text: row.map(x => x[0].padEnd(10) + ': ' + x[1]).join('\n') };
  });

/* ============================================================
   HITUNG
   ============================================================ */
const UNITS = {
  panjang: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mil: 1609.344, mile: 1609.344, yd: 0.9144, ft: 0.3048, kaki: 0.3048, in: 0.0254, inci: 0.0254 },
  berat: { g: 1, kg: 1000, mg: 0.001, ton: 1000000, kuintal: 100000, ons: 100, lb: 453.59237, pon: 453.59237, oz: 28.3495 },
  data: { b: 1, kb: 1024, mb: 1048576, gb: 1073741824, tb: 1099511627776 },
  kecepatan: { ms: 1, kmh: 0.277778, 'km/jam': 0.277778, mph: 0.44704, knot: 0.514444 },
  waktu: { s: 1, detik: 1, mnt: 60, menit: 60, jam: 3600, h: 3600, hari: 86400, minggu: 604800, bulan: 2629800, tahun: 31557600 },
};
tool('satuan', 'data', 'Konversi Satuan', 'Panjang, berat, suhu, data, kecepatan, waktu — tulis "5 km ke mil".', '📏',
  [{ k: 'v', type: 'text', label: 'Format: nilai satuan ke satuan', ph: '5 km ke mil · 30 c ke f · 2 gb ke mb', def: '' }],
  ({ v }) => {
    const m = v.trim().toLowerCase().match(/^([-+]?[\d.,]+)\s*([a-z°\/]+)\s*(?:ke|to|->|=>|>)\s*([a-z°\/]+)$/);
    if (!m) throw new Error('Formatnya: 5 km ke mil');
    const val = parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
    if (!isFinite(val)) throw new Error('Angkanya nggak kebaca');
    const norm = u => u.replace(/°/g, '').replace(/celsius/g, 'c').replace(/fahrenheit/g, 'f').replace(/kelvin/g, 'k').replace(/kilometer/g, 'km').replace(/meter/g, 'm').replace(/kilogram/g, 'kg').replace(/gram/g, 'g');
    const a = norm(m[2]), b = norm(m[3]);
    const T = { c: 'c', f: 'f', k: 'k' };
    if (T[a] && T[b]) {
      let c;
      if (a === 'c') c = val; else if (a === 'f') c = (val - 32) * 5 / 9; else c = val - 273.15;
      let out; if (b === 'c') out = c; else if (b === 'f') out = c * 9 / 5 + 32; else out = c + 273.15;
      return { type: 'text', text: nf(val, 4) + ' ' + m[2] + ' = ' + nf(out, 4) + ' ' + m[3], note: 'Suhu' };
    }
    for (const [name, u] of Object.entries(UNITS)) {
      if (u[a] !== undefined && u[b] !== undefined) {
        const out = val * u[a] / u[b];
        return { type: 'text', text: nf(val, 6) + ' ' + m[2] + ' = ' + nf(out, 6) + ' ' + m[3], note: name };
      }
    }
    throw new Error('Satuan tidak dikenal atau tidak sejenis. Contoh: 5 km ke mil');
  }, { local: true });

tool('bmi', 'data', 'Kalkulator BMI', 'Cek indeks massa tubuh dan kategorinya.', '⚖️',
  [{ k: 'bb', type: 'number', label: 'Berat (kg)', ph: '65' }, { k: 'tb', type: 'number', label: 'Tinggi (cm)', ph: '170' }],
  ({ bb, tb }) => {
    const w = parseFloat(bb), h = parseFloat(tb) / 100;
    if (!(w > 0) || !(h > 0)) throw new Error('Isi berat dan tinggi dengan benar');
    const bmi = w / (h * h);
    const cat = bmi < 18.5 ? 'Kurang berat' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Kelebihan berat' : 'Obesitas';
    return { type: 'text', text: 'BMI        : ' + bmi.toFixed(1) + '\nKategori   : ' + cat + '\n\nNormal: 18.5 – 24.9' };
  }, { local: true });

tool('umur', 'data', 'Hitung Umur', 'Dari tanggal lahir: umur, total hari, ulang tahun berikutnya.', '🎂',
  [{ k: 'v', type: 'text', label: 'Tanggal lahir (YYYY-MM-DD)', ph: '2000-05-17' }],
  ({ v }) => {
    const d = new Date(v + 'T00:00:00');
    if (isNaN(d)) throw new Error('Format tanggal: YYYY-MM-DD');
    const now = new Date(); if (d > now) throw new Error('Tanggal lahir di masa depan?');
    let y = now.getFullYear() - d.getFullYear(), mo = now.getMonth() - d.getMonth(), da = now.getDate() - d.getDate();
    if (da < 0) { mo--; da += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (mo < 0) { y--; mo += 12; }
    const days = Math.floor((now - d) / 86400000);
    let nb = new Date(now.getFullYear(), d.getMonth(), d.getDate()); if (nb < new Date(now.getFullYear(), now.getMonth(), now.getDate())) nb.setFullYear(now.getFullYear() + 1);
    const toNb = Math.ceil((nb - now) / 86400000);
    const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return { type: 'text', text: 'Umur            : ' + y + ' tahun ' + mo + ' bulan ' + da + ' hari\nTotal hari      : ' + nf(days) + ' hari\nUlang tahun lagi: ' + toNb + ' hari (' + nb.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + ')\nLahir hari      : ' + dayNames[d.getDay()] };
  }, { local: true });

tool('cicilan', 'data', 'Simulasi Cicilan', 'Hitung cicilan bulanan pinjaman (anuitas).', '🏦',
  [{ k: 'p', type: 'number', label: 'Pinjaman (Rp)', ph: '10000000' }, { k: 'b', type: 'number', label: 'Bunga per tahun (%)', ph: '12' }, { k: 'n', type: 'number', label: 'Tenor (bulan)', ph: '12' }],
  ({ p, b, n }) => {
    const P = parseFloat(p), rate = parseFloat(b) / 100 / 12, N = parseInt(n, 10);
    if (!(P > 0) || !(N > 0) || !(rate >= 0)) throw new Error('Isi pinjaman, bunga, dan tenor dengan benar');
    const m = rate === 0 ? P / N : P * rate / (1 - Math.pow(1 + rate, -N));
    const total = m * N;
    return { type: 'text', text: 'Cicilan / bulan : ' + rp(m) + '\nTotal bayar     : ' + rp(total) + '\nTotal bunga     : ' + rp(total - P) + '\n\nTenor ' + N + ' bulan · bunga ' + nf(rate * 1200, 2) + '%/tahun (anuitas)' };
  }, { local: true });

tool('zakat', 'data', 'Kalkulator Zakat', 'Hitung zakat mal 2,5% dari harta simpanan.', '🕌',
  [{ k: 'v', type: 'number', label: 'Total harta (Rp)', ph: '50000000' }],
  ({ v }) => {
    const h = parseFloat(v);
    if (!(h >= 0)) throw new Error('Masukkan jumlah hartanya');
    return { type: 'text', text: 'Zakat 2,5% : ' + rp(h * 0.025) + '\n\nDari harta : ' + rp(h) + '\nNisab ≈ 85 gram emas (cek harga emas hari ini). Kalau harta di bawah nisab, belum wajib zakat.' };
  }, { local: true });

tool('tanggal', 'data', 'Selisih Tanggal', 'Hitung berapa hari antara dua tanggal.', '📅',
  [{ k: 'a', type: 'text', label: 'Tanggal awal (YYYY-MM-DD)', ph: '2026-01-01' }, { k: 'b', type: 'text', label: 'Tanggal akhir (YYYY-MM-DD)', ph: '2026-12-31' }],
  ({ a, b }) => {
    const d1 = new Date(a + 'T00:00:00'), d2 = new Date(b + 'T00:00:00');
    if (isNaN(d1) || isNaN(d2)) throw new Error('Format tanggal: YYYY-MM-DD');
    const days = Math.round((d2 - d1) / 86400000);
    return { type: 'text', text: 'Selisih   : ' + nf(Math.abs(days)) + ' hari\n≈         : ' + (Math.abs(days) / 7).toFixed(1) + ' minggu · ' + (Math.abs(days) / 30.44).toFixed(1) + ' bulan\nArah      : ' + (days >= 0 ? 'maju' : 'mundur') };
  }, { local: true });

tool('diskon', 'data', 'Hitung Diskon', 'Harga setelah diskon dan jumlah hematnya.', '🏷️',
  [{ k: 'h', type: 'number', label: 'Harga (Rp)', ph: '150000' }, { k: 'd', type: 'number', label: 'Diskon (%)', ph: '20' }],
  ({ h, d }) => {
    const H = parseFloat(h), D = parseFloat(d);
    if (!(H >= 0) || !(D >= 0 && D <= 100)) throw new Error('Cek lagi harga dan persen diskonnya');
    return { type: 'text', text: 'Bayar    : ' + rp(H * (1 - D / 100)) + '\nHemat    : ' + rp(H * D / 100) + '\nHarga awal: ' + rp(H) + ' · diskon ' + nf(D) + '%' };
  }, { local: true });

const SATUAN = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
function terbilang(n) {
  n = Math.floor(Math.abs(n));
  if (n < 12) return SATUAN[n];
  if (n < 20) return terbilang(n - 10) + ' belas';
  if (n < 100) { const r = n % 10; return terbilang(Math.floor(n / 10)) + ' puluh' + (r ? ' ' + terbilang(r) : ''); }
  if (n < 200) { const r = n - 100; return 'seratus' + (r ? ' ' + terbilang(r) : ''); }
  if (n < 1000) { const r = n % 100; return terbilang(Math.floor(n / 100)) + ' ratus' + (r ? ' ' + terbilang(r) : ''); }
  const units = [[1e12, 'triliun'], [1e9, 'miliar'], [1e6, 'juta'], [1000, 'ribu']];
  for (const [u, nm] of units) if (n >= u) {
    const q = Math.floor(n / u), r = n % u;
    if (u === 1000 && q === 1) return 'seribu' + (r ? ' ' + terbilang(r) : '');
    return terbilang(q) + ' ' + nm + (r ? ' ' + terbilang(r) : '');
  }
  return '';
}
tool('terbilang', 'data', 'Angka ke Terbilang', 'Ubah angka jadi kalimat (buat kuitansi/invoice).', '🧾',
  [{ k: 'v', type: 'text', label: 'Angka', ph: '1500000' }],
  ({ v }) => {
    const raw = String(v).replace(/[^\d]/g, '');
    if (!raw) throw new Error('Masukkan angkanya');
    if (raw.length > 15) throw new Error('Maksimal 15 digit');
    const n = parseInt(raw, 10);
    const words = (n === 0 ? 'nol' : terbilang(n)).replace(/\s+/g, ' ').trim();
    return { type: 'text', text: words + ' rupiah\n\nRp ' + nf(n) };
  }, { local: true });

/* ============================================================
   SERU
   ============================================================ */
tool('quote', 'seru', 'Quote Random', 'Kutipan hari ini buat mood booster.', '💭', [],
  async () => { const d = await J('https://api.quotesnewtab.com/v1/quotes/random'); if (!d.quote) throw new Error('Quote gagal dimuat'); return { type: 'text', text: '“' + d.quote + '”\n\n— ' + (d.author || 'Anonim') }; });

tool('kanye', 'seru', 'Quote Kanye', 'Kalimat random ala Kanye West.', '🎤', [],
  async () => { const d = await J('https://api.kanye.rest/'); return { type: 'text', text: '“' + d.quote + '”\n\n— Kanye West' }; });

tool('advice', 'seru', 'Saran Random', 'Nasihat acak (kadang lucu, kadang nyata).', '🧠', [],
  async () => { const d = await J('https://api.adviceslip.com/advice'); return { type: 'text', text: d.slip.advice }; });

tool('dadjoke', 'seru', 'Dad Joke', 'Jokes bapak-bapak Bahasa Inggris.', '😆', [],
  async () => { const d = await J('https://icanhazdadjoke.com/', { headers: { Accept: 'application/json' } }); return { type: 'text', text: d.joke }; });

tool('chuck', 'seru', 'Chuck Norris Joke', 'Jokes Chuck Norris yang absurd.', '🥋', [],
  async () => { const d = await J('https://api.chucknorris.io/jokes/random'); return { type: 'text', text: d.value }; });

tool('fact', 'seru', 'Fakta Unik', 'Fakta acak yang kadang nggak kepake tapi seru.', '🤓', [],
  async () => { const d = await J('https://uselessfacts.jsph.pl/api/v2/facts/random'); return { type: 'text', text: d.text }; });

tool('trivia', 'seru', 'Kuis Trivia', 'Satu soal trivia acak plus jawabannya.', '❓', [],
  async () => {
    const d = await J('https://opentdb.com/api.php?amount=1&type=multiple');
    const q = d.results && d.results[0]; if (!q) throw new Error('Soal gagal dimuat');
    const opts = (q.incorrect_answers || []).concat(q.correct_answer).sort(() => Math.random() - .5);
    return { type: 'html', html: '<div class="rich"><div class="tagline">' + esc(strip(q.category)) + ' · ' + esc(q.difficulty) + '</div><h3>' + esc(strip(q.question)) + '</h3><ul>' + opts.map(o => '<li>' + esc(strip(o)) + '</li>').join('') + '</ul><p class="ans">Jawaban: <b>' + esc(strip(q.correct_answer)) + '</b></p></div>' };
  });

tool('dog', 'seru', 'Foto Anjing', 'Anjing random, siapa tau lagi butuh.', '🐶', [],
  async () => { const d = await J('https://dog.ceo/api/breeds/image/random'); return { type: 'image', url: d.message, caption: 'via dog.ceo' }; });

tool('cat', 'seru', 'Foto Kucing', 'Kucing random dari cataas.', '🐱', [],
  async () => { const d = await J('https://cataas.com/cat?json=true'); return { type: 'image', url: 'https://cataas.com/cat/' + d.id, caption: 'via cataas.com' }; });

tool('fox', 'seru', 'Foto Rubah', 'Rubah random yang lucu.', '🦊', [],
  async () => { const d = await J('https://randomfox.ca/floof/'); return { type: 'image', url: d.image, caption: 'via randomfox.ca' }; });

tool('meme', 'seru', 'Meme Random', 'Meme fresh dari Reddit.', '😂', [],
  async () => { const d = await J('https://meme-api.com/gimme'); if (!d.url) throw new Error('Meme gagal dimuat'); return { type: 'image', url: d.url, caption: (d.title || '') + ' · r/' + (d.subreddit || '') }; });

tool('wallpaper', 'seru', 'Gambar Acak', 'Foto estetik acak buat wallpaper.', '🏞️', [],
  () => ({ type: 'image', url: 'https://picsum.photos/seed/' + rnd() + '/1200/800', caption: 'via picsum.photos' }));

tool('user', 'seru', 'Orang Acak', 'Identitas palsu buat testing (randomuser.me).', '🪪', [],
  async () => {
    const d = await J('https://randomuser.me/api/');
    const u = d.results[0];
    return { type: 'html', html: '<div class="rich"><img class="cover" style="max-width:120px;border-radius:50%" src="' + esc(u.picture.large) + '" alt=""><h3>' + esc(u.name.first + ' ' + u.name.last) + '</h3><div class="tagline">@' + esc(u.login.username) + '</div><p>📧 ' + esc(u.email) + '<br>📞 ' + esc(u.phone) + '<br>📍 ' + esc(u.location.city + ', ' + u.location.country) + '<br>🎂 ' + esc(u.dob.age) + ' tahun</p></div>' };
  });

tool('agify', 'seru', 'Tebak Umur Nama', 'Prediksi umur dari sebuah nama (agify.io).', '👴', [{ k: 'v', type: 'text', label: 'Nama', ph: 'Andi' }],
  async ({ v }) => { if (!v) throw new Error('Tulis namanya'); const d = await J('https://api.agify.io/?name=' + enc(v)); if (d.age == null) throw new Error('Nama itu nggak cukup data'); return { type: 'text', text: 'Nama   : ' + d.name + '\nUmur   : ~' + d.age + ' tahun\nSampel : ' + nf(d.count) + ' orang' }; });

tool('iss', 'seru', 'Posisi ISS', 'Lokasi Stasiun Antariksa Internasional saat ini.', '🛰️', [],
  async () => {
    const d = await J('https://api.wheretheiss.at/v1/satellites/25544');
    return { type: 'text', text: 'ISS sekarang\n\nLatitude  : ' + d.latitude.toFixed(4) + '°\nLongitude : ' + d.longitude.toFixed(4) + '°\nKetinggian: ' + nf(d.altitude) + ' km\nKecepatan : ' + nf(d.velocity) + ' km/jam\n\nLihat di peta: https://www.openstreetmap.org/?mlat=' + d.latitude + '&mlon=' + d.longitude + '#map=3/' + d.latitude + '/' + d.longitude };
  });

tool('quran', 'seru', 'Al-Quran', 'Baca satu surah: Arab + terjemahan Indonesia.', '📖',
  [{ k: 'v', type: 'number', label: 'Nomor surah (1–114)', def: '1' }],
  async ({ v }) => {
    const n = Math.max(1, Math.min(114, parseInt(v, 10) || 1));
    const [a, t] = await Promise.all([J('https://api.alquran.cloud/v1/surah/' + n), J('https://api.alquran.cloud/v1/surah/' + n + '/id.indonesian')]);
    const d = a.data, tr = t.data.ayahs;
    let h = '<div class="rich"><div class="tagline">Surah ' + n + ' · ' + d.numberOfAyahs + ' ayat</div><h3>' + esc(d.name) + '</h3><p>' + esc(d.englishName) + ' — ' + esc(d.englishNameTranslation) + '</p>';
    d.ayahs.slice(0, 12).forEach((ay, i) => { h += '<div class="arab">' + esc(ay.text) + '</div><p class="tr">' + ay.numberInSurah + '. ' + esc(tr[i] ? tr[i].text : '') + '</p>'; });
    if (d.ayahs.length > 12) h += '<p>… dan ' + (d.ayahs.length - 12) + ' ayat lagi (dipotong biar enteng).</p>';
    return { type: 'html', html: h + '</div>' };
  });

tool('sholat', 'seru', 'Jadwal Sholat', 'Jadwal sholat harian buat kota di Indonesia.', '🕌',
  [{ k: 'v', type: 'text', label: 'Kota', ph: 'Jakarta' }],
  async ({ v }) => {
    if (!v) throw new Error('Tulis nama kotanya');
    const d = await J('https://api.aladhan.com/v1/timingsByCity?city=' + enc(v) + '&country=Indonesia&method=11');
    const t = d.data.timings, dt = d.data.date;
    const clean = s => String(s).replace(/\s*\(.*\)/, '');
    const rows = [['Subuh', t.Fajr], ['Terbit', t.Sunrise], ['Dzuhur', t.Dhuhr], ['Ashar', t.Asr], ['Maghrib', t.Maghrib], ['Isya', t.Isha]];
    return { type: 'text', text: 'Jadwal sholat ' + v + '\n' + dt.hijri.day + ' ' + dt.hijri.month.en + ' ' + dt.hijri.year + ' H · ' + dt.gregorian.date + '\n\n' + rows.map(r => r[0].padEnd(8) + ': ' + clean(r[1])).join('\n') + '\n\nSumber: Aladhan.com' };
  });

tool('catfact', 'seru', 'Fakta Kucing', 'Fakta tentang kucing, random.', '🐈', [],
  async () => { const d = await J('https://catfact.ninja/fact'); return { type: 'text', text: d.fact }; });

/* ============================================================
   IkyyAPI (api.ikyyxd.my.id) — tools pilihan yang terverifikasi jalan
   ============================================================ */
const IKY = 'https://api.ikyyxd.my.id';
const ikyUrl = v => { v = String(v || '').trim(); if (!v) throw new Error('URL-nya diisi dulu'); return (v.indexOf('http://') === 0 || v.indexOf('https://') === 0) ? v : 'https://' + v; };

tool('kisahnabi', 'seru', 'Kisah Nabi', 'Kisah singkat 25 nabi: kelahiran, mukjizat, ringkasan.', '📜',
  [{ k: 'v', type: 'select', label: 'Nabi', opts: [['adam', 'Adam'], ['nuh', 'Nuh'], ['ibrahim', 'Ibrahim'], ['musa', 'Musa'], ['isa', 'Isa'], ['muhammad', 'Muhammad']], def: 'adam' }],
  async ({ v }) => {
    const d = await J(IKY + '/islamic/kisahnabi?nabi=' + enc(v || 'adam'));
    if (!d.status) throw new Error(d.message || 'Kisah tidak ditemukan');
    const r = d.result || {};
    let t = r.nama + '\n' + '─'.repeat(24) + '\nKelahiran : ' + (r.kelahiran || '-') + '\n\n' + (r.kisah || '');
    if (Array.isArray(r.mukjizat) && r.mukjizat.length) t += '\n\nMukjizat:\n' + r.mukjizat.map(m => '• ' + m).join('\n');
    return { type: 'text', text: t + '\n\nSumber: IkyyAPI' };
  });

tool('niatsholat', 'seru', 'Niat Sholat', 'Niat sholat 5 waktu: Arab, latin, dan artinya.', '🤲',
  [{ k: 'v', type: 'select', label: 'Sholat', opts: [['subuh', 'Subuh'], ['dzuhur', 'Dzuhur'], ['ashar', 'Ashar'], ['maghrib', 'Maghrib'], ['isya', 'Isya']], def: 'subuh' }],
  async ({ v }) => {
    const d = await J(IKY + '/islamic/niatsholat?sholat=' + enc(v || 'subuh'));
    if (!d.status) throw new Error(d.message || 'Niat tidak ditemukan');
    const r = d.result || {};
    return { type: 'html', html: '<div class="rich"><div class="tagline">Niat sholat ' + esc(v) + '</div><div class="arab">' + esc(r.arab || '') + '</div><p class="tr"><b>' + esc(r.latin || '') + '</b></p><p>' + esc(r.arti || '') + '</p><p class="dim">Sumber: IkyyAPI</p></div>' };
  });

tool('webmeta', 'web', 'Info Meta Website', 'Ambil judul, deskripsi, gambar, favicon, dan nama situs dari sebuah URL.', '🌐',
  [{ k: 'v', type: 'text', label: 'URL', ph: 'https://example.com' }],
  async ({ v }) => {
    const d = await J(IKY + '/tools/webmeta?url=' + enc(ikyUrl(v)));
    if (!d.status) throw new Error(d.message || 'Gagal ambil meta');
    const r = d.result || {};
    const rows = [['URL', r.url], ['Judul', r.title], ['Situs', r.site_name], ['Deskripsi', r.description], ['Gambar', r.image], ['Favicon', r.favicon && r.favicon.startsWith('data:') ? '(inline)' : r.favicon]];
    return { type: 'text', text: rows.map(x => String(x[0]).padEnd(10) + ': ' + (x[1] || '-')).join('\n') + '\n\nSumber: IkyyAPI' };
  });

tool('pingweb', 'web', 'Cek Website', 'Cek status HTTP, IP server, dan waktu respons sebuah website.', '📡',
  [{ k: 'v', type: 'text', label: 'URL', ph: 'https://example.com' }],
  async ({ v }) => {
    const d = await J(IKY + '/tools/pingweb?url=' + enc(ikyUrl(v)));
    if (!d.status) throw new Error(d.message || 'Website tidak bisa dicek');
    const h = d.http || {}, n = d.network || {};
    return { type: 'text', text: 'Status    : ' + (h.status_code || '-') + ' ' + (h.status_text || '') + '\nRespons   : ' + (h.response_time_ms != null ? h.response_time_ms + ' ms' : '-') + '\nHost      : ' + (n.host || '-') + '\nIP        : ' + (n.ip || '-') + '\nFinal URL : ' + (d.final_url || d.target || '-') + '\n\nSumber: IkyyAPI' };
  });

tool('shortlink', 'web', 'Pemendek Link', 'Ubah link panjang jadi link pendek TinyURL.', '🔗',
  [{ k: 'v', type: 'text', label: 'URL', ph: 'https://example.com/halaman-panjang' }],
  async ({ v }) => {
    const d = await J(IKY + '/tools/shortlink?url=' + enc(ikyUrl(v)));
    if (!d.status) throw new Error(d.message || 'Gagal memendekkan link');
    return { type: 'text', text: 'Asli : ' + (d.original || v) + '\nPendek: ' + (d.short || '-') + '\n\nSumber: IkyyAPI' };
  });

tool('videodur', 'web', 'Durasi Video', 'Cek durasi, bitrate, dan ukuran file dari URL video langsung.', '⏱️',
  [{ k: 'v', type: 'text', label: 'URL video langsung', ph: 'https://contoh.com/video.mp4' }],
  async ({ v }) => {
    const d = await J(IKY + '/tools/video-duration?url=' + enc(ikyUrl(v)));
    if (!d.status) throw new Error(d.message || 'Durasi tidak bisa dibaca');
    const du = d.duration || {};
    const fmtSize = n => !n ? '-' : (n > 1048576 ? (n / 1048576).toFixed(2) + ' MB' : (n / 1024).toFixed(1) + ' KB');
    return { type: 'text', text: 'Durasi  : ' + (du.formatted || '-') + ' (' + (du.seconds ? du.seconds.toFixed(2) + ' detik' : '-') + ')\nBitrate : ' + (d.bitrate ? Math.round(d.bitrate / 1000) + ' kbps' : '-') + '\nUkuran  : ' + fmtSize(d.size) + '\n\nSumber: IkyyAPI' };
  });

/* ============================================================
   AI (gratis, keyless — kuota terbatas)
   ============================================================ */
tool('aiimg', 'ai', 'Bikin Gambar AI', 'Generate gambar dari deskripsi, tanpa API key.', '🎨',
  [{ k: 'v', type: 'textarea', ph: 'kucing astronot naik sepeda di bulan, neon, 4k', rows: 3 }, { k: 's', type: 'select', label: 'Ukuran', opts: [['512', '512 × 512'], ['768', '768 × 768'], ['1024', '1024 × 1024']], def: '768' }],
  ({ v, s }) => {
    if (!v) throw new Error('Tulis deskripsi gambarnya');
    const size = Math.max(256, Math.round(parseFloat(s) || 768));
    return { type: 'image', url: 'https://image.pollinations.ai/prompt/' + enc(v) + '?width=' + size + '&height=' + size + '&nologo=true&seed=' + rnd(), caption: 'Pollinations · ' + size + '×' + size + ' · tunggu 5–15 detik' };
  });

tool('aiwall', 'ai', 'Wallpaper AI', 'Bikin wallpaper 16:9 dari deskripsi, tanpa API key.', '🌌',
  [{ k: 'v', type: 'textarea', ph: 'pegunungan berkabut, matahari terbit, sinematik', rows: 3 }, { k: 's', type: 'select', label: 'Lebar', opts: [['1024', '1024 × 576'], ['1280', '1280 × 720']], def: '1024' }],
  ({ v, s }) => {
    if (!v) throw new Error('Tulis deskripsi gambarnya');
    const w = Math.max(512, Math.round(parseFloat(s) || 1024)), h = Math.round(w * 9 / 16);
    return { type: 'image', url: 'https://image.pollinations.ai/prompt/' + enc(v + ', wallpaper, cinematic') + '?width=' + w + '&height=' + h + '&nologo=true&seed=' + rnd(), caption: 'Pollinations · ' + w + '×' + h + ' · tunggu 5–15 detik' };
  });

/* ============================================================
   DOWNLOADER
   ============================================================ */
const NX = 'https://api.nexadev.my.id/api/';
const safeUrl = u => /^https?:\/\//i.test(String(u || '')) ? String(u) : '';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const fname = (s, ext) => ((strip(s).replace(/[\\/:*?"<>|#\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60)) || 'whor-rives') + '.' + ext;
const T = { t: s => ({ type: 'text', text: s }), h: s => ({ type: 'html', html: s }) };
function needUrl(v, re, nm) {
  const m = String(v || '').match(/https?:\/\/[^\s]+/i);
  if (!m) throw new Error('Tempel link lengkapnya ya, diawali https://');
  if (re && !re.test(m[0])) throw new Error('Itu bukan link ' + nm);
  return m[0];
}
/* coba tiap jalur berurutan; satu putaran ulang karena server gratisan kadang gagal sesaat */
async function firstOk(jobs) {
  let last;
  for (let round = 0; round < 2; round++) {
    for (const job of jobs) {
      try { const r = await job(); if (r && r.items && r.items.length) return Object.assign({ type: 'media' }, r); } catch (e) { last = e; }
    }
    if (!round) await sleep(1200);
  }
  throw new Error(last && /Koneksi|membalas/.test(last.message) ? last.message : 'Media nggak ketemu. Pastikan postingannya publik dan linknya benar, lalu coba lagi.');
}
async function JT(url, ms = 45000) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  try { return await J(url, { signal: c.signal }); } finally { clearTimeout(t); }
}
const kindOf = s => /audio|mp3|music/i.test(s) ? 'audio' : /image|foto|photo|jpg|png|webp/i.test(s) ? 'image' : 'video';
const EXT = { audio: 'mp3', image: 'jpg', video: 'mp4' };
const aio = (u, only) => async () => {
  const d = await JT(NX + 'aio/?url=' + enc(u));
  const items = (d.downloads || []).filter(x => safeUrl(x.url)).map(x => {
    const kind = kindOf(x.type);
    return { kind, url: x.url, name: fname(d.title || 'media', EXT[kind]), label: strip(x.type).replace(/^Download\s*/i, '').replace(/[()]/g, '').replace(/_/g, ' ').trim() || kind };
  }).filter(x => !only || x.kind === only);
  return { title: d.title, sub: d.description, thumb: d.thumbnail, items };
};
const snapsave = u => async () => {
  const d = await JT(NX + 'sanapsave/?url=' + enc(u)), m = d.media || {}, items = [];
  (m.video || []).forEach((x, i) => items.push({ kind: 'video', url: x.url, name: x.filename || 'video.mp4', label: 'Video ' + (i + 1) }));
  (m.image || []).filter(x => x.filename).forEach((x, i) => items.push({ kind: 'image', url: x.url, name: x.filename, label: 'Foto ' + (i + 1) }));
  const th = (m.image || [])[0];
  return { title: (d.meta && d.meta.caption) || 'Media siap diunduh', thumb: th && th.url, items };
};
const tikwm = (u, only) => async () => {
  const r = await JT('https://www.tikwm.com/api/?hd=1&url=' + enc(u)), d = r.data;
  if (!d) throw new Error(r.msg || 'gagal');
  const items = [], t = d.title || 'tiktok';
  if (Array.isArray(d.images)) d.images.forEach((x, i) => items.push({ kind: 'image', url: x, name: fname(t + ' ' + (i + 1), 'jpg'), label: 'Foto ' + (i + 1) }));
  else {
    if (d.hdplay) items.push({ kind: 'video', url: d.hdplay, name: fname(t + ' HD', 'mp4'), label: 'Video HD, tanpa watermark' });
    if (d.play && d.play !== d.hdplay) items.push({ kind: 'video', url: d.play, name: fname(t, 'mp4'), label: 'Video, tanpa watermark' });
  }
  if (d.music) items.push({ kind: 'audio', url: d.music, name: fname(t, 'mp3'), label: 'Audio MP3' });
  return { title: d.title, sub: [d.author && '@' + d.author.unique_id, d.play_count && nf(d.play_count) + ' tayangan'].filter(Boolean).join(' · '), thumb: d.cover, items: items.filter(x => !only || x.kind === only) };
};
const tweet = u => async () => {
  const id = (u.match(/status(?:es)?\/(\d+)/) || [])[1];
  if (!id) throw new Error('Link postingan X-nya nggak lengkap');
  const d = await JT('https://api.fxtwitter.com/i/status/' + id), w = d.tweet || {}, m = w.media || {}, items = [];
  (m.videos || []).forEach((x, i) => items.push({ kind: 'video', url: x.url, name: 'x-' + id + '-' + (i + 1) + '.mp4', label: 'Video ' + (i + 1) + (x.height ? ' · ' + x.height + 'p' : '') }));
  (m.photos || []).forEach((x, i) => items.push({ kind: 'image', url: x.url, name: 'x-' + id + '-' + (i + 1) + '.jpg', label: 'Foto ' + (i + 1) }));
  return { title: w.text, sub: w.author && '@' + w.author.screen_name, thumb: ((m.videos || [])[0] || {}).thumbnail_url || ((m.photos || [])[0] || {}).url, items };
};
const ytId = u => (String(u).match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/) || [])[1];
const link = ph => [{ k: 'v', type: 'url', label: 'Link', ph, paste: true }];
const RX = {
  tt: /tiktok\.com/i, ig: /instagram\.com/i, fb: /facebook\.com|fb\.watch/i, yt: /youtube\.com|youtu\.be/i, x: /(^|\/\/|\.)(x|twitter)\.com/i,
  sp: /open\.spotify\.com/i, sc: /soundcloud\.com/i, pin: /pinterest\.|pin\.it/i, cc: /capcut\.com/i, mf: /mediafire\.com/i, gd: /drive\.google\.com|docs\.google\.com/i,
  vm: /vimeo\.com/i, th: /threads\.(com|net)/i, igs: /instagram\.com\/stories\//i,
};
const spotify = u => async () => {
  const d = (await JT(NX + 'spotify/?url=' + enc(u))).data || {};
  return { title: d.title, sub: [d.artist, d.duration].filter(Boolean).join(' · '), thumb: d.thumbnail, items: d.url ? [{ kind: 'audio', url: d.url, name: fname(d.title + ' - ' + d.artist, 'mp3'), label: 'Audio MP3' }] : [] };
};
const capcut = u => async () => {
  const d = (await JT(NX + 'capcut/?url=' + enc(u))).result || {}, v = d.direct_url || d.video_url;
  return { title: d.title, sub: d.author_name, thumb: d.cover_url, items: v ? [{ kind: 'video', url: v, name: fname(d.title || 'capcut', 'mp4'), label: 'Video template' }] : [] };
};
const mediafire = u => async () => {
  const d = (await JT(NX + 'mediafire/?url=' + enc(u))).result || {};
  return { title: d.filename, sub: d.filesize, items: d.download_url ? [{ kind: 'file', url: d.download_url, name: d.filename, label: d.filename }] : [] };
};
const gdrive = u => async () => {
  const id = (u.match(/\/d\/([\w-]{20,})/) || u.match(/[?&]id=([\w-]{20,})/) || [])[1];
  if (!id) throw new Error('ID file Drive nggak ketemu di link itu');
  return { title: 'File Google Drive', sub: 'File harus dibagikan ke "siapa saja yang punya link"', items: [{ kind: 'file', direct: true, url: 'https://drive.usercontent.google.com/download?id=' + id + '&export=download&confirm=t', name: 'drive', label: 'File' }] };
};
const uniqU = a => [...new Set(a)];
const pinDl = u => async () => {
  const d = (await JT(NX + 'pin/?url=' + enc(u))).data || {}, c2 = d.content || {}, t = (d.post && d.post.title) || 'pinterest';
  const vs = uniqU([].concat(c2.videos || [], d.video_url || d.video || []).filter(x => typeof x === 'string' && safeUrl(x)));
  const is = uniqU([].concat(c2.images || [], d.image_url || d.image || []).filter(x => typeof x === 'string' && safeUrl(x)));
  const items = [];
  vs.forEach((x, i) => items.push({ kind: 'video', url: x, name: fname('pinterest ' + (i + 1), 'mp4'), label: 'Video ' + (i + 1) }));
  is.forEach((x, i) => items.push({ kind: 'image', url: x, name: fname('pinterest ' + (i + 1), 'jpg'), label: 'Gambar ' + (i + 1) }));
  const un = d.user && d.user.username && d.user.username !== '(unknown)' ? '@' + d.user.username : '';
  return { title: t === '(no title)' ? 'Pinterest' : t, sub: [un, is.length + vs.length + ' media'].filter(Boolean).join(' · '), thumb: is[0] || '', items };
};
const igPost = u => async () => {
  const d = await JT(NX + 'ig/?url=' + enc(u)), r = d.result || d.data || d;
  const urls = uniqU([].concat(r.urls || r.url || []).map(x => typeof x === 'string' ? x : x && (x.url || x.download_url)).filter(safeUrl));
  const tt = String((r.title || (r.post && r.post.title) || '')).replace(/^\(no title\)$/, '');
  return { title: tt || 'Instagram', sub: urls.length + ' file siap diunduh', thumb: r.thumbnail || r.thumb || '', items: urls.map((x, i) => ({ kind: 'file', url: x, name: fname('instagram ' + (i + 1), 'mp4'), label: 'Media ' + (i + 1) })) };
};
const fbDl = u => async () => {
  const d = await JT(NX + 'fb/?url=' + enc(u)), arr = Array.isArray(d.data) ? d.data : Array.isArray(d.result) ? d.result : [];
  const seen = new Set(), items = [];
  arr.forEach(x => {
    const url = x && (x.url || x.link);
    if (!safeUrl(url) || seen.has(url)) return;
    seen.add(url);
    const q = strip(x.quality || 'video').toLowerCase() || 'video';
    items.push({ kind: 'video', url, name: fname('facebook ' + q, 'mp4'), label: (x.quality ? strip(x.quality) : 'Video') + (items.length ? ' ' + (items.length + 1) : '') });
  });
  const tt = String(d.title || '').replace(/^\(no title\)$/, '');
  return { title: tt || 'Facebook', sub: items.length + ' kualitas tersedia', items };
};
const snapTik = u => async () => {
  const d = await JT(NX + 'snaptik/?url=' + enc(u)), links = d.download_links || [], t = d.title || 'tiktok';
  const items = links.filter(x => x && safeUrl(x.url)).map((x, i) => {
    const ty = strip(x.type || ''), au = /mp3|audio|music/i.test(ty + ' ' + x.url);
    return { kind: au ? 'audio' : 'video', url: x.url, name: fname(t, au ? 'mp3' : 'mp4'), label: ty || (au ? 'Audio MP3' : 'Video ' + (i + 1)) };
  });
  return { title: d.title, sub: 'snaptik', thumb: d.thumbnail, items };
};
const igStory = name => async () => {
  const d = await JT(NX + 'igstories/?username=' + enc(name)), arr = Array.isArray(d.data) ? d.data : Array.isArray(d.result) ? d.result : [];
  const items = arr.filter(x => x && safeUrl(x.url)).map((x, i) => {
    const isv = /mp4|video/i.test(x.type || '') || /\.mp4/i.test(x.url);
    return { kind: isv ? 'video' : 'image', url: x.url, name: fname(name + ' ' + (i + 1), isv ? 'mp4' : 'jpg'), label: (isv ? 'Video ' : 'Foto ') + (i + 1) };
  });
  return { title: 'Story @' + name, sub: items.length + ' story aktif', items };
};
const spSearch = q => async () => {
  const d = (await JT(NX + 'spotifyplay/?q=' + enc(q))).data || {};
  return { title: d.title, sub: [d.artist, d.album, d.duration].filter(Boolean).join(' · '), thumb: d.cover, items: d.mp3_url ? [{ kind: 'audio', url: d.mp3_url, name: fname(d.title + ' - ' + (d.artist || ''), 'mp3'), label: 'Audio MP3' + (d.size ? ' · ' + (Math.round(d.size / 104857.6) / 10) + ' MB' : '') }] : [] };
};
const ytSearch = q => async () => {
  const d = await JT(NX + 'ytplay/?q=' + enc(q)), x = d.data || {};
  return { title: d.title, sub: [d.channel, d.duration, d.views && d.views + ' tayangan'].filter(Boolean).join(' · '), thumb: d.thumbnail, items: x.url ? [{ kind: 'audio', url: x.url, name: x.filename || fname(d.title, 'mp3'), label: ['Audio ' + (x.quality || 'MP3'), x.size].filter(Boolean).join(' · ') }] : [] };
};
function route(u) {
  if (RX.tt.test(u)) return [tikwm(u), snapTik(u), aio(u)];
  if (RX.ig.test(u)) return [snapsave(u), igPost(u), aio(u)];
  if (RX.fb.test(u)) return [snapsave(u), fbDl(u), aio(u)];
  if (RX.x.test(u)) return [tweet(u), aio(u)];
  if (RX.sp.test(u)) return [spotify(u), aio(u)];
  if (RX.cc.test(u)) return [capcut(u)];
  if (RX.mf.test(u)) return [mediafire(u)];
  if (RX.gd.test(u)) return [gdrive(u)];
  if (RX.pin.test(u)) return [pinDl(u), aio(u)];
  if (RX.th.test(u)) return [snapsave(u), aio(u)];
  if (RX.sc.test(u) || RX.vm.test(u)) return [aio(u)];
  return [aio(u)];
}
tool('aio', 'dl', 'All-in-One Downloader', 'Tempel link apa aja, platformnya dideteksi otomatis.', '⚡', link('TikTok, IG, YouTube, FB, X, Spotify…'), ({ v }) => firstOk(route(needUrl(v))));
tool('tiktok', 'dl', 'TikTok Video', 'Video HD tanpa watermark, atau slide fotonya.', '🎵', link('https://vt.tiktok.com/…'), ({ v }) => firstOk(route(needUrl(v, RX.tt, 'TikTok'))));
tool('tiktokmp3', 'dl', 'TikTok ke MP3', 'Ambil sound dari video TikTok.', '🎧', link('https://vt.tiktok.com/…'), ({ v }) => { const u = needUrl(v, RX.tt, 'TikTok'); return firstOk([tikwm(u, 'audio'), aio(u, 'audio')]); });
tool('ig', 'dl', 'Instagram', 'Foto, video, dan reels dari akun publik.', '📷', link('https://www.instagram.com/p/…'), ({ v }) => firstOk(route(needUrl(v, RX.ig, 'Instagram'))));
tool('fb', 'dl', 'Facebook Video', 'Video publik Facebook, HD kalau ada.', '📘', link('https://www.facebook.com/watch/?v=…'), ({ v }) => firstOk(route(needUrl(v, RX.fb, 'Facebook'))));
tool('ytmp4', 'dl', 'YouTube MP4', 'Video YouTube dan Shorts jadi MP4.', '▶️', link('https://youtu.be/…'), ({ v }) => {
  const u = needUrl(v, RX.yt, 'YouTube');
  return firstOk([aio(u, 'video'), async () => { const d = await JT(NX + 'ytmp4/?url=' + enc(u)), x = d.data || {}; return { title: d.title, sub: [d.channel, d.duration, x.quality, x.size].filter(Boolean).join(' · '), thumb: d.thumbnail, items: x.url ? [{ kind: 'video', url: x.url, name: fname(d.title, 'mp4'), label: 'Video ' + (x.quality || 'MP4') }] : [] }; }]);
});
tool('ytmp3', 'dl', 'YouTube MP3', 'Ambil audio dari video YouTube.', '🎶', link('https://youtu.be/…'), ({ v }) => firstOk([aio(needUrl(v, RX.yt, 'YouTube'), 'audio')]));
tool('ytthumb', 'dl', 'Thumbnail YouTube', 'Gambar sampul video ukuran penuh.', '🖼️', link('https://youtu.be/…'), async ({ v }) => {
  const id = ytId(needUrl(v, RX.yt, 'YouTube')); if (!id) throw new Error('ID videonya nggak ketemu');
  const big = 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg', hq = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
  const ok = await loadImg(big).then(i => i.naturalWidth > 200, () => false);
  return { type: 'media', title: 'Thumbnail YouTube', thumb: ok ? big : hq, items: (ok ? [[big, 'HD']] : []).concat([[hq, 'Standar']]).map(x => ({ kind: 'image', direct: true, url: x[0], name: id + '.jpg', label: x[1] })) };
});
tool('xdl', 'dl', 'X / Twitter', 'Video, GIF, dan foto dari postingan X.', '🐦', link('https://x.com/user/status/…'), ({ v }) => firstOk(route(needUrl(v, RX.x, 'X/Twitter'))));
tool('spotify', 'dl', 'Spotify Track', 'Satu lagu dari link track Spotify.', '💚', link('https://open.spotify.com/track/…'), ({ v }) => firstOk(route(needUrl(v, RX.sp, 'Spotify'))));
tool('soundcloud', 'dl', 'SoundCloud', 'Track SoundCloud jadi MP3.', '☁️', link('https://soundcloud.com/…'), ({ v }) => firstOk(route(needUrl(v, RX.sc, 'SoundCloud'))));
tool('pinterest', 'dl', 'Pinterest', 'Gambar atau video dari sebuah pin.', '📌', link('https://pin.it/…'), ({ v }) => firstOk(route(needUrl(v, RX.pin, 'Pinterest'))));
tool('capcut', 'dl', 'CapCut Template', 'Video dari template CapCut.', '✂️', link('https://www.capcut.com/tv2/…'), ({ v }) => firstOk(route(needUrl(v, RX.cc, 'CapCut'))));
tool('mediafire', 'dl', 'MediaFire', 'Link langsung tanpa halaman iklan.', '🔥', link('https://www.mediafire.com/file/…'), ({ v }) => firstOk(route(needUrl(v, RX.mf, 'MediaFire'))));
tool('gdrive', 'dl', 'Google Drive', 'Ubah link share jadi link unduh langsung.', '📁', link('https://drive.google.com/file/d/…'), ({ v }) => firstOk(route(needUrl(v, RX.gd, 'Google Drive'))));
tool('igstory', 'dl', 'Instagram Story', 'Story aktif dari username publik, foto atau video.', '📸', [{ k: 'v', type: 'text', label: 'Username Instagram', ph: 'instagram' }], ({ v }) => {
  const n = String(v || '').trim().replace(/^@/, '').replace(/^https?:\/\/[^/]+\//i, '').split(/[/?#]/)[0];
  if (!/^[\w.]{1,40}$/.test(n)) throw new Error('Tulis username Instagram-nya aja, contoh: instagram');
  return firstOk([igStory(n), snapsave('https://www.instagram.com/stories/' + n + '/'), aio('https://www.instagram.com/stories/' + n + '/')]);
});
tool('spsearch', 'dl', 'Cari Lagu Spotify', 'Ketik judul atau nama artis, langsung dapat MP3-nya.', '🎵', [{ k: 'v', type: 'text', label: 'Judul lagu atau artis', ph: 'karna kamu' }], ({ v }) => {
  if (!String(v || '').trim()) throw new Error('Tulis judul lagu atau nama artisnya');
  return firstOk([spSearch(v.trim())]);
});
tool('ytsearch', 'dl', 'Cari Lagu di YouTube', 'Ketik judul, dapat audio MP3 dari YouTube.', '🎧', [{ k: 'v', type: 'text', label: 'Judul lagu atau video', ph: 'alone' }], ({ v }) => {
  if (!String(v || '').trim()) throw new Error('Tulis judul lagu atau videonya');
  return firstOk([ytSearch(v.trim())]);
});
tool('vimeo', 'dl', 'Vimeo', 'Video publik Vimeo jadi MP4.', '🎬', link('https://vimeo.com/…'), ({ v }) => firstOk(route(needUrl(v, RX.vm, 'Vimeo'))));
tool('ghzip', 'dl', 'GitHub ke ZIP', 'Unduh satu repo GitHub sebagai ZIP.', '🗂️', link('https://github.com/user/repo'), ({ v }) => {
  const m = needUrl(v).match(/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:\/tree\/([^?#]+))?(?:[\/?#]|$)/i); if (!m) throw new Error('Formatnya https://github.com/user/repo');
  return { type: 'media', title: m[1] + '/' + m[2], items: [{ kind: 'file', direct: true, url: 'https://codeload.github.com/' + m[1] + '/' + m[2] + '/zip/' + (m[3] || 'HEAD'), name: m[2] + '.zip', label: 'Source ZIP' }] };
});


/* ============================================================
   DEVELOPER
   ============================================================ */
tool('jwt', 'dev', 'JWT Decoder', 'Baca isi token JWT, nggak dikirim ke mana pun.', '🎫', [ta('eyJhbGciOi…')], ({ v }) => { const p = v.trim().split('.'); if (p.length < 2) throw new Error('Itu bukan JWT'); const d = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(b64d(s + '='.repeat((4 - s.length % 4) % 4))); }; let h, b; try { h = d(p[0]); b = d(p[1]); } catch (e) { throw new Error('Token rusak atau bukan JWT'); } return { type: 'text', text: 'HEADER\n' + JSON.stringify(h, null, 2) + '\n\nPAYLOAD\n' + JSON.stringify(b, null, 2) + (b.exp ? '\n\nKedaluwarsa: ' + new Date(b.exp * 1000).toLocaleString('id-ID') : ''), note: 'Tanda tangan tidak diverifikasi' }; }, LOC);
tool('epoch', 'dev', 'Unix Timestamp', 'Timestamp ke tanggal dan sebaliknya.', '⏱️', [{ k: 'v', type: 'text', label: 'Timestamp atau tanggal (kosong = sekarang)', ph: '1767225600', req: false }], ({ v }) => { const d = !v ? new Date() : /^\d+$/.test(v) ? new Date(v.length > 11 ? +v : v * 1000) : new Date(v); if (isNaN(d)) throw new Error('Tanggal nggak kebaca'); return { type: 'list', items: [['Detik', String(Math.floor(d / 1000))], ['Milidetik', String(+d)], ['ISO', d.toISOString()], ['Lokal', d.toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'medium' })]] }; }, LOC);
const parseHex = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(x => x + x).join(''); if (!/^[\da-f]{6}$/i.test(h)) throw new Error('Format warna: #RRGGBB'); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; let h = 0; const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0; if (d) h = M === r ? (g - b) / d % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [Math.round((h * 60 + 360) % 360), Math.round(s * 100), Math.round(l * 100)]; };
const unhsl = (h, s, l) => { s /= 100; l /= 100; const f = n => { const k = (n + h / 30) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return hex(f(0) * 255, f(8) * 255, f(4) * 255); };
tool('warna', 'dev', 'Konversi Warna', 'HEX ke RGB, HSL, dan CMYK.', '🌈', [{ k: 'v', type: 'color', label: 'Warna', def: '#6d8bff' }], ({ v }) => { const [r, g, b] = parseHex(v), k = 1 - Math.max(r, g, b) / 255, c = [r, g, b].map(x => k === 1 ? 0 : Math.round((1 - x / 255 - k) / (1 - k) * 100)), H = hsl(r, g, b); return { type: 'list', items: [['HEX', v], ['RGB', `rgb(${r}, ${g}, ${b})`], ['HSL', `hsl(${H[0]}, ${H[1]}%, ${H[2]}%)`], ['CMYK', c.join('%, ') + '%, ' + Math.round(k * 100) + '%']] }; }, LOC);
tool('skema', 'dev', 'Skema Warna', 'Kombinasi serasi dari satu warna.', '🎭', [{ k: 'v', type: 'color', label: 'Warna dasar', def: '#6d8bff' }, sel('m', 'Jenis', [['shade', 'Terang ke gelap'], ['ana', 'Analog'], ['comp', 'Komplementer'], ['tri', 'Triadik']])], ({ v, m }) => { const [h, s, l] = hsl(...parseHex(v)); return { type: 'colors', colors: m === 'shade' ? [92, 80, 66, 52, 38, 24, 12].map(x => unhsl(h, s, x)) : ({ ana: [-40, -20, 0, 20, 40], comp: [0, 180], tri: [0, 120, 240] })[m].map(x => unhsl((h + x + 360) % 360, s, l)) }; }, LOC);
tool('kontras', 'dev', 'Cek Kontras', 'Teks lu kebaca nggak? Standar WCAG.', '👁️', [{ k: 'a', type: 'color', label: 'Teks', def: '#ffffff' }, { k: 'b', type: 'color', label: 'Latar', def: '#3355dd' }], ({ a, b }) => { const L = h => { const x = parseHex(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * x[0] + .7152 * x[1] + .0722 * x[2]; }, p = L(a), q = L(b), r = (Math.max(p, q) + .05) / (Math.min(p, q) + .05), y = t => r >= t ? '✓ lolos' : '✗ gagal'; return T.h('<div style="background:' + esc(b) + ';color:' + esc(a) + ';padding:22px;border-radius:14px;font-size:18px;font-weight:600">Contoh teks di latar ini</div><div class="row"><div class="stat"><small>Rasio</small><b>' + r.toFixed(2) + ':1</b></div><div class="stat"><small>Teks biasa AA</small><b>' + y(4.5) + '</b></div><div class="stat"><small>Teks besar AA</small><b>' + y(3) + '</b></div></div>'); }, LOC);
tool('gradien', 'dev', 'CSS Gradient', 'Racik gradien dan salin CSS-nya.', '🌅', [{ k: 'a', type: 'color', label: 'Warna 1', def: '#7c5cff' }, { k: 'b', type: 'color', label: 'Warna 2', def: '#4fd1c5' }, { k: 'd', type: 'number', label: 'Sudut (derajat)', def: '135' }], ({ a, b, d }) => { parseHex(a); parseHex(b); const g = 'linear-gradient(' + (parseInt(d, 10) || 0) + 'deg, ' + a + ', ' + b + ')'; return { type: 'list', head: '<div style="height:130px;border-radius:14px;background:' + g + '"></div>', items: [['CSS', 'background: ' + g + ';']] }; }, LOC);
tool('basis', 'dev', 'Konversi Bilangan', 'Desimal, biner, oktal, dan heksa.', '🔟', [{ k: 'v', type: 'text', label: 'Angka', ph: '255' }, sel('b', 'Basis asal', [['10', 'Desimal'], ['2', 'Biner'], ['8', 'Oktal'], ['16', 'Heksadesimal']])], ({ v, b }) => { v = v.toLowerCase().replace(/^0[xbo]/, ''); const re = { 10: /^\d+$/, 2: /^[01]+$/, 8: /^[0-7]+$/, 16: /^[\da-f]+$/ }[b]; if (!re.test(v)) throw new Error('Digitnya nggak cocok sama basis itu'); const n = BigInt({ 10: '', 2: '0b', 8: '0o', 16: '0x' }[b] + v); return { type: 'list', items: [['Desimal', n.toString()], ['Biner', n.toString(2)], ['Oktal', n.toString(8)], ['Heksa', n.toString(16).toUpperCase()]] }; }, LOC);
function csv(s) { const R = []; let r = [], c = '', q = false; const d = (s.split('\n')[0].match(/;/g) || []).length > (s.split('\n')[0].match(/,/g) || []).length ? ';' : ','; for (let i = 0; i < s.length; i++) { const x = s[i]; if (q) { if (x === '"') { if (s[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"') q = true; else if (x === d) { r.push(c); c = ''; } else if (x === '\n') { r.push(c.replace(/\r$/, '')); R.push(r); r = []; c = ''; } else c += x; } r.push(c); R.push(r); return R.filter(x => x.some(y => y !== '')); }
tool('csvjson', 'dev', 'CSV ⇄ JSON', 'Tabel jadi JSON atau sebaliknya, otomatis.', '🗃️', [ta('nama,umur\nAndi,20')], ({ v }) => { if (/^\s*[\[{]/.test(v)) { let a; try { a = JSON.parse(v); } catch (e) { throw new Error('JSON tidak valid'); } if (!Array.isArray(a)) a = [a]; const K = [...new Set(a.flatMap(x => Object.keys(x || {})))], Q = x => { x = x == null ? '' : typeof x === 'object' ? JSON.stringify(x) : String(x); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }; return { type: 'text', note: 'JSON → CSV', text: [K.map(Q).join(',')].concat(a.map(r => K.map(k => Q((r || {})[k])).join(','))).join('\n') }; } const [h, ...r] = csv(v); return { type: 'text', note: 'CSV → JSON · ' + r.length + ' baris', text: JSON.stringify(r.map(x => Object.fromEntries(h.map((k, i) => [k.trim(), x[i] === undefined ? '' : x[i]]))), null, 2) }; }, LOC);
tool('htmlesc', 'dev', 'HTML Escape', 'Amankan kode biar tampil di halaman.', '🏷️', [sel('m', 'Mode', [['e', 'Escape'], ['d', 'Unescape']]), ta('<b>halo</b>')], ({ m, v }) => T.t(m === 'e' ? esc(v) : new DOMParser().parseFromString(v.replace(/</g, '&lt;'), 'text/html').documentElement.textContent), LOC);
tool('cssmin', 'dev', 'Minify CSS', 'Buang spasi dan komentar dari CSS.', '📦', [ta('body {\n  margin: 0;\n}')], ({ v }) => { const o = v.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,])\s*/g, '$1').replace(/:\s+/g, ':').replace(/;}/g, '}').trim(); return { type: 'text', text: o, note: bytes(v.length) + ' → ' + bytes(o.length) }; }, LOC);
tool('metatag', 'dev', 'Meta Tag SEO', 'Tag SEO dan Open Graph buat website lu.', '🔖', [{ k: 't', type: 'text', label: 'Judul', ph: 'Whor\'Rives' }, { k: 'd', type: 'textarea', label: 'Deskripsi', ph: 'Kumpulan tool gratis…' }, { k: 'u', type: 'url', label: 'URL', ph: 'https://…', req: false }, { k: 'i', type: 'url', label: 'URL gambar', ph: 'https://…', req: false }], ({ t, d, u, i }) => T.t(['<title>' + esc(t) + '</title>', '<meta name="description" content="' + esc(d) + '">', '<meta property="og:title" content="' + esc(t) + '">', '<meta property="og:description" content="' + esc(d) + '">', '<meta property="og:type" content="website">', u && '<meta property="og:url" content="' + esc(u) + '">', i && '<meta property="og:image" content="' + esc(i) + '">', '<meta name="twitter:card" content="summary_large_image">'].filter(Boolean).join('\n')), LOC);
tool('chmod', 'dev', 'Chmod', 'Terjemahin izin file Linux, misal 755.', '🔐', [{ k: 'v', type: 'text', label: 'Angka izin', ph: '755' }], ({ v }) => { if (!/^[0-7]{3}$/.test(v)) throw new Error('Tiga digit 0–7, contoh 755'); const p = n => (n & 4 ? 'r' : '-') + (n & 2 ? 'w' : '-') + (n & 1 ? 'x' : '-'), w = n => [n & 4 && 'baca', n & 2 && 'tulis', n & 1 && 'jalankan'].filter(Boolean).join(', ') || 'tidak ada'; return T.t('-' + [...v].map(p).join('') + '\n\n' + ['Pemilik', 'Grup', 'Lainnya'].map((x, i) => x.padEnd(8) + ': ' + w(+v[i])).join('\n')); }, LOC);
tool('npm', 'dev', 'Info Paket npm', 'Versi terbaru, lisensi, dan dependensi.', '📦', [{ k: 'v', type: 'text', label: 'Nama paket', ph: 'react' }], async ({ v }) => { const d = await J('https://registry.npmjs.org/' + v.trim().replace('/', '%2f') + '/latest'); return T.t(d.name + '@' + d.version + '\n' + (d.description || '') + '\n\nLisensi   : ' + (d.license || '-') + '\nDependensi: ' + (Object.keys(d.dependencies || {}).join(', ') || 'tidak ada') + '\n\nnpm i ' + d.name); });
tool('device', 'dev', 'Info Perangkat', 'Layar, browser, dan kemampuan HP/PC lu.', '📱', [], () => T.t(['Layar      : ' + screen.width + ' × ' + screen.height + ' @' + devicePixelRatio + 'x', 'Viewport   : ' + innerWidth + ' × ' + innerHeight, 'Bahasa     : ' + navigator.language, 'Zona waktu : ' + Intl.DateTimeFormat().resolvedOptions().timeZone, 'CPU core   : ' + (navigator.hardwareConcurrency || '-'), 'RAM        : ' + (navigator.deviceMemory ? '≥ ' + navigator.deviceMemory + ' GB' : 'tidak dibuka browser'), 'Sentuh     : ' + (navigator.maxTouchPoints ? 'ya' : 'tidak'), 'Online     : ' + (navigator.onLine ? 'ya' : 'tidak'), '', navigator.userAgent].join('\n')), LOC);


/* ============================================================
   WEB (tambahan)
   ============================================================ */
const domain = v => { const d = v.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/[\/?#].*$/, ''); if (!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(d)) throw new Error('Domainnya kurang tepat, contoh: google.com'); return d; };
const DOM = [{ k: 'v', type: 'text', label: 'Domain', ph: 'google.com' }];
tool('dns', 'web', 'DNS Lookup', 'Cek record A, AAAA, MX, TXT, NS, CNAME.', '🧭', [DOM[0], sel('t', 'Record', ['A', 'AAAA', 'MX', 'TXT', 'NS', 'CNAME'].map(x => [x, x]))], async ({ v, t }) => { const d = await J('https://dns.google/resolve?name=' + domain(v) + '&type=' + t); return { type: 'text', text: (d.Answer || []).map(x => x.data + '   (TTL ' + x.TTL + ')').join('\n') || 'Nggak ada record ' + t, note: t + ' · Google DNS' }; });
tool('whois', 'web', 'Whois Domain', 'Kapan domain dibuat dan kapan habis.', '🪪', DOM, async ({ v }) => { const d = await J('https://rdap.org/domain/' + domain(v)), ev = k => { const x = (d.events || []).find(y => y.eventAction === k); return x ? new Date(x.eventDate).toLocaleDateString('id-ID', { dateStyle: 'long' }) : '-'; }, r = (d.entities || []).find(x => (x.roles || []).includes('registrar')), n = r && r.vcardArray && (r.vcardArray[1].find(x => x[0] === 'fn') || [])[3]; return T.t('Domain     : ' + d.ldhName.toLowerCase() + '\nRegistrar  : ' + (n || '-') + '\nTerdaftar  : ' + ev('registration') + '\nKedaluwarsa: ' + ev('expiration') + '\nNameserver : ' + (d.nameservers || []).map(x => x.ldhName.toLowerCase()).join(', ')); });
tool('wayback', 'web', 'Arsip Website', 'Lihat tampilan lama sebuah website.', '🕰️', [{ k: 'v', type: 'text', label: 'Website', ph: 'kaskus.co.id' }, { k: 'd', type: 'number', label: 'Tahun', def: '2010' }], async ({ v, d }) => { const r = await J('https://archive.org/wayback/available?url=' + enc(v) + '&timestamp=' + enc(d) + '0601'), c = r.archived_snapshots && r.archived_snapshots.closest; if (!c) throw new Error('Belum pernah diarsipkan'); const t = c.timestamp, u = c.url.replace('http://web', 'https://web'); return { type: 'list', items: [['Tanggal arsip', t.slice(6, 8) + '/' + t.slice(4, 6) + '/' + t.slice(0, 4)], ['Link', u]], open: u }; });
tool('gempa', 'web', 'Gempa Terkini', 'Info gempa terbaru langsung dari BMKG.', '🌋', [], async () => { const g = (await J('https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json')).Infogempa.gempa; return T.h('<div class="big">M ' + esc(g.Magnitude) + '</div><p>' + esc(g.Wilayah) + '</p><div class="row"><div class="stat"><small>Waktu</small><b>' + esc(g.Tanggal + ', ' + g.Jam) + '</b></div><div class="stat"><small>Kedalaman</small><b>' + esc(g.Kedalaman) + '</b></div></div><p>Dirasakan: ' + esc(g.Dirasakan || '-') + '</p><p>' + esc(g.Potensi) + '</p><img class="cover" src="https://data.bmkg.go.id/DataMKG/TEWS/' + esc(g.Shakemap) + '" alt="Peta guncangan"><div class="tagline">Sumber: BMKG</div>'); });
tool('udara', 'web', 'Kualitas Udara', 'AQI dan polusi PM2.5 kota lu.', '😷', [{ k: 'v', type: 'text', label: 'Kota', ph: 'Jakarta' }], async ({ v }) => { const g = ((await J('https://geocoding-api.open-meteo.com/v1/search?count=1&language=id&name=' + enc(v))).results || [])[0]; if (!g) throw new Error('Kota nggak ketemu'); const c = (await J('https://air-quality-api.open-meteo.com/v1/air-quality?current=us_aqi,pm2_5,pm10&latitude=' + g.latitude + '&longitude=' + g.longitude)).current, a = c.us_aqi, k = a <= 50 ? 'Baik 😊' : a <= 100 ? 'Sedang 🙂' : a <= 150 ? 'Kurang sehat buat yang sensitif 😷' : a <= 200 ? 'Tidak sehat 😷' : 'Sangat tidak sehat ☠️'; return T.h('<div class="tagline">' + esc(g.name + ', ' + g.country) + '</div><div class="big">AQI ' + a + '</div><p>' + k + '</p><div class="row"><div class="stat"><small>PM2.5</small><b>' + c.pm2_5 + ' µg/m³</b></div><div class="stat"><small>PM10</small><b>' + c.pm10 + ' µg/m³</b></div></div>'); });
tool('hn', 'web', 'Berita Teknologi', 'Yang lagi ramai di Hacker News.', '📰', [], async () => rows((await J('https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=12')).hits.map(x => [x.title, nf(x.points) + ' poin · ' + nf(x.num_comments || 0) + ' komentar', safeUrl(x.url) || 'https://news.ycombinator.com/item?id=' + x.objectID])));
const rows = a => { if (!a.length) throw new Error('Nggak ada hasil'); return T.h(a.map(x => '<div class="ri' + (x[3] ? ' has' : '') + '">' + (safeUrl(x[3]) ? '<img loading="lazy" src="' + esc(x[3]) + '" alt="">' : '') + '<div>' + (safeUrl(x[2]) ? '<a href="' + esc(x[2]) + '" target="_blank" rel="noopener"><b>' + esc(x[0]) + '</b></a>' : '<b>' + esc(x[0]) + '</b>') + '<p>' + esc(x[1]) + '</p>' + (safeUrl(x[4]) ? '<audio controls preload="none" src="' + esc(x[4]) + '"></audio>' : '') + '</div></div>').join('')); };


/* ============================================================
   HIBURAN: musik, film, buku, resep
   ============================================================ */
const Q = ph => [{ k: 'v', type: 'text', label: 'Cari', ph }];
tool('lirik', 'hibur', 'Lirik Lagu', 'Cari lirik dari judul atau penyanyi.', '🎤', Q('westlife my love'), async ({ v }) => { const d = (await J('https://lrclib.net/api/search?q=' + enc(v))).find(x => x.plainLyrics); if (!d) throw new Error('Liriknya nggak ketemu, coba judul + penyanyi'); return { type: 'text', text: d.plainLyrics, note: d.trackName + ' — ' + d.artistName }; });
tool('lagu', 'hibur', 'Cari Lagu', 'Dengar cuplikan 30 detik dan cek albumnya.', '🎼', Q('Bernadya'), async ({ v }) => rows((await J('https://itunes.apple.com/search?entity=song&limit=10&country=ID&term=' + enc(v))).results.map(x => [x.trackName, x.artistName + ' · ' + x.collectionName, x.trackViewUrl, x.artworkUrl100, x.previewUrl])));
tool('radio', 'hibur', 'Radio Online', 'Putar radio Indonesia langsung di sini.', '📻', [{ k: 'v', type: 'text', label: 'Nama radio (kosong = populer)', ph: 'prambors', req: false }], async ({ v }) => rows((await J('https://de1.api.radio-browser.info/json/stations/search?countrycode=ID&is_https=true&hidebroken=true&order=clickcount&reverse=true&limit=12' + (v ? '&name=' + enc(v) : ''))).map(x => [x.name.trim(), (x.codec || '') + ' ' + (x.bitrate || '') + ' kbps', x.homepage, /^https/.test(x.favicon) ? x.favicon : '', x.url_resolved])));
tool('serial', 'hibur', 'Info Serial TV', 'Rating, genre, dan sinopsis serial.', '📺', Q('naruto'), async ({ v }) => rows((await J('https://api.tvmaze.com/search/shows?q=' + enc(v))).slice(0, 8).map(({ show: s }) => [s.name + (s.premiered ? ' (' + s.premiered.slice(0, 4) + ')' : ''), '⭐ ' + ((s.rating || {}).average || '-') + ' · ' + s.genres.join(', ') + ' — ' + strip(s.summary).slice(0, 170), s.url, (s.image || {}).medium])));
tool('buku', 'hibur', 'Cari Buku', 'Jutaan buku dari Open Library.', '📚', Q('Laskar Pelangi'), async ({ v }) => rows((await J('https://openlibrary.org/search.json?limit=10&fields=key,title,author_name,first_publish_year,cover_i&q=' + enc(v))).docs.map(x => [x.title, (x.author_name || ['?'])[0] + ' · ' + (x.first_publish_year || '-'), 'https://openlibrary.org' + x.key, x.cover_i && 'https://covers.openlibrary.org/b/id/' + x.cover_i + '-M.jpg'])));
tool('resep', 'hibur', 'Resep Masakan', 'Cari resep, atau kosongin buat ide acak.', '🍳', [{ k: 'v', type: 'text', label: 'Masakan (Inggris, boleh kosong)', ph: 'chicken', req: false }], async ({ v }) => { const m = (await J('https://www.themealdb.com/api/json/v1/1/' + (v ? 'search.php?s=' + enc(v) : 'random.php'))).meals; if (!m) throw new Error('Nggak ketemu, coba nama bahasa Inggris'); const x = m[rnd(m.length)], b = []; for (let i = 1; i <= 20; i++) if ((x['strIngredient' + i] || '').trim()) b.push(x['strMeasure' + i].trim() + ' ' + x['strIngredient' + i]); return T.h('<img class="cover" src="' + esc(x.strMealThumb) + '" alt=""><h3>' + esc(x.strMeal) + '</h3><div class="tagline">' + esc(x.strArea + ' · ' + x.strCategory) + '</div><ul>' + b.map(y => '<li>' + esc(y) + '</li>').join('') + '</ul><p style="white-space:pre-line;margin-top:12px">' + esc(x.strInstructions) + '</p>'); });
tool('pokemon', 'hibur', 'Pokédex', 'Tipe, statistik, dan gambar Pokémon.', '⚡', Q('pikachu'), async ({ v }) => { const d = await J('https://pokeapi.co/api/v2/pokemon/' + enc(v.toLowerCase())); return T.h('<img class="cover" style="max-width:220px;margin:auto" src="' + esc(d.sprites.other['official-artwork'].front_default) + '" alt=""><h3>#' + d.id + ' ' + esc(d.name) + '</h3><p>' + esc(d.types.map(t => t.type.name).join(', ')) + ' · ' + d.height / 10 + ' m · ' + d.weight / 10 + ' kg</p><div class="row">' + d.stats.map(s => '<div class="stat"><small>' + esc(s.stat.name) + '</small><b>' + s.base_stat + '</b></div>').join('') + '</div>'); });


/* ============================================================
   HITUNG (tambahan)
   ============================================================ */
const num = (k, label, ph, o) => Object.assign({ k, type: 'number', label, ph }, o);
/* parser aritmetika kecil, tanpa eval */
function calc(s) {
  const F = { sqrt: Math.sqrt, sin: x => Math.sin(x * Math.PI / 180), cos: x => Math.cos(x * Math.PI / 180), tan: x => Math.tan(x * Math.PI / 180), log: Math.log10, ln: Math.log, abs: Math.abs };
  const t = s.toLowerCase().replace(/×/g, '*').replace(/[÷:]/g, '/').replace(/,/g, '.').replace(/\*\*/g, '^').match(/\d*\.?\d+|[a-zπ]+|[-+*\/^()%]|\S/g) || []; let i = 0;
  const bad = () => { throw new Error('Rumusnya nggak kebaca di dekat "' + (t[i] || 'akhir') + '"'); };
  const atom = () => { const x = t[i++]; if (x === '(') { const v = sum(); if (t[i++] !== ')') bad(); return v; } if (/^[\d.]+$/.test(x || '')) return +x; if (x === 'pi' || x === 'π') return Math.PI; if (x === 'e') return Math.E; if (Object.hasOwn(F, x || '')) { if (t[i] !== '(') bad(); return F[x](atom()); } i--; bad(); };
  const post = () => { let v = atom(); while (t[i] === '%') { i++; v /= 100; } return v; };
  const pow = () => { const v = post(); if (t[i] === '^') { i++; return v ** un(); } return v; };
  const un = () => t[i] === '-' ? (i++, -un()) : t[i] === '+' ? (i++, un()) : pow();
  const mul = () => { let v = un(); while (t[i] === '*' || t[i] === '/') { const o = t[i++], r = un(); v = o === '*' ? v * r : v / r; } return v; };
  function sum() { let v = mul(); while (t[i] === '+' || t[i] === '-') { const o = t[i++], r = mul(); v = o === '+' ? v + r : v - r; } return v; }
  const v = sum(); if (i < t.length) bad(); if (!isFinite(v)) throw new Error('Hasilnya nggak terdefinisi'); return +v.toPrecision(14);
}
tool('kalkulator', 'data', 'Kalkulator Ilmiah', 'Ketik rumusnya: akar, pangkat, sin, log.', '🧮', [{ k: 'v', type: 'text', label: 'Rumus', ph: '(12+8)*3^2 + sqrt(144)' }], ({ v }) => T.t(v + '\n= ' + nf(calc(v), 10)), LOC);
tool('persen', 'data', 'Hitung Persen', 'X% dari Y, dan kenaikan dari X ke Y.', '💯', [num('a', 'Nilai X', '20'), num('b', 'Nilai Y', '150')], ({ a, b }) => { a = +a; b = +b; return T.t(nf(a, 4) + '% dari ' + nf(b, 4) + '  = ' + nf(a * b / 100, 4) + (b ? '\n' + nf(a, 4) + ' itu ' + nf(a / b * 100, 2) + '% dari ' + nf(b, 4) : '') + (a ? '\nDari ' + nf(a, 4) + ' ke ' + nf(b, 4) + ' = ' + (b >= a ? 'naik ' : 'turun ') + nf(Math.abs((b - a) / a * 100), 2) + '%' : '')); }, LOC);
tool('patungan', 'data', 'Bagi Tagihan', 'Patungan makan plus pajak dan servis.', '🍽️', [num('t', 'Total tagihan (Rp)', '350000'), num('n', 'Jumlah orang', '4'), num('p', 'Pajak + servis (%)', '10', { def: '10' })], ({ t, n, p }) => { t = +t; n = parseInt(n, 10); if (!(t > 0 && n > 0)) throw new Error('Cek lagi angkanya'); const x = t * (1 + (+p || 0) / 100); return T.t('Per orang : ' + rp(x / n) + '\nTotal     : ' + rp(x)); }, LOC);
tool('bbm', 'data', 'Biaya Bensin', 'Perkiraan ongkos bensin perjalanan.', '⛽', [num('j', 'Jarak (km)', '150'), num('k', 'Konsumsi (km per liter)', '40'), num('h', 'Harga per liter (Rp)', '10000')], ({ j, k, h }) => { if (!(j > 0 && k > 0 && h > 0)) throw new Error('Isi semua angkanya'); return T.t('Bensin : ' + nf(j / k, 2) + ' liter\nBiaya  : ' + rp(j / k * h) + '\nPP     : ' + rp(j / k * h * 2)); }, LOC);
tool('kalori', 'data', 'Kebutuhan Kalori', 'BMR dan kalori harian (Mifflin-St Jeor).', '🥗', [sel('g', 'Jenis kelamin', [['m', 'Laki-laki'], ['f', 'Perempuan']]), num('u', 'Umur', '20'), num('b', 'Berat (kg)', '60'), num('t', 'Tinggi (cm)', '168'), sel('a', 'Aktivitas', [['1.2', 'Jarang gerak'], ['1.375', 'Olahraga 1–3x/minggu'], ['1.55', 'Olahraga 3–5x/minggu'], ['1.725', 'Olahraga tiap hari']])], ({ g, u, b, t, a }) => { if (!(u >= 15 && b > 0 && t > 0)) throw new Error('Rumus ini buat umur 15 ke atas, dan semua angka harus diisi'); const m = 10 * b + 6.25 * t - 5 * u + (g === 'm' ? 5 : -161); return { type: 'text', text: 'BMR (istirahat) : ' + nf(m) + ' kkal\nKebutuhan harian: ' + nf(m * a) + ' kkal', note: 'Perkiraan, bukan saran medis' }; }, LOC);
tool('statistik', 'data', 'Rata-rata & Statistik', 'Mean, median, modus, dan simpangan baku.', '📈', [ta('80, 75, 90, 85', 'Angka')], ({ v }) => { const a = (v.match(/-?\d+(?:\.\d+)?/g) || []).map(Number).sort((x, y) => x - y), n = a.length; if (!n) throw new Error('Nggak ada angkanya'); const s = a.reduce((x, y) => x + y, 0), m = s / n, c = {}; a.forEach(x => c[x] = (c[x] || 0) + 1); const M = Math.max(...Object.values(c)); return T.t('Jumlah data : ' + n + '\nTotal       : ' + nf(s, 4) + '\nRata-rata   : ' + nf(m, 4) + '\nMedian      : ' + nf(n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2, 4) + '\nModus       : ' + (M > 1 ? Object.keys(c).filter(k => c[k] === M).join(', ') : 'tidak ada') + '\nMin / Maks  : ' + nf(a[0], 4) + ' / ' + nf(a[n - 1], 4) + '\nSimpangan   : ' + nf(Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / n), 4)); }, LOC);
tool('investasi', 'data', 'Bunga Majemuk', 'Simulasi nabung rutin dengan imbal hasil.', '🌱', [num('a', 'Modal awal (Rp)', '1000000'), num('m', 'Setoran per bulan (Rp)', '500000'), num('r', 'Imbal hasil per tahun (%)', '6'), num('y', 'Lama (tahun)', '5')], ({ a, m, r, y }) => { a = +a; m = +m; const n = Math.round(y * 12), i = r / 1200; if (!(n > 0 && n <= 1200)) throw new Error('Lamanya kurang tepat'); let s = a; for (let k = 0; k < n; k++) s = s * (1 + i) + m; const d = a + m * n; return { type: 'text', text: 'Nilai akhir : ' + rp(s) + '\nTotal setor : ' + rp(d) + '\nHasil bunga : ' + rp(s - d), note: 'Simulasi, bukan jaminan hasil' }; }, LOC);
tool('romawi', 'data', 'Angka Romawi', 'Angka biasa ke Romawi dan sebaliknya.', '🏛️', [{ k: 'v', type: 'text', label: 'Angka', ph: '2026 atau MMXXVI' }], ({ v }) => { const R = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']], to = n => R.reduce((s, [a, b]) => { while (n >= a) { s += b; n -= a; } return s; }, ''); if (/^\d+$/.test(v)) { if (+v < 1 || +v > 3999) throw new Error('Bisanya 1 sampai 3999'); return T.t(to(+v)); } const u = v.toUpperCase(); let n = 0, s = u; R.forEach(([a, b]) => { while (s.startsWith(b)) { n += a; s = s.slice(b.length); } }); if (s || to(n) !== u) throw new Error('Angka Romawinya nggak valid'); return T.t(String(n)); }, LOC);

/* ============================================================
   PRODUKTIF (interaktif, tersimpan di perangkat)
   ============================================================ */
const live = mount => () => ({ type: 'live', mount });
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('Penyimpanan penuh'); return false; } } };
const two = n => String(n).padStart(2, '0');
function beep() { try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, .3, .6].forEach(t => { const o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination); o.frequency.value = 880; g.gain.setValueAtTime(.2, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t + .22); o.start(a.currentTime + t); o.stop(a.currentTime + t + .24); }); } catch (e) {} if (navigator.vibrate) navigator.vibrate([150, 80, 150]); }
const every = (el, ms, fn) => { const t = setInterval(() => el.isConnected ? fn() : clearInterval(t), ms); return t; };
tool('catatan', 'produktif', 'Catatan', 'Nulis cepat, otomatis tersimpan di perangkat.', '🗒️', [], live(el => { el.innerHTML = '<textarea class="note" placeholder="Mulai nulis…"></textarea><p class="mini-note">Tersimpan otomatis di browser ini</p>'; const t = $('textarea', el); t.value = store.get('wr-note', ''); t.oninput = () => store.set('wr-note', t.value); }), LOC);
tool('todo', 'produktif', 'To-Do List', 'Daftar tugas simpel yang bisa dicentang.', '✅', [], live(el => { let a = store.get('wr-todo', []); el.innerHTML = '<form class="inrow"><input type="text" placeholder="Tugas baru…" aria-label="Tugas baru"><button class="btn solid">Tambah</button></form><div class="todo"></div>'; const L = $('.todo', el), draw = () => { store.set('wr-todo', a); L.innerHTML = a.map((x, i) => '<div class="' + (x.d ? 'done' : '') + '"><label><input type="checkbox" data-i="' + i + '"' + (x.d ? ' checked' : '') + '><span>' + esc(x.t) + '</span></label><button data-x="' + i + '" aria-label="Hapus">✕</button></div>').join('') || '<p class="mini-note">Belum ada tugas. Santai dulu.</p>'; }; $('form', el).onsubmit = e => { e.preventDefault(); const i = $('form input', el); if (i.value.trim()) { a.unshift({ t: i.value.trim(), d: 0 }); i.value = ''; draw(); } }; L.onclick = e => { const x = e.target.dataset; if (x.x !== undefined) { a.splice(+x.x, 1); draw(); } else if (x.i !== undefined) { a[+x.i].d = e.target.checked ? 1 : 0; draw(); } }; draw(); }), LOC);
const clock = (el, btns) => { el.innerHTML = '<div class="clock">00:00</div><div class="out-actions mid">' + btns.map((b, i) => '<button class="btn' + (i ? '' : ' solid') + '" data-b="' + i + '">' + b + '</button>').join('') + '</div>'; return $('.clock', el); };
tool('stopwatch', 'produktif', 'Stopwatch', 'Hitung waktu sampai seperseratus detik.', '⏱️', [], live(el => { const c = clock(el, ['Mulai', 'Reset']); let t0 = 0, acc = 0, run = false; const f = () => { const t = acc + (run ? performance.now() - t0 : 0); c.textContent = two(Math.floor(t / 60000)) + ':' + two(Math.floor(t / 1000) % 60) + '.' + two(Math.floor(t / 10) % 100); }; f(); every(el, 40, () => run && f()); el.onclick = e => { const b = e.target.dataset.b; if (b === '0') { if (run) acc += performance.now() - t0; else t0 = performance.now(); run = !run; e.target.textContent = run ? 'Jeda' : 'Lanjut'; } else if (b === '1') { run = false; acc = 0; $('[data-b="0"]', el).textContent = 'Mulai'; } f(); }; }), LOC);
const countdown = (el, min, done) => { const c = clock(el, ['Mulai', 'Reset']); let left = min * 60000, end = 0; const f = () => { const s = Math.ceil(Math.max(0, end ? end - Date.now() : left) / 1000); c.textContent = (s >= 3600 ? two(Math.floor(s / 3600)) + ':' : '') + two(Math.floor(s / 60) % 60) + ':' + two(s % 60); if (end && s <= 0) { end = 0; left = min * 60000; $('[data-b="0"]', el).textContent = 'Ulangi'; c.classList.add('ring'); beep(); toast(done); } }; f(); every(el, 200, f); el.onclick = e => { const b = e.target.dataset.b; if (!b) return; c.classList.remove('ring'); if (b === '0') { if (end) { left = end - Date.now(); end = 0; } else end = Date.now() + left; e.target.textContent = end ? 'Jeda' : 'Lanjut'; } else { end = 0; left = min * 60000; $('[data-b="0"]', el).textContent = 'Mulai'; } f(); }; };
tool('timer', 'produktif', 'Timer', 'Hitung mundur, bunyi kalau selesai.', '⏲️', [num('n', 'Menit', '5', { def: '5' })], ({ n }) => { n = parseFloat(n); if (!(n > 0 && n <= 1440)) throw new Error('Isi 1 sampai 1440 menit'); return { type: 'live', mount: el => countdown(el, n, 'Waktunya habis!') }; }, LOC);
tool('pomodoro', 'produktif', 'Pomodoro', 'Fokus 25 menit, istirahat 5 menit.', '🍅', [sel('n', 'Sesi', [['25', 'Fokus 25 menit'], ['50', 'Fokus 50 menit'], ['5', 'Istirahat 5 menit'], ['15', 'Istirahat 15 menit']])], ({ n }) => ({ type: 'live', mount: el => countdown(el, +n, +n > 20 ? 'Sesi selesai, istirahat dulu!' : 'Istirahat selesai, lanjut!') }), LOC);
tool('jamdunia', 'produktif', 'Jam Dunia', 'Waktu sekarang di kota-kota besar.', '🌍', [], live(el => { const Z = [['Jakarta', 'Asia/Jakarta'], ['Makassar', 'Asia/Makassar'], ['Jayapura', 'Asia/Jayapura'], ['Mekkah', 'Asia/Riyadh'], ['Tokyo', 'Asia/Tokyo'], ['London', 'Europe/London'], ['New York', 'America/New_York'], ['Los Angeles', 'America/Los_Angeles']], f = () => el.innerHTML = '<div class="row">' + Z.map(z => '<div class="stat"><small>' + z[0] + '</small><b>' + new Date().toLocaleTimeString('id-ID', { timeZone: z[1], hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '</b></div>').join('') + '</div>'; f(); every(el, 1000, f); }), LOC);
tool('libur', 'produktif', 'Hari Libur Nasional', 'Tanggal merah Indonesia per tahun.', '🏖️', [num('y', 'Tahun', '', { def: String(new Date().getFullYear()) })], async ({ y }) => rows((await J('https://date.nager.at/api/v3/PublicHolidays/' + enc(y) + '/ID')).map(x => [x.localName, new Date(x.date + 'T00:00').toLocaleDateString('id-ID', { dateStyle: 'full' })])));
tool('mundur', 'produktif', 'Hitung Mundur Tanggal', 'Berapa lama lagi ke hari penting lu.', '🎉', [{ k: 'd', type: 'date', label: 'Tanggal' }], ({ d }) => { const t = new Date(d + 'T00:00'); if (isNaN(t)) throw new Error('Pilih tanggalnya'); return { type: 'live', mount: el => { const f = () => { const x = t - Date.now(), s = Math.floor(Math.abs(x) / 1000); el.innerHTML = '<p class="mini-note">' + (x < 0 ? 'Sudah lewat' : 'Tinggal') + '</p><div class="row">' + [[Math.floor(s / 86400), 'hari'], [Math.floor(s / 3600) % 24, 'jam'], [Math.floor(s / 60) % 60, 'menit'], [s % 60, 'detik']].map(y => '<div class="stat"><small>' + y[1] + '</small><b class="n">' + y[0] + '</b></div>').join('') + '</div>'; }; f(); every(el, 1000, f); } }; }, LOC);


/* ============================================================
   SERU + AI (tambahan)
   ============================================================ */
tool('undian', 'seru', 'Undian Nama', 'Pilih pemenang giveaway secara acak.', '🎁', [ta('Satu nama per baris…', 'Peserta'), num('n', 'Jumlah pemenang', '1', { def: '1' })], ({ v, n }) => { const a = [...new Set(v.split(/\n|,/).map(x => x.trim()).filter(Boolean))]; if (a.length < 2) throw new Error('Minimal dua peserta'); const w = shuffle([...a]).slice(0, Math.max(1, Math.min(a.length, +n || 1))); return { type: 'live', mount: el => { el.innerHTML = '<div class="clock win"></div>'; const c = $('.clock', el); let i = 0; const t = setInterval(() => { if (!el.isConnected) return clearInterval(t); c.textContent = a[rnd(a.length)]; if (++i > 16) { clearInterval(t); c.innerHTML = w.map(x => '🏆 ' + esc(x)).join('<br>'); c.classList.add('ring'); } }, 80); } }; }, LOC);
tool('dadu', 'seru', 'Lempar Dadu', 'Satu sampai enam dadu sekaligus.', '🎲', [num('n', 'Jumlah dadu', '2', { def: '2' })], ({ n }) => { const a = Array.from({ length: Math.max(1, Math.min(6, +n || 1)) }, () => rnd(6)); return T.h('<div class="dice">' + a.map(x => '<span>' + '⚀⚁⚂⚃⚄⚅'[x] + '</span>').join('') + '</div><p style="text-align:center">Total: <b>' + a.reduce((s, x) => s + x + 1, 0) + '</b></p>'); }, LOC);
tool('koin', 'seru', 'Lempar Koin', 'Angka atau gambar? Biar koin yang mutusin.', '🪙', [], () => { const r = rnd(2); return T.h('<div class="dice"><span>' + (r ? '◈' : '◉') + '</span></div><h3 style="text-align:center">' + (r ? 'Gambar' : 'Angka') + '</h3>'); }, LOC);
tool('acak', 'seru', 'Angka Acak', 'Angka random di rentang yang lu mau.', '🔢', [num('a', 'Dari', '1', { def: '1' }), num('b', 'Sampai', '100', { def: '100' })], ({ a, b }) => { a = Math.ceil(+a); b = Math.floor(+b); if (!(b >= a)) throw new Error('Rentangnya kebalik'); return T.h('<div class="clock ring">' + nf(a + rnd(b - a + 1)) + '</div>'); }, LOC);
tool('bantupilih', 'seru', 'Bantu Pilih', 'Bingung? Tulis pilihannya, dipilihin.', '🤔', [ta('Nasi goreng\nMie ayam\nSeblak', 'Pilihan')], ({ v }) => { const a = v.split(/\n|,/).map(x => x.trim()).filter(Boolean); if (a.length < 2) throw new Error('Minimal dua pilihan'); return T.h('<div class="clock win ring">' + esc(a[rnd(a.length)]) + '</div>'); }, LOC);
const aiStyle = (id, name, desc, icon, ph, style, w = 768, h = 768) => tool(id, 'ai', name, desc, icon, [ta(ph)], ({ v }) => ({ type: 'image', url: 'https://image.pollinations.ai/prompt/' + enc(v + ', ' + style) + '?width=' + w + '&height=' + h + '&nologo=true&seed=' + rnd(), caption: 'Pollinations · tunggu 5–20 detik' }));
aiStyle('ailogo', 'Logo AI', 'Ide logo minimalis buat brand lu.', '💠', 'kedai kopi bernama Senja', 'minimalist flat vector logo, centered, plain white background');
aiStyle('aianime', 'Anime AI', 'Karakter atau adegan gaya anime.', '🌸', 'cewek berambut pendek di stasiun saat hujan', 'high quality anime illustration, detailed, soft lighting', 768, 1024);
aiStyle('aistiker', 'Stiker AI', 'Gambar lucu gaya stiker.', '🐣', 'kucing oren lagi ngopi', 'cute die-cut sticker, thick white border, flat colors, plain background');


tool('bmi', 'data', 'BMI', 'Indeks Massa Tubuh dan kategorinya.', '⚖️', [num('bb', 'Berat (kg)', '60'), num('tb', 'Tinggi (cm)', '170')], ({ bb, tb }) => {
  tb = +tb; if (!(tb > 50 && tb < 250)) throw new Error('Tinggi harus 50–250 cm');
  const bmi = +bb / Math.pow(tb / 100, 2);
  const k = bmi < 18.5 ? 'Kurus' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Gemuk' : 'Obesitas';
  return T.h('<div class="clock ring">' + bmi.toFixed(1) + '</div><p style="text-align:center">' + k + '</p><div class="out-note">BMI = berat (kg) / tinggi (m)²</div>');
}, LOC);

tool('kalori', 'data', 'Kalkulator Kalori', 'Perkiraan kebutuhan kalori harian (Mifflin-St Jeor).', '🔥', [num('bb', 'Berat (kg)', '60'), num('tb', 'Tinggi (cm)', '170'), num('u', 'Umur', '25'), sel('jk', 'Jenis kelamin', [['L', 'Laki-laki'], ['P', 'Perempuan']]), sel('a', 'Aktivitas', [['1.2', 'Jarang'], ['1.375', 'Ringan'], ['1.55', 'Sedang'], ['1.725', 'Berat'], ['1.9', 'Sangat berat']])], ({ bb, tb, u, jk, a }) => {
  bb = +bb; tb = +tb; u = +u; a = +a;
  if (!(bb > 20 && bb < 400 && tb > 50 && tb < 250 && u > 5 && u < 120)) throw new Error('Periksa berat/tinggi/umur');
  let bmr = jk === 'P' ? 10 * bb + 6.25 * tb - 5 * u - 161 : 10 * bb + 6.25 * tb - 5 * u + 5;
  const tdee = Math.round(bmr * a);
  return T.h('<div class="clock ring">' + tdee.toLocaleString('id-ID') + ' kcal</div><p style="text-align:center">per hari</p><div class="out-note">BMR: ' + Math.round(bmr).toLocaleString('id-ID') + ' kcal</div>');
}, LOC);

tool('diskon', 'data', 'Hitung Diskon', 'Harga akhir dan tabungan kalau ada diskon.', '🏷️', [num('h', 'Harga (Rp)', '100000'), num('p', 'Diskon (%)', '20')], ({ h, p }) => {
  h = +h; p = +p; if (!(h >= 0 && p >= 0 && p <= 100)) throw new Error('Cek harga dan diskon (0–100)');
  const pot = h * p / 100; return T.h('<div class="clock ring">Rp ' + Math.round(h - pot).toLocaleString('id-ID') + '</div><p style="text-align:center">tabungan Rp ' + Math.round(pot).toLocaleString('id-ID') + '</p>');
}, LOC);

tool('tip', 'data', 'Hitung Tip & Split', 'Total tip dan pembagian per orang.', '🧾', [num('b', 'Tagihan (Rp)', '250000'), num('p', 'Tip (%)', '10'), num('o', 'Jumlah orang', '4')], ({ b, p, o }) => {
  b = +b; p = +p; o = +o; if (!(b >= 0 && p >= 0 && o >= 1 && o <= 100)) throw new Error('Cek angka');
  const total = b + b * p / 100; return T.h('<div class="clock ring">Rp ' + Math.round(total / o).toLocaleString('id-ID') + '</div><p style="text-align:center">per orang · total Rp ' + Math.round(total).toLocaleString('id-ID') + '</p>');
}, LOC);

tool('suhu', 'data', 'Konversi Suhu', 'Celsius, Fahrenheit, dan Kelvin.', '🌡️', [num('v', 'Nilai', '25'), sel('d', 'Dari', [['C', 'Celsius'], ['F', 'Fahrenheit'], ['K', 'Kelvin']]), sel('k', 'Ke', [['C', 'Celsius'], ['F', 'Fahrenheit'], ['K', 'Kelvin']])], ({ v, d, k }) => {
  let c = +v;
  if (d === 'F') c = (c - 32) * 5 / 9;
  else if (d === 'K') c = c - 273.15;
  let out = c;
  if (k === 'F') out = c * 9 / 5 + 32;
  else if (k === 'K') out = c + 273.15;
  return T.h('<div class="clock ring">' + (Math.round(out * 10) / 10) + '°' + k + '</div>');
}, LOC);

tool('paswwod', 'dev', 'Generate Password', 'Password acak kuat dari karakter aman.', '🔑', [num('n', 'Panjang', '16', { def: '16' })], ({ n }) => {
  n = Math.max(8, Math.min(64, Math.floor(+n || 16)));
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+';
  const bytes = new Uint8Array(n); crypto.getRandomValues(bytes);
  let s = ''; for (let i = 0; i < n; i++) s += chars[bytes[i] % chars.length];
  return T.h('<div class="clock win" style="word-break:break-all">' + esc(s) + '</div>');
}, LOC);

tool('uuid', 'dev', 'Generate UUID', 'UUID v4 baru untuk ID atau token.', '🆔', [], () => T.h('<div class="clock win">' + crypto.randomUUID() + '</div>'), LOC);

tool('timestamp', 'produktif', 'Waktu & Timestamp', 'ISO, epoch, dan format lokal sekarang.', '🕒', [], () => {
  const d = new Date(); const iso = d.toISOString();
  return T.h('<div class="clock">' + d.toLocaleTimeString('id-ID') + '</div><p class="mini-note">' + d.toLocaleDateString('id-ID', { dateStyle: 'full' }) + '</p><pre class="out-text" style="max-height:180px">ISO: ' + iso + '\nEpoch: ' + d.getTime() + '\nUTC: ' + d.toUTCString() + '</pre>');
}, LOC);

tool('konversi', 'data', 'Konversi Ukuran', 'Panjang, berat, dan suhu sederhana.', '📐', [num('v', 'Nilai', '1'), sel('d', 'Dari', [['cm', 'cm'], ['m', 'm'], ['kg', 'kg'], ['g', 'g'], ['C', 'Celsius'], ['F', 'Fahrenheit']]), sel('k', 'Ke', [['m', 'm'], ['cm', 'cm'], ['kg', 'kg'], ['g', 'g'], ['C', 'Celsius'], ['F', 'Fahrenheit']])], ({ v, d, k }) => {
  v = +v; if (!isFinite(v)) throw new Error('Nilai tidak valid');
  let x = v;
  if (d === 'cm' && k === 'm') x = v / 100;
  else if (d === 'm' && k === 'cm') x = v * 100;
  else if (d === 'kg' && k === 'g') x = v * 1000;
  else if (d === 'g' && k === 'kg') x = v / 1000;
  else if ((d === 'C' && k === 'F') || (d === 'F' && k === 'C')) {
    const c = d === 'C' ? v : (v - 32) * 5 / 9;
    x = k === 'C' ? c : c * 9 / 5 + 32;
  } else if (d === k) x = v;
  else throw new Error('Kombinasi ini belum didukung');
  return T.h('<div class="clock ring">' + (Math.round(x * 100) / 100) + ' ' + k + '</div>');
}, LOC);

/* ============================================================
   Whor'Rives v3 — UI layer (profil ala sosmed + tool drawer)
   tools.js = registry & helper. app.js = tampilan & interaksi.
   ============================================================ */
const OWNER_EMAIL = 'gediken04@gmail.com';
function toast(msg, kind) {
  const host = document.getElementById('toasts'); if (!host) return;
  const k = kind || 'ok';
  const el = document.createElement('div');
  el.className = 'toast ' + k;
  el.innerHTML = '<i>' + (k === 'err' ? '!' : k === 'warn' ? '△' : '✓') + '</i><span>' + esc(msg) + '</span>';
  host.appendChild(el);
  requestAnimationFrame(() => el.classList.add('in'));
  setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 280); }, 2600);
  while (host.children.length > 4) host.firstChild.remove();
}
(() => {
const SKEY = 'wr-settings', PKEY = 'wr-profile', BKEY = 'wr-feedback', RKEY = 'wr-recent';
const DEFS = { theme: 'system', accent: '#c9f74a', density: 'comfort', motion: true };
const DEFP = { name: 'Tamu', handle: 'tamu', bio: '', av: '', cover: '', xp: 0, streak: 0, last: '', runs: 0, favs: [], pins: ['aiimg', 'cuaca', 'tiktok', 'base64'], posts: [], acts: [], joined: Date.now() };
const ACCENTS = ['#c9f74a', '#8b7bff', '#38bdf8', '#fbbf24', '#f472b6', '#fb923c'];
const POP = ['aiimg', 'tiktok', 'cuaca', 'resize', 'base64', 'qr', 'tts', 'gempa', 'resep', 'pokemon', 'trivia', 'uuid', 'zakat', 'bmi', 'stopwatch', 'terjemah', 'img2pdf', 'kurs', 'hentikan'];
const PICK = ['aiimg', 'tiktok', 'resize', 'qr', 'tts', 'cuaca', 'zakat', 'bmi', 'uuid', 'terjemah', 'stopwatch', 'img2pdf', 'catatan', 'todo'];
const DAYS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
let S = Object.assign({}, DEFS, read(SKEY, {}));
let P = Object.assign({}, DEFP, read(PKEY, {}));
S.motion = S.motion !== false;
['favs', 'pins', 'posts', 'acts'].forEach(k => { if (!Array.isArray(P[k])) P[k] = DEFP[k].slice(); });
const state = { view: 'tools', cat: 'all', mode: 'all', q: '', limit: 24, ptab: 'pins' };
let cur = null, editing = false, sessionUser = null;

const pad = n => String(n).padStart(2, '0');
const dayStr = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const dayShift = n => { const d = new Date(); d.setDate(d.getDate() + n); return dayStr(d); };
const initialOf = p => ((p.name || 'T').trim().charAt(0) || 'T').toUpperCase();

function parseHexLocal(h) {
  h = String(h || '#c9f74a').replace('#', '');
  if (h.length === 3) h = h.split('').map(x => x + x).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function shade(h, f) { const [r, g, b] = parseHexLocal(h); const m = x => Math.max(0, Math.min(255, Math.round(x + (f < 0 ? x * f : (255 - x) * f)))); return '#' + [m(r), m(g), m(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
function lumOf(h) { const [r, g, b] = parseHexLocal(h).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; }

function saveS() { write(SKEY, S); }
function saveP() { write(PKEY, P); }

function applyLook() {
  const sysLight = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches;
  const t = S.theme === 'system' ? (sysLight ? 'light' : 'dark') : S.theme;
  const root = document.documentElement;
  root.dataset.theme = t;
  root.dataset.density = S.density;
  root.dataset.motion = S.motion ? '1' : '0';
  const acc = t === 'light' ? shade(S.accent, -.22) : S.accent;
  root.style.setProperty('--acc', acc);
  root.style.setProperty('--acc-fg', lumOf(acc) > .5 ? '#0a0b10' : '#ffffff');
  const tb = $('#themeBtn'); if (tb) tb.textContent = t === 'dark' ? '☾' : '☀';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = t === 'dark' ? '#0b0c10' : '#f3f1ea';
}
function toggleTheme() {
  const sysLight = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches;
  const now = S.theme === 'system' ? (sysLight ? 'light' : 'dark') : S.theme;
  S.theme = now === 'dark' ? 'light' : 'dark';
  saveS(); applyLook(); syncSettingUI();
  toast(S.theme === 'dark' ? 'Tema gelap nyala' : 'Tema terang nyala');
}

/* ---------- level / xp / streak ---------- */
function lvlInfo(xp) {
  let l = 1, rem = Math.max(0, xp || 0), need = 90;
  while (rem >= need && l < 60) { rem -= need; l++; need = Math.round(need * 1.12); }
  return { l, rem, need, pct: Math.max(0, Math.min(100, Math.round(rem / need * 100))) };
}
const rankOf = l => l < 5 ? 'Pemula' : l < 10 ? 'Rajin' : l < 18 ? 'Ahli' : l < 28 ? 'Jagoan' : l < 40 ? 'Master' : 'Legenda';
function touchStreak() {
  const today = dayStr();
  if (P.last === today) return false;
  P.streak = P.last === dayShift(-1) ? (P.streak || 0) + 1 : 1;
  P.last = today;
  return true;
}
function checkStreak() {
  if (!P.last) return;
  if (P.last !== dayStr() && P.last !== dayShift(-1) && P.streak) { P.streak = 0; saveP(); }
}
function logAct(text, icon) {
  P.acts.unshift({ t: Date.now(), text, icon: icon || '⚡' });
  if (P.acts.length > 40) P.acts.length = 40;
}
function grantXP(n, label) {
  const hadB = BADGES.filter(b => b.t(P)).map(b => b.id);
  P.xp = (P.xp || 0) + n;
  P.runs = (P.runs || 0) + 1;
  touchStreak();
  const before = lvlInfo(P.xp - n).l, after = lvlInfo(P.xp).l;
  logAct(label || 'Jalanin tool', '⚡');
  saveP(); renderUser(); renderProfile();
  if (after > before) { toast('Naik level! Sekarang Lv ' + after + ' · ' + rankOf(after), 'ok'); }
  BADGES.filter(b => !hadB.includes(b.id) && b.t(P)).forEach((b, i) => setTimeout(() => toast('Lencana baru kebuka: ' + b.ic + ' ' + b.n, 'ok'), 800 + i * 900));
}

/* ---------- user chrome ---------- */
function paintAv(el, p) {
  if (!el) return;
  el.innerHTML = p.av ? '<img src="' + esc(p.av) + '" alt="avatar">' : esc(initialOf(p));
}
function renderUser() {
  const L = lvlInfo(P.xp);
  $('#pcName').textContent = P.name || 'Tamu';
  $('#pcHandle').textContent = '@' + (P.handle || 'tamu') + ' · Lv ' + L.l;
  $('#pcBar').style.width = L.pct + '%';
  $('#pcLv').textContent = 'Lv ' + L.l;
  $('#pcFlame').textContent = String(P.streak || 0);
  paintAv($('#pcAv'), P); paintAv($('#pcAvM'), P);
  const hFav = $('#hFav'); if (hFav) hFav.textContent = P.favs.length;
  const hStreak = $('#hStreak'); if (hStreak) hStreak.textContent = String(P.streak || 0);
  if (cur) { const f = $('#drFav'), pn = $('#drPin'); if (f) f.textContent = P.favs.includes(cur.id) ? '★' : '☆'; if (pn) pn.textContent = P.pins.includes(cur.id) ? '⊙' : '◇'; }
}

/* ---------- sidebar + stories ---------- */
function buildCats() {
  const counts = { all: TOOLS.length };
  TOOLS.forEach(t => { counts[t.cat] = (counts[t.cat] || 0) + 1; });
  $('#cats').innerHTML = CATS.map(c =>
    '<button class="cat' + (state.cat === c.id ? ' on' : '') + '" type="button" data-cat="' + c.id + '"><i>' + esc(c.icon) + '</i><span>' + esc(c.name) + '</span><b>' + (counts[c.id] || 0) + '</b></button>'
  ).join('');
}
function renderStories() {
  const L = lvlInfo(P.xp);
  const items = [
    { k: 'me', lbl: 'Lu', ic: P.av ? '<img src="' + esc(P.av) + '" alt="">' : esc(initialOf(P)), on: false, cls: 'me' },
    { k: 'mode:pop', lbl: 'Populer', ic: '▲', on: state.mode === 'pop' },
    { k: 'mode:pick', lbl: 'Pilihan', ic: '✦', on: state.mode === 'pick' },
    { k: 'mode:fav', lbl: 'Favorit', ic: '★', on: state.mode === 'fav' }
  ].concat(CATS.filter(c => c.id !== 'all').map(c => ({ k: 'cat:' + c.id, lbl: c.name, ic: c.icon, on: state.cat === c.id && state.mode === 'all' })));
  $('#stories').innerHTML = items.map(it =>
    '<button class="story' + (it.on ? ' on' : '') + (it.cls ? ' ' + it.cls : '') + '" type="button" data-story="' + it.k + '"><span class="st-ring"><span class="st-av">' + it.ic + '</span>' + (it.k === 'me' ? '<i class="st-plus">Lv ' + L.l + '</i>' : '') + '</span><span class="st-lbl">' + esc(it.lbl) + '</span></button>'
  ).join('');
}

/* ---------- grid ---------- */
function filtered() {
  let list = TOOLS.slice();
  if (state.mode === 'fav') list = list.filter(t => P.favs.includes(t.id));
  else if (state.mode === 'pop') { const idx = id => { const i = POP.indexOf(id); return i < 0 ? 99 : i; }; list.sort((a, b) => idx(a.id) - idx(b.id)); }
  else if (state.mode === 'pick') list = PICK.map(id => TOOLS.find(t => t.id === id)).filter(Boolean);
  if (state.cat !== 'all') list = list.filter(t => t.cat === state.cat);
  const q = state.q.trim().toLowerCase();
  if (q) list = list.filter(t => (t.name + ' ' + t.desc + ' ' + catName(t.cat) + ' ' + t.id).toLowerCase().includes(q));
  return list;
}
function callFieldsSample(fd) {
  if (fd.type === 'number') return Number(fd.def) || 10;
  if (fd.type === 'select') { if (fd.opts === 'voices') return '0'; return (Array.isArray(fd.opts) && fd.opts[0]) ? fd.opts[0][0] : ''; }
  if (fd.type === 'image') return '[file-gambar]';
  if (fd.def) return fd.def;
  return '';
}
function callSnippet(t) {
  const fs = (t.fields || []).filter(f => f.type !== 'image' && f.type !== 'file');
  if (!fs.length) return 'await WR.call(' + JSON.stringify(t.id) + ')';
  const parts = fs.map(f => {
    const v = callFieldsSample(f);
    return JSON.stringify(f.k) + ': ' + JSON.stringify(v);
  });
  return 'await WR.call(' + JSON.stringify(t.id) + ', { ' + parts.join(', ') + ' })';
}
function callBlock(t) {
  const fs = (t.fields || []).filter(f => f.type !== 'image' && f.type !== 'file');
  if (!fs.length) return '// Pemanggilan ' + t.name + '\nconst hasil = await WR.call(' + JSON.stringify(t.id) + ');\nconsole.log(hasil);';
  const lines = fs.map(f => {
    const v = callFieldsSample(f);
    return '  ' + JSON.stringify(f.k) + ': ' + JSON.stringify(v) + (f.label ? '  // ' + f.label : (f.ph ? '  // ' + f.ph : ''));
  });
  return '// Pemanggilan ' + t.name + '\nconst hasil = await WR.call(' + JSON.stringify(t.id) + ', {\n' + lines.join(',\n') + '\n});\nconsole.log(hasil);';
}
function cardCallHTML(t) {
  return '<div class="card-call">' +
    '<button class="call-toggle" type="button" data-call-toggle="' + t.id + '" aria-expanded="false"><span>Pemanggilan</span><i>+</i></button>' +
    '<div class="call-body"><button class="call-copy" type="button" data-call-copy="' + t.id + '">Salin</button><pre class="call-code">' + esc(callSnippet(t)) + '</pre></div>' +
    '</div>';
}
function drCallHTML(t) {
  return '<div class="dc-head"><span>Pemanggilan tool</span><button class="dc-copy" type="button" data-dr-copy="' + t.id + '">Salin kode</button></div>' +
    '<pre class="dc-code">' + esc(callBlock(t)) + '</pre>' +
    '<small class="dc-note">Buka Console browser, tempel kode ini, lalu Enter. Atau pakai form di bawah buat jalanin langsung.</small>';
}
window.WR = {
  tools: function () { return TOOLS.map(t => ({ id: t.id, name: t.name, desc: t.desc, cat: t.cat, local: !!t.local, fields: t.fields || [] })); },
  call: async function (id, input) {
    const t = TOOLS.find(x => x.id === id);
    if (!t) throw new Error('Tool tidak ditemukan: ' + id);
    return await t.run(input || {}, t);
  },
  open: function (id) { if (typeof openTool === 'function') openTool(id); },
  docs: function () { return fetch('/api/docs').then(r => r.json()); },
  api: function (path, opt) { return fetch(path, opt).then(r => r.json()); }
};
function cardHTML(t) {
  const fav = P.favs.includes(t.id);
  return '<article class="card" data-id="' + t.id + '" tabindex="0" role="button" aria-label="' + esc(t.name) + '">' +
    '<div class="card-top"><span class="card-ic">' + icOf(t) + '</span><button class="card-fav' + (fav ? ' on' : '') + '" type="button" data-fav="' + t.id + '" aria-label="Favorit" title="Favorit">' + (fav ? '★' : '☆') + '</button></div>' +
    '<h3>' + esc(t.name) + '</h3><p>' + esc(t.desc) + '</p>' +
    cardCallHTML(t) +
    '<div class="card-foot"><span class="tag">' + esc(catName(t.cat)) + '</span>' + (t.local ? '<span class="tag loc">offline</span>' : '') + '<span class="go">Jalankan →</span></div></article>';
}
function renderGrid() {
  const list = filtered();
  const show = list.slice(0, state.limit);
  $('#grid').innerHTML = show.map(cardHTML).join('');
  $('#count').textContent = nf(list.length) + ' tool';
  $('#empty').hidden = list.length > 0;
  $('#grid').style.display = list.length ? '' : 'none';
  const lm = $('#loadMore');
  lm.hidden = list.length <= state.limit;
  lm.textContent = 'Tampilkan ' + Math.min(24, list.length - state.limit) + ' lagi ↓ (' + (list.length - state.limit) + ')';
  $$('#modeChips .chip').forEach(c => c.classList.toggle('on', c.dataset.mode === state.mode));
  buildCats(); renderStories(); renderUser();
}
function renderRecent() {
  const wrap = $('#recentWrap'), row = $('#recentRow'); if (!wrap || !row) return;
  const ids = read(RKEY, []).filter(id => TOOLS.some(t => t.id === id)).slice(0, 8);
  if (!ids.length) { wrap.hidden = true; row.innerHTML = ''; return; }
  wrap.hidden = false;
  row.innerHTML = ids.map(id => { const t = TOOLS.find(x => x.id === id); return '<button class="r-chip" type="button" data-open="' + t.id + '"><span class="r-ic">' + icOf(t) + '</span><b>' + esc(t.name) + '</b></button>'; }).join('');
}
function renderWeek() {
  const host = $('#pfWeek'); if (!host) return;
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push({ key: dayStr(d), lbl: 'SMTWKJ S'[d.getDay()], n: 0 }); }
  (P.acts || []).forEach(a => { const d = dayStr(new Date(a.t)); const f = days.find(x => x.key === d); if (f) f.n++; });
  const mx = Math.max(1, ...days.map(d => d.n)), tot = days.reduce((s, d) => s + d.n, 0);
  const dayRows = days.slice().reverse().map(d => '<div class="pf-day-row"><span>' + d.key + '</span><i><b style="width:' + Math.max(4, Math.round(d.n / mx * 100)) + '%"></b></i><em>' + d.n + ' aksi</em></div>').join('');
  host.innerHTML = '<div class="week-head"><span>↗ Aktivitas 7 hari</span><small>' + nf(tot) + ' aksi</small></div><div class="week-row">' +
    days.map((d, i) => '<div class="wd' + (i === 6 ? ' today' : '') + '" title="' + d.n + ' aksi"><i style="height:' + Math.max(6, Math.round(d.n / mx * 100)) + '%"></i><span>' + d.lbl + '</span></div>').join('') + '</div>' +
    '<div class="pf-peek"><div class="pf-peek-in"><div class="pf-day-list">' + dayRows + '</div></div></div>' +
    '<button class="pf-more" type="button" data-pf-more aria-expanded="false"><span>Rincian harian</span><b>▾</b></button>';
}
function toggleFav(id) {
  const i = P.favs.indexOf(id);
  if (i < 0) { P.favs.push(id); toast('Masuk favorit ★'); } else { P.favs.splice(i, 1); toast('Dilepas dari favorit'); }
  saveP();
  const t = TOOLS.find(x => x.id === id);
  if (t && i < 0) logAct('Favoritin ' + t.name, '★');
  saveP();
  if (state.mode === 'fav' && i >= 0) renderGrid();
  else { $$('[data-fav="' + id + '"]').forEach(b => { b.textContent = i < 0 ? '★' : '☆'; b.classList.toggle('on', i < 0); }); renderUser(); renderProfile(); }
}
function togglePin(id) {
  const i = P.pins.indexOf(id);
  if (i < 0) { P.pins.unshift(id); toast('Disematkan ke profil'); } else { P.pins.splice(i, 1); toast('Dilepas dari sematan'); }
  saveP(); renderUser(); renderProfile(); renderStories();
}

/* ---------- drawer ---------- */
const drawer = $('#drawer'), scrim = $('#scrim'), drForm = $('#drForm'), drOut = $('#drOut'), drRun = $('#drRun');
function fieldsHTML(t) {
  const fields = (t.fields && t.fields.length) ? t.fields : ((t.type === 'live' || t.live) ? [] : [{ k: 'v', type: 'textarea', ph: 'Tulis di sini…' }]);
  if (!fields.length) return '';
  return fields.map(fd => {
    const label = fd.label ? '<span>' + esc(fd.label) + '</span>' : '';
    if (fd.type === 'textarea') return '<label class="fld">' + label + '<textarea data-k="' + fd.k + '" rows="' + (fd.rows || 4) + '" placeholder="' + esc(fd.ph || '') + '">' + esc(fd.def || '') + '</textarea></label>';
    if (fd.type === 'select') { const oo = fd.opts === 'voices' ? ((ttsVoices && ttsVoices.length) ? ttsVoices.map((v, i) => [String(i), v.name + ' · ' + v.lang]) : [['', 'Suara default browser']]) : fd.opts; return '<label class="fld">' + label + '<select data-k="' + fd.k + '">' + oo.map(o => '<option value="' + esc(o[0]) + '"' + (o[0] === fd.def ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></label>'; }
    if (fd.type === 'image') return '<label class="fld">' + label + '<div class="drop" data-k="' + fd.k + '" tabindex="0" role="button"><input type="file" accept="image/*" hidden><div class="drop-in"><b>Pilih gambar</b><small>atau tarik ke sini · JPG/PNG/WebP</small></div></div></label>';
    return '<label class="fld">' + label + '<input data-k="' + fd.k + '" type="' + (fd.type || 'text') + '" value="' + esc(fd.def || '') + '" placeholder="' + esc(fd.ph || '') + '" autocomplete="off" spellcheck="false"></label>';
  }).join('');
}
function bindFields() {
  $$('.drop', drForm).forEach(d => {
    const inp = $('input[type=file]', d);
    const set = file => {
      if (!file) return;
      if (!file.type.startsWith('image/')) { toast('File harus gambar', 'err'); return; }
      d._file = file; d.classList.add('has');
      const rd = new FileReader();
      rd.onload = () => { d.querySelector('.drop-in').innerHTML = '<img src="' + rd.result + '" alt=""><div class="fname">' + esc(file.name) + ' · ' + bytes(file.size) + '</div>'; };
      rd.readAsDataURL(file);
    };
    d.addEventListener('click', () => inp.click());
    d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } });
    inp.addEventListener('change', () => set(inp.files[0]));
    d.addEventListener('dragover', e => { e.preventDefault(); d.classList.add('over'); });
    d.addEventListener('dragleave', () => d.classList.remove('over'));
    d.addEventListener('drop', e => { e.preventDefault(); d.classList.remove('over'); set(e.dataTransfer.files[0]); });
  });
}
function openTool(id) {
  const t = TOOLS.find(x => x.id === id); if (!t) return;
  cur = t;
  $('#drIcon').textContent = icOf(t);
  $('#drCat').textContent = catName(t.cat) + ' · ' + (t.local ? 'jalan di browser' : 'online');
  $('#drTitle').textContent = t.name;
  $('#drDesc').textContent = t.desc;
  const dc = $('#drCall'); if (dc) dc.innerHTML = drCallHTML(t);
  drForm.innerHTML = fieldsHTML(t);
  drOut.innerHTML = '';
  drRun.hidden = !drForm.innerHTML && !t.live;
  drRun.disabled = false;
  drRun.innerHTML = 'Jalankan <kbd>Ctrl ↵</kbd>';
  bindFields();
  const rels = TOOLS.filter(x => x.cat === t.cat && x.id !== t.id).slice(0, 8);
  const relBox = $('#drRel');
  if (relBox) relBox.innerHTML = rels.length ? '<span class="rel-lbl">Tool sejenis</span><div class="rel-row">' + rels.map(x => '<button class="rel-chip" type="button" data-rel="' + x.id + '"><i>' + icOf(x) + '</i>' + esc(x.name) + '</button>').join('') + '</div>' : '';
  renderUser();
  drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
  scrim.classList.add('show'); document.body.classList.add('dr-open');
  const sc = drawer.querySelector('.dr-scroll'); if (sc) sc.scrollTop = 0;
  const rec = read(RKEY, []).filter(x => x !== t.id); rec.unshift(t.id);
  write(RKEY, rec.slice(0, 14));
  renderRecent();
  try { history.replaceState(null, '', '#t=' + t.id); } catch (e) {}
  setTimeout(() => {
    const el = drForm.querySelector('textarea,input:not([type=file]),select');
    if (el) el.focus({ preventScroll: true });
    else { const r = drRun; if (r && !r.hidden) setTimeout(() => execute(), 200); }
  }, 280);
}
function closeTool() {
  drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true');
  scrim.classList.remove('show'); document.body.classList.remove('dr-open');
  cur = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
}
function copyText(s, okMsg) {
  const done = () => toast(okMsg || 'Disalin');
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(s).then(done, () => fallback());
  else fallback();
  function fallback() {
    try { const ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); }
    catch (e) { toast('Gagal menyalin', 'err'); }
  }
}
function renderResult(res) {
  if (typeof res === 'string') res = { type: 'text', text: res };
  if (!res || !res.type) throw new Error('Respons kosong');
  const note = res.note ? '<div class="out-note">' + esc(res.note) + '</div>' : '';
  if (res.type === 'text') {
    drOut.innerHTML = note + '<pre class="out-text">' + esc(res.text) + '</pre><div class="out-actions"><button class="btn" data-copy="text">Salin</button></div>';
    $('[data-copy]', drOut).onclick = () => copyText(res.text);
  } else if (res.type === 'image') {
    drOut.innerHTML = note + '<img class="out-img" src="' + esc(res.url) + '" alt="hasil" loading="lazy">' + (res.caption ? '<div class="out-note" style="margin-top:8px">' + esc(res.caption) + '</div>' : '') + '<div class="out-actions"><a class="btn" href="' + esc(res.url) + '" target="_blank" rel="noopener">Buka gambar</a><button class="btn" data-copy="url">Salin URL</button></div>';
    $('[data-copy]', drOut).onclick = () => copyText(res.url, 'URL disalin');
  } else if (res.type === 'file') {
    const u = URL.createObjectURL(res.blob);
    drOut.innerHTML = note + '<div class="out-note" style="color:var(--txt);font-size:12px;letter-spacing:0;text-transform:none">' + esc(res.name) + ' · ' + bytes(res.blob.size) + '</div><div class="out-actions"><a class="btn solid" href="' + u + '" download="' + esc(res.name) + '">↓ Unduh ' + esc(res.name) + '</a></div>';
  } else if (res.type === 'html') {
    drOut.innerHTML = note + '<div class="rich">' + res.html + '</div>';
  } else if (res.type === 'live') {
    if (typeof res.mount !== 'function') throw new Error('Hasil interaktif nggak siap');
    drOut.innerHTML = note;
    const host = document.createElement('div');
    host.className = 'live-host';
    drOut.appendChild(host);
    res.mount(host);
  } else if (res.type === 'colors') {
    drOut.innerHTML = note + '<div class="sw">' + res.colors.map(c => '<button class="chip" data-copy="' + esc(c) + '"><i style="background:' + esc(c) + '"></i>' + esc(c) + '</button>').join('') + '</div>';
    $$('[data-copy]', drOut).forEach(b => b.onclick = () => copyText(b.dataset.copy, 'Warna disalin'));
  } else if (res.type === 'list') {
    drOut.innerHTML = note + '<div class="rich">' + (res.head || '') + (res.open ? '<div class="out-actions" style="margin-bottom:10px"><a class="btn solid" href="' + esc(res.open) + '" target="_blank" rel="noopener">Buka</a></div>' : '') + res.items.map(x => {
      const u = x[2] || (typeof x[1] === 'string' && /^https?:\/\//.test(x[1]) ? x[1] : '');
      return '<div class="ri"><div><b>' + esc(x[0]) + '</b>' + (u ? '' : '<p>' + esc(x[1]) + '</p>') + '</div>' + (u ? '<a class="btn" href="' + esc(u) + '" target="_blank" rel="noopener">Buka</a>' : '') + '</div>';
    }).join('') + '</div>';
  } else if (res.type === 'media') {
    const icons = { video: '▶', audio: '♪', image: '▣', file: '▤' };
    const first = res.items.find(x => x.kind === 'video') || res.items.find(x => x.kind === 'audio') || res.items.find(x => x.kind === 'image');
    let stage = '';
    if (first) {
      if (first.kind === 'video') stage = '<div class="preview-stage"><video controls playsinline preload="metadata" src="' + esc(first.url) + '"' + (res.thumb && /^https?:/i.test(res.thumb) ? ' poster="' + esc(res.thumb) + '"' : '') + '></video></div>';
      else if (first.kind === 'audio') stage = '<div class="preview-stage"><audio controls preload="metadata" src="' + esc(first.url) + '"></audio></div>';
      else stage = '<div class="preview-stage"><img src="' + esc(first.url) + '" alt=""></div>';
    }
    const kindLabel = first ? (first.kind === 'video' ? 'video' : first.kind === 'audio' ? 'audio' : 'gambar') : 'file';
    drOut.innerHTML = note + '<div class="preview-head"><div><div class="mt">' + esc(res.title || 'Pratinjau unduhan') + '</div><div class="ms">' + (res.sub ? esc(res.sub) + ' · ' : '') + res.items.length + ' pilihan file · klik Simpan untuk menyimpan</div></div>' + (first ? '<span class="pill">' + kindLabel + ' · preview</span>' : '') + '</div>' + stage + '<div class="preview-grid">' + res.items.map((it, i) => '<div class="item"><div class="ic">' + (icons[it.kind] || '▤') + '</div><div class="ix"><b>' + esc(it.label || it.name || 'File') + '</b><small>' + esc(it.name || '') + '</small></div><div class="row-actions" style="margin:0">' + (it.direct ? '<a class="btn" href="' + esc(it.url) + '" download="' + esc(it.name || 'file') + '" target="_blank" rel="noopener">Unduh</a>' : '<button class="btn" data-save="' + i + '">Simpan</button>') + '</div></div></div>').join('') + '</div>';
    $$('[data-save]', drOut).forEach(b => b.onclick = async () => {
      const it = res.items[+b.dataset.save];
      b.disabled = true; const old = b.textContent; b.textContent = '…';
      try {
        const r = await fetch(it.url, { mode: 'cors' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const blob = await r.blob();
        const u = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = u; a.download = it.name || 'whor-rives';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(u), 30000);
        toast('Ditunduh ke folder unduhan');
      } catch (e) {
        toast('Server nggak izinin unduh paksa — buka di tab baru', 'warn');
        const a = document.createElement('a'); a.href = it.url; a.target = '_blank'; a.rel = 'noopener'; a.click();
      }
      b.disabled = false; b.textContent = old;
    });
  } else { throw new Error('Tipe hasil tidak dikenal'); }
}
async function execute() {
  if (!cur || cur._busy) return;
  const fields = (cur.fields && cur.fields.length) ? cur.fields : [];
  const vals = {};
  for (const fd of fields) {
    const el = drForm.querySelector('[data-k="' + fd.k + '"]'); if (!el) continue;
    if (fd.type === 'image') {
      if (!el._file) { toast('Pilih gambar dulu', 'warn'); el.focus(); return; }
      vals[fd.k] = el._file;
    } else {
      vals[fd.k] = String(el.value == null ? '' : el.value).trim();
      if (!vals[fd.k] && !fd.def && fd.req !== false) { toast((fd.label || 'Isian') + ' belum diisi', 'warn'); el.focus(); return; }
    }
  }
  const t = cur;
  t._busy = true;
  drRun.disabled = true; drRun.innerHTML = '<span class="spin"></span> Menjalankan…';
  drOut.innerHTML = '<div class="skl"></div><div class="skl" style="height:40px;margin-top:8px"></div>';
  try {
    const res = await t.run(vals, t);
    if (cur !== t) return;
    renderResult(res);
    if (res.type !== 'live') setTimeout(() => drOut.scrollIntoView({ block: 'nearest', behavior: S.motion ? 'smooth' : 'auto' }), 80);
    grantXP(res.type === 'media' || res.type === 'file' || res.type === 'image' ? 12 : 6, 'Pakai ' + t.name);
  } catch (e) {
    let msg = e && e.message ? e.message : 'Terjadi kesalahan';
    if (/Failed to fetch|NetworkError|Load failed|network/i.test(msg)) msg = 'Koneksi ke server gagal. Cek internet, terus coba lagi.';
    if (cur === t) drOut.innerHTML = '<div class="err"><b>Gagal.</b> ' + esc(msg) + '</div>';
  } finally {
    t._busy = false; drRun.disabled = false; drRun.innerHTML = 'Jalankan <kbd>Ctrl ↵</kbd>';
  }
}
drRun.addEventListener('click', execute);
drForm.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); execute(); } });
$('#drClose').addEventListener('click', closeTool);
$('#drFav').addEventListener('click', () => { if (cur) toggleFav(cur.id); });
$('#drPin').addEventListener('click', () => { if (cur) togglePin(cur.id); });
const drShareBtn = $('#drShare');
if (drShareBtn) drShareBtn.addEventListener('click', () => { if (cur) copyText(location.origin + location.pathname + '#t=' + cur.id, 'Link ' + cur.name + ' disalin'); });
const drRelBox = $('#drRel');
if (drRelBox) drRelBox.addEventListener('click', e => { const b = e.target.closest('[data-rel]'); if (b) openTool(b.dataset.rel); });
const recClearBtn = $('#recentClear');
if (recClearBtn) recClearBtn.addEventListener('click', () => { write(RKEY, []); renderRecent(); toast('Riwayat "terakhir dipakai" dibersihin'); });
scrim.addEventListener('click', closeTool);

/* ---------- command palette ---------- */
const palette = $('#palette'), palQ = $('#palQ'), palList = $('#palList');
let palIdx = 0, palItems = [];
function palRender() {
  const q = palQ.value.trim().toLowerCase();
  palItems = TOOLS.filter(t => !q || (t.name + ' ' + t.desc + ' ' + catName(t.cat) + ' ' + t.id).toLowerCase().includes(q)).slice(0, 40);
  palIdx = Math.max(0, Math.min(palIdx, palItems.length - 1));
  palList.innerHTML = palItems.length ? palItems.map((t, i) =>
    '<button class="pal-item' + (i === palIdx ? ' on' : '') + '" type="button" data-id="' + t.id + '"><span class="pi">' + icOf(t) + '</span><b>' + esc(t.name) + '</b><small>' + esc(catName(t.cat)) + '</small><kbd>↵</kbd></button>'
  ).join('') : '<div class="pal-none">Nggak ketemu bre. Coba kata lain.</div>';
}
function openPalette() {
  palette.classList.add('show'); palette.setAttribute('aria-hidden', 'false');
  palQ.value = ''; palIdx = 0; palRender();
  setTimeout(() => palQ.focus(), 60);
}
function closePalette() {
  palette.classList.remove('show'); palette.setAttribute('aria-hidden', 'true');
}
palQ.addEventListener('input', () => { palIdx = 0; palRender(); });
palList.addEventListener('click', e => { const b = e.target.closest('.pal-item'); if (b) { closePalette(); openTool(b.dataset.id); } });
palette.addEventListener('click', e => { if (e.target === palette) closePalette(); });

/* ---------- profil ---------- */
function timeAgo(ts) {
  const s = Math.max(1, Math.round((Date.now() - ts) / 1000));
  if (s < 60) return s + ' dtk lalu';
  if (s < 3600) return Math.round(s / 60) + ' mnt lalu';
  if (s < 86400) return Math.round(s / 3600) + ' jam lalu';
  if (s < 2592000) return Math.round(s / 86400) + ' hari lalu';
  return new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}
const BADGES = [
  { id: 'start', ic: '◇', n: 'Langkah Pertama', d: 'Jalanin 1 tool', t: P => P.runs >= 1 },
  { id: 'runs25', ic: '▴', n: 'Rutinitas', d: '25 tool kepakai', t: P => P.runs >= 25 },
  { id: 'runs100', ic: '▲', n: 'Serbu Seratus', d: '100 tool kepakai', t: P => P.runs >= 100 },
  { id: 'fav5', ic: '★', n: 'Kurator', d: '5 favorit disimpan', t: P => P.favs.length >= 5 },
  { id: 'fav20', ic: '▤', n: 'Kolektor', d: '20 favorit disimpan', t: P => P.favs.length >= 20 },
  { id: 'streak3', ic: '◈', n: 'Panas 3 Hari', d: 'Streak 3 hari', t: P => P.streak >= 3 },
  { id: 'streak7', ic: '◆', n: 'Seminggu Full', d: 'Streak 7 hari', t: P => P.streak >= 7 },
  { id: 'lv5', ic: '♛', n: 'Naik Kelas', d: 'Sampai Lv 5', t: P => lvlInfo(P.xp).l >= 5 },
  { id: 'lv12', ic: '♚', n: 'Jagoan Warung', d: 'Sampai Lv 12', t: P => lvlInfo(P.xp).l >= 12 },
  { id: 'post1', ic: '✎', n: 'Mulai Ngoceh', d: 'Bikin 1 postingan', t: P => P.posts.length >= 1 },
  { id: 'pin4', ic: '⊙', n: 'Rapi', d: '4 tool disematkan', t: P => P.pins.length >= 4 },
  { id: 'xp500', ic: '◉', n: 'Sultan XP', d: 'Kumpulin 500 XP', t: P => P.xp >= 500 }
];
function coverCSS() {
  const c = $('#pfCover');
  if (!c) return;
  if (P.cover) c.style.backgroundImage = 'url("' + P.cover + '")';
  else c.style.backgroundImage = '';
  c.classList.toggle('has-img', !!P.cover);
}
function syncSettingUI() {
  const segs = { 'data-theme-seg': S.theme, 'data-density-seg': S.density, 'data-motion-seg': S.motion ? '1' : '0' };
  Object.keys(segs).forEach(sel => {
    const box = document.querySelector('[' + sel + ']');
    if (box) $$('button', box).forEach(b => b.classList.toggle('on', b.dataset.v === String(segs[sel])));
  });
  const sw = $('#swatches');
  if (sw) sw.innerHTML = ACCENTS.map(c => '<button type="button" class="swatch' + (c.toLowerCase() === S.accent.toLowerCase() ? ' on' : '') + '" data-acc="' + c + '" style="background:' + c + '" aria-label="Aksen ' + c + '"></button>').join('');
}
function renderProfile() {
  const L = lvlInfo(P.xp);
  paintAv($('#pfAv'), P);
  $('#pfName').textContent = P.name || 'Tamu';
  $('#pfHandle').textContent = '@' + (P.handle || 'tamu') + ' · Lv ' + L.l + ' ' + rankOf(L.l);
  const bio = $('#pfBio');
  bio.textContent = P.bio || 'Belum ada bio. Klik Edit profil buat nulis sesuatu.';
  bio.classList.toggle('empty', !P.bio);
  coverCSS();
  const stats = [
    ['Tool dipakai', nf(P.runs)], ['Favorit', nf(P.favs.length)], ['Streak', String(P.streak || 0)],
    ['XP', nf(P.xp)], ['Postingan', nf(P.posts.length)], ['Sejak', new Date(P.joined || Date.now()).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })]
  ];
  $('#pfStats').innerHTML = stats.map(s => '<div class="pf-stat"><b>' + s[1] + '</b><span>' + s[0] + '</span></div>').join('');
  const lc = $('#lvlCard');
  if (lc) {
    lc.innerHTML = '<div class="lc-l"><div class="lc-ring" style="--p:' + L.pct + '"><b>' + L.l + '</b></div><div><h3>' + rankOf(L.l) + ' · Lv ' + L.l + '</h3><p class="muted">' + nf(L.rem) + ' / ' + nf(L.need) + ' XP buat naik ke Lv ' + (L.l + 1) + '. Jalanin tool buat ngumpulin XP.</p></div></div>' +
      '<div class="lc-bar"><i style="width:' + L.pct + '%"></i></div><div class="lc-foot"><span>Total ' + nf(P.xp) + ' XP</span><span>' + nf(P.runs) + ' kali pakai</span></div>' +
      '<div class="pf-peek"><div class="pf-peek-in">' +
      '<div class="pf-kv"><span>XP terkumpul</span><b>' + nf(P.xp) + ' XP</b></div>' +
      '<div class="pf-kv"><span>Tool dijalankan</span><b>' + nf(P.runs) + ' kali</b></div>' +
      '<div class="pf-kv"><span>Streak aktif</span><b>' + nf(P.streak || 0) + ' hari</b></div>' +
      '<div class="pf-kv"><span>Favorit disimpan</span><b>' + nf(P.favs.length) + ' tool</b></div>' +
      '<div class="pf-kv"><span>Postingan profil</span><b>' + nf(P.posts.length) + ' buah</b></div>' +
      '<p class="pf-note">Naik level tiap XP kelipatan 100. Jalanin tool, posting, atau simpan favorit buat nambah XP cepat.</p>' +
      '</div></div>' +
      '<button class="pf-more" type="button" data-pf-more aria-expanded="false"><span>Rincian level</span><b>▾</b></button>';
  }
  renderWeek();
  $$('#pfLinks button').forEach(b => b.classList.toggle('on', b.dataset.ptab === state.ptab));
  renderPfTab();
  const ab = $('#pfAccBtn');
  if (ab) ab.textContent = sessionUser ? sessionUser.username : 'Masuk';
  const note = $('#accNote');
  if (note) note.textContent = sessionUser ? 'Sudah masuk sebagai @' + sessionUser.username + '. Profil bakal kesinkron ke server.' : 'Belum login. Profil cuma tersimpan di browser ini.';
  const lo = $('#accLogout'); if (lo) lo.hidden = !sessionUser;
}
function renderPfTab() {
  const box = $('#pfTab'); if (!box) return;
  if (state.ptab === 'pins') {
    const pins = P.pins.map(id => TOOLS.find(t => t.id === id)).filter(Boolean);
    box.innerHTML = '<div class="pf-pins-head"><span class="muted">' + pins.length + ' tool disematkan</span><button class="btn ghost sm" type="button" data-pick-pin>+ Sematkan tool</button></div>' +
      (pins.length ? '<div class="grid pins">' + pins.map(cardHTML).join('') + '</div>' : '<div class="empty"><div class="empty-ic">⊙</div><b>Belum ada yang disematkan</b><p>Buka tool apa pun, terus pencet ikon pin di pojok drawer.</p><button class="btn solid" type="button" data-pick-pin>Pilih tool</button></div>');
  } else if (state.ptab === 'posts') {
    box.innerHTML = '<div class="pcard composer"><div class="comp-top">' + (P.av ? '<img class="comp-av" src="' + esc(P.av) + '" alt="">' : '<span class="comp-av">' + esc(initialOf(P)) + '</span>') +
      '<textarea id="postText" rows="2" maxlength="500" placeholder="Lagi ngapain, tool apa yang lagi ngangenin…"></textarea></div><div class="comp-bot"><span class="muted" id="postCount">0/500</span><button class="btn solid sm" type="button" id="postSend">Post</button></div></div>' +
      (P.posts.length ? P.posts.map(p => '<div class="pcard post" data-post="' + esc(p.id) + '"><div class="post-head">' + (P.av ? '<img class="comp-av sm" src="' + esc(P.av) + '" alt="">' : '<span class="comp-av sm">' + esc(initialOf(P)) + '</span>') + '<div><b>' + esc(P.name || 'Tamu') + '</b><small>@' + esc(P.handle || 'tamu') + ' · ' + timeAgo(p.ts) + '</small></div><button class="btn ghost sm" type="button" data-del-post="' + esc(p.id) + '" title="Hapus">✕</button></div><p>' + esc(p.text) + '</p><div class="post-foot"><button class="like' + (p.liked ? ' on' : '') + '" type="button" data-like="' + esc(p.id) + '">' + (p.liked ? '♥' : '♡') + ' ' + nf(p.likes || 0) + '</button></div></div>').join('') : '<div class="empty"><div class="empty-ic">📝</div><b>Belum ada postingan</b><p>Tulis satu hal, biar profil lu nggak kosong.</p></div>');
  } else if (state.ptab === 'badges') {
    const got = BADGES.filter(b => b.t(P)).length;
    box.innerHTML = '<div class="muted" style="margin:0 0 10px">' + got + ' dari ' + BADGES.length + ' lencana terbuka.</div><div class="badges">' + BADGES.map(b => {
      const ok = b.t(P);
      return '<div class="badge' + (ok ? ' on' : '') + '"><i>' + b.ic + '</i><b>' + b.n + '</b><small>' + (ok ? '✓ terbuka' : b.d) + '</small></div>';
    }).join('') + '</div>';
  } else {
    const acts = P.acts.length ? P.acts : [];
    box.innerHTML = acts.length ? '<div class="acts">' + acts.map(a => '<div class="act"><i>' + sym(a.icon || '⚡') + '</i><span>' + esc(a.text) + '</span><small>' + timeAgo(a.t) + '</small></div>').join('') + '</div>' : '<div class="empty"><div class="empty-ic">⚡</div><b>Belum ada aktivitas</b><p>Jalanin tool dan aktivitas bakal muncul di sini.</p></div>';
  }
  if (state.ptab === 'posts') {
    const ta = $('#postText'), cnt = $('#postCount');
    ta.addEventListener('input', () => { cnt.textContent = ta.value.length + '/500'; });
    $('#postSend').onclick = () => {
      const text = ta.value.trim();
      if (!text) { toast('Tulis dulu bre', 'warn'); ta.focus(); return; }
      P.posts.unshift({ id: String(Date.now()), text, likes: 0, liked: false, ts: Date.now() });
      logAct('Ngepost di profil', '✎');
      touchStreak(); P.xp += 4;
      saveP(); queueSync(); renderProfile(); renderUser();
      toast('Postingan terbit');
    };
    ta.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); $('#postSend').click(); } });
  }
  const pp = $('[data-pick-pin]', box);
  $$('[data-pick-pin]', box).forEach(b => b.onclick = () => { openPalette(); toast('Pilih tool, terus pencet ⊙ di drawer'); });
}
function queueSync() {
  if (!sessionUser) return;
  clearTimeout(queueSync._t);
  queueSync._t = setTimeout(async () => {
    const r = await api('/api/profile', { method: 'PATCH', body: JSON.stringify({ bio: P.bio, pp: P.av, posts: P.posts.slice(0, 20), likes: P.posts.reduce((a, p) => a + (p.likes || 0), 0), xp: P.xp, streak: P.streak, runs: P.runs, favs: P.favs.slice(0, 60) }) });
    if (r.status === 200) sessionUser = r.data.user;
    else if (r.status === 401) { sessionUser = null; renderProfile(); }
  }, 1400);
}
function readAsDataURL(file, maxW, q) {
  return new Promise((res, rej) => {
    const rd = new FileReader();
    rd.onerror = () => rej(new Error('Gagal baca file'));
    rd.onload = () => {
      if (!maxW || !file.type.startsWith('image/')) return res(rd.result);
      const img = new Image();
      img.onload = () => {
        const sc = Math.min(1, maxW / img.width);
        const cv = document.createElement('canvas');
        cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        res(cv.toDataURL('image/jpeg', q || .82));
      };
      img.onerror = () => res(rd.result);
      img.src = rd.result;
    };
    rd.readAsDataURL(file);
  });
}

/* ---------- view switching ---------- */
function showView(v) {
  if (!['home', 'tools', 'profile', 'settings', 'about', 'scriptbot'].includes(v)) v = 'tools';
  state.view = v;
  $$('.view').forEach(s => { s.hidden = s.id !== 'view-' + v; });
  $$('[data-view]').forEach(b => { if (b.tagName === 'BUTTON') b.classList.toggle('on', b.dataset.view === v); });
  document.body.dataset.view = v;
  if (v === 'profile') renderProfile();
  if (v === 'settings') { syncSettingUI(); renderDataInfo(); renderFb(); }
  if (v === 'about') renderAbout();
  if (v === 'scriptbot') { try { renderScriptBot(); } catch (e) {} }
  window.scrollTo({ top: 0, behavior: S.motion ? 'smooth' : 'auto' });
}
function abFmtNum(n) { return nf(Math.round(n)); }
function abCount(el, to, dur) {
  if (!el) return;
  const noMotion = (document.documentElement.dataset.motion === '0') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (noMotion || to > 99999) { el.textContent = nf(to); return; }
  const from = 0, t0 = performance.now();
  function tick(now) {
    const k = Math.min(1, (now - t0) / (dur || 900));
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = nf(Math.round(from + (to - from) * e));
    if (k < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function abFmtUptime(sec) {
  sec = Math.max(0, Math.round(sec || 0));
  if (sec < 60) return sec + ' detik';
  const m = Math.floor(sec / 60), h = Math.floor(m / 60), d = Math.floor(h / 24);
  if (d > 0) return d + 'h ' + (h % 24) + 'j ' + (m % 60) + 'm';
  if (h > 0) return h + 'j ' + (m % 60) + 'm';
  return m + 'm ' + (sec % 60) + 'd';
}
function abRow(label, value, cls) {
  return '<div class="ab-row"><span>' + esc(label) + '</span><b' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(value) + '</b></div>';
}
async function renderRuntime(manual) {
  const body = $('#rtBody'), badge = $('#rtBadge'), note = $('#rtNote'), live = $('#abLiveText'), dot = document.querySelector('#abLive .ab-dot');
  if (!body) return;
  if (manual) { badge.textContent = 'memeriksa…'; }
  try {
    const r = await fetch('/api/health', { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    if (!d || !d.ok) throw new Error('respon tidak valid');
    const mem = d.memory || {};
    const usedPct = mem.systemTotalMb ? Math.min(100, Math.round((mem.rssMb / mem.systemTotalMb) * 100)) : 0;
    const rows = [
      abRow('Runtime', d.runtime || 'Node'),
      abRow('Hosting', d.serverless ? 'Vercel serverless · ' + (d.env || 'production') : 'Server lokal'),
      abRow('Region', (d.region || 'lokal').toUpperCase()),
      abRow('Versi', 'v' + (d.version || '1.3.0') + (d.commit ? ' · ' + d.commit : '')),
      abRow('Katalog', nf(d.tools && d.tools.total || TOOLS.length) + ' tool · ' + nf(d.tools && d.tools.local || 0) + ' lokal'),
      abRow('Penyimpanan', d.kv ? 'KV aktif' : 'KV belum diset', d.kv ? 'up' : ''),
      abRow('Memori', (mem.rssMb != null ? mem.rssMb + ' MB RSS' : '—') + (mem.heapUsedMb != null ? ' · heap ' + mem.heapUsedMb + ' MB' : '')),
      abRow('Uptime', abFmtUptime(d.uptimeSec))
    ].join('');
    body.innerHTML = rows +
      '<div class="ab-mem"><div class="ab-mem-bar"><i id="abMemBar"></i></div><div class="ab-mem-lbl"><span>RAM fungsi ' + (mem.rssMb != null ? mem.rssMb + ' MB' : '—') + '</span><span>mesin ' + (mem.systemTotalMb || '—') + ' MB</span></div></div>';
    requestAnimationFrame(() => { const bar = $('#abMemBar'); if (bar) bar.style.width = Math.max(4, usedPct) + '%'; });
    badge.textContent = 'live';
    if (note) note.textContent = 'Diperbarui ' + new Date().toLocaleTimeString('id-ID');
    if (dot) dot.classList.remove('off');
    if (live) live.textContent = 'Runtime aktif · Node ' + (d.node || '') + ' · region ' + String(d.region || 'lokal').toUpperCase() + ' · ' + nf(d.tools && d.tools.total || TOOLS.length) + ' tool';
  } catch (e) {
    const rows = [
      abRow('Mode', 'statis (API belum tersambung)'),
      abRow('Runtime', 'Browser · ' + (navigator.platform || 'web')),
      abRow('Engine', /Chrome\/(\d+)/.test(navigator.userAgent) ? 'Chromium ' + navigator.userAgent.match(/Chrome\/(\d+)/)[1] : 'Web'),
      abRow('Katalog', nf(TOOLS.length) + ' tool · ' + nf(TOOLS.filter(t => t.local).length) + ' lokal'),
      abRow('Versi', 'v1.3.0'),
      abRow('Lapisan', (navigator.onLine === false ? 'offline' : 'online') + ' · ' + (navigator.language || 'id'))
    ].join('');
    body.innerHTML = rows;
    badge.textContent = 'statis';
    if (dot) dot.classList.add('off');
    if (live) live.textContent = 'Mode statis · API belum tersambung dari halaman ini';
    if (note) note.textContent = 'Coba lagi saat terhubung ke server';
  }
}
function abCanvasInit() {
  const cv = $('#abCanvas'); if (!cv || abCanvasInit._done) return;
  abCanvasInit._done = true;
  const ctx = cv.getContext('2d'); if (!ctx) return;
  let W = 0, H = 0, dpr = 1, pts = [], raf = 0, mx = -999, my = -999, active = true;
  function size() {
    const r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(16, Math.min(34, Math.round((W * H) / 16000)));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28, r: Math.random() * 1.3 + .6 }));
  }
  function accent() {
    try { const c = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim(); return c || '#c9f74a'; } catch (e) { return '#c9f74a'; }
  }
  function step() {
    if (!active || !W || !H) { raf = 0; return; }
    if (document.hidden || state.view !== 'about' || document.documentElement.dataset.motion === '0') { raf = requestAnimationFrame(step); return; }
    ctx.clearRect(0, 0, W, H);
    const col = accent();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
      const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 14000 && d2 > 1) { p.x += (dx / Math.sqrt(d2)) * .35; p.y += (dy / Math.sqrt(d2)) * .35; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832);
      ctx.fillStyle = col; ctx.globalAlpha = .55; ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], ax = p.x - q.x, ay = p.y - q.y, dist = Math.sqrt(ax * ax + ay * ay);
        if (dist < 118) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = col; ctx.globalAlpha = (1 - dist / 118) * .22; ctx.lineWidth = 1; ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(step);
  }
  size();
  window.addEventListener('resize', () => { clearTimeout(abCanvasInit._rz); abCanvasInit._rz = setTimeout(size, 160); });
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  cv.addEventListener('pointerleave', () => { mx = -999; my = -999; });
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!raf) raf = requestAnimationFrame(step);
  abCanvasInit._kick = () => { if (!raf) raf = requestAnimationFrame(step); };
}
function initAbout() {
  if (initAbout._done) return;
  initAbout._done = true;
  abCanvasInit();
  const ping = $('#rtPing');
  if (ping) ping.addEventListener('click', () => renderRuntime(true));
  const mq = $('#abMarquee');
  if (mq) {
    const names = TOOLS.slice(0, 26).map(t => t.name);
    const line = names.map(n => '<span>' + esc(n) + '</span>').join('');
    mq.innerHTML = line + line;
  }
  const flow = $('#abFlowNote');
  if (flow) flow.textContent = TOOLS.filter(t => t.local).length + ' dari ' + TOOLS.length + ' tool jalan penuh di browser; sisanya manggil API publik seperti Open-Meteo, CoinGecko, atau Wikipedia.';
}
function renderAbout() {
  initAbout();
  const wrap = $('#aboutStats');
  if (wrap) {
    const total = TOOLS.length, localN = TOOLS.filter(t => t.local).length, catN = CATS.filter(c => c.id !== 'all' && c.id !== 'baru').length;
    const data = [['Tool tersedia', total], ['Kategori', catN], ['Jalan offline', localN], ['Butuh internet', total - localN]];
    const old = wrap.dataset.sig || '';
    const sig = data.map(x => x[0] + ':' + x[1]).join('|');
    if (old !== sig) {
      wrap.dataset.sig = sig;
      wrap.innerHTML = data.map((x, i) => '<div class="ab-metric" style="animation:fadeUp .45s ' + (i * 70) + 'ms both"><b data-ab-count="' + x[1] + '">0</b><span>' + esc(x[0]) + '</span></div>').join('');
      requestAnimationFrame(() => $$('.ab-metric', wrap).forEach(el => el.classList.add('in')));
    }
    $$('[data-ab-count]', wrap).forEach(el => abCount(el, +el.dataset.abCount, 850));
  }
  const bars = $('#aboutCats');
  if (bars) {
    const counts = {};
    TOOLS.forEach(t => counts[t.cat] = (counts[t.cat] || 0) + 1);
    const cats = CATS.filter(c => c.id !== 'all' && c.id !== 'baru');
    const max = Math.max(1, ...cats.map(c => counts[c.id] || 0));
    const cc = $('#abCatCount'); if (cc) cc.textContent = cats.length + ' kategori';
    bars.innerHTML = cats.map(c => {
      const n = counts[c.id] || 0, pct = Math.max(6, Math.round((n / max) * 100));
      return '<button class="ab-bar" type="button" data-jump-cat="' + c.id + '" aria-label="Buka ' + esc(c.name) + '"><em>' + esc(c.name) + '</em><i><b data-w="' + pct + '"></b></i><small>' + n + '</small></button>';
    }).join('');
    requestAnimationFrame(() => { $$('[data-w]', bars).forEach((el, i) => setTimeout(() => { el.style.width = el.dataset.w + '%'; }, i * 55)); });
    $$('.ab-bar', bars).forEach(b => b.addEventListener('click', () => { state.cat = b.dataset.jumpCat; state.mode = 'all'; state.q = ''; state.limit = 24; showView('tools'); renderGrid(); }));
  }
  renderRuntime();
}
function renderDataInfo() {
  const el = $('#dataInfo'); if (!el) return;
  let tot = 0;
  try { for (let i = 0; i < localStorage.length; i++) tot += (localStorage.getItem(localStorage.key(i)) || '').length; } catch (e) {}
  el.textContent = 'Kepake ' + bytes(tot) + ' di localStorage. ' + P.runs + ' pemakaian tool, ' + P.acts.length + ' catatan aktivitas, ' + P.favs.length + ' favorit.';
}
function renderFb() {
  const list = $('#fbList'); if (!list) return;
  const arr = read(BKEY, []);
  list.innerHTML = arr.length ? arr.slice(0, 12).map((f, i) => '<div class="fb-item"><b>' + esc(f.type || 'Masukan') + '</b><span>' + esc(f.msg) + '</span><small>' + timeAgo(f.ts) + '</small><button class="btn ghost sm" type="button" data-fb-del="' + i + '">✕</button></div>').join('') : '<p class="muted">Belum ada masukan tersimpan.</p>';
  $$('[data-fb-del]', list).forEach(b => b.onclick = () => { const a = read(BKEY, []); a.splice(+b.dataset.fbDel, 1); write(BKEY, a); renderFb(); toast('Masukan dihapus'); });
}
function fbReport() {
  const type = ($('#fbType') && $('#fbType').value) || 'Masukan';
  const msg = (($('#fbMsg') && $('#fbMsg').value) || '').trim();
  if (!msg) { toast('Tulis pesannya dulu', 'warn'); return null; }
  return { type, msg, ua: navigator.userAgent.slice(0, 120), ts: Date.now() };
}
function saveFeedback() {
  const r = fbReport(); if (!r) return;
  const arr = read(BKEY, []); arr.unshift(r);
  if (!write(BKEY, arr.slice(0, 40))) { toast('Penyimpanan penuh', 'err'); return; }
  $('#fbMsg').value = ''; renderFb(); toast('Masukan tersimpan di browser ini');
  logAct('Kirim masukan', '✉️'); saveP();
}

/* ---------- backend helpers ---------- */
async function apiReq(path, opts) {
  const r = await api(path, opts);
  if (r.status >= 400) throw new Error((r.data && r.data.error) || ('HTTP ' + r.status));
  return r.data || {};
}

async function api(path, opts) {
  const o = Object.assign({ credentials: 'same-origin' }, opts || {});
  if (o.body && !o.headers) o.headers = { 'content-type': 'application/json' };
  const r = await fetch(path, o);
  let data = null;
  try { data = await r.json(); } catch (e) {}
  return { status: r.status, data };
}
function adoptUser(u) {
  P.name = u.username; P.handle = String(u.username).toLowerCase();
  P.bio = u.bio || '';
  if (u.pp) P.av = u.pp;
  P.posts = Array.isArray(u.posts) ? u.posts : [];
  P.favs = Array.from(new Set([].concat(P.favs, Array.isArray(u.favs) ? u.favs : [])));
  P.xp = Math.max(P.xp || 0, u.xp || 0);
  P.streak = Math.max(P.streak || 0, u.streak || 0);
  P.runs = Math.max(P.runs || 0, u.runs || 0);
  P.pins = P.pins.length ? P.pins : DEFP.pins.slice();
  saveP();
}
async function refreshSession() {
  try {
    const r = await api('/api/auth?action=me');
    if (r.status === 200 && r.data && r.data.user) { sessionUser = r.data.user; adoptUser(sessionUser); }
  } catch (e) {}
  renderUser(); renderProfile();
}
async function authAction(kind) {
  const username = ($('#accUser').value || '').trim(), password = $('#accPass').value || '';
  if (!username || !password) { toast('Isi username & password', 'warn'); return; }
  const btns = [$('#accLogin'), $('#accRegister')];
  btns.forEach(b => b.disabled = true);
  try {
    const r = await api('/api/auth', { method: 'POST', body: JSON.stringify({ action: kind, username, password }) });
    if (r.status === 200 && r.data && r.data.user) {
      sessionUser = r.data.user; adoptUser(sessionUser);
      P.runs = Math.max(P.runs, sessionUser.runs || 0);
      saveP(); queueSync();
      $('#accPass').value = '';
      toast(kind === 'login' ? 'Masuk sebagai @' + sessionUser.username : 'Akun dibuat, selamat datang @' + sessionUser.username);
      renderUser(); renderProfile(); renderGrid();
    } else toast((r.data && r.data.error) || 'Gagal (' + r.status + ')', 'err');
  } catch (e) { toast('Nggak nyambung ke server', 'err'); }
  btns.forEach(b => b.disabled = false);
  renderProfile();
}

/* ---------- settings ---------- */
function exportData() {
  const dump = { exportAt: new Date().toISOString(), version: 3, settings: S, profile: P, feedback: read(BKEY, []), recent: read(RKEY, []), notes: {} };
  try { ['wr-note', 'wr-todo'].forEach(k => { const v = localStorage.getItem(k); if (v != null) dump.notes[k] = v; }); } catch (e) {}
  const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'whor-rives-' + dayStr() + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('Data diekspor');
}
function importData(file) {
  readAsText(file, txt => {
    try {
      const d = JSON.parse(txt);
      if (!d || typeof d !== 'object') throw new Error('format');
      if (d.settings) { S = Object.assign({}, DEFS, d.settings); saveS(); }
      if (d.profile) { const keep = { pins: P.pins, last: P.last }; P = Object.assign({}, DEFP, d.profile || {}, keep); saveP(); }
      if (Array.isArray(d.feedback)) write(BKEY, d.feedback.slice(0, 40));
      if (Array.isArray(d.recent)) write(RKEY, d.recent.slice(0, 14));
      if (d.notes) Object.keys(d.notes).forEach(k => { try { localStorage.setItem(k, d.notes[k]); } catch (e) {} });
      applyLook(); syncSettingUI(); renderUser(); renderProfile(); renderGrid(); renderDataInfo(); renderFb();
      toast('Impor selesai ✦');
    } catch (e) { toast('File-nya nggak valid bre', 'err'); }
  });
}
function readAsText(file, cb) { const rd = new FileReader(); rd.onload = () => cb(String(rd.result || '')); rd.readAsText(file); }
function clearLocal() {
  try { localStorage.removeItem(BKEY); localStorage.removeItem(RKEY); localStorage.removeItem('wr-note'); localStorage.removeItem('wr-todo'); } catch (e) {}
  P.acts = []; saveP(); renderProfile(); renderFb(); renderDataInfo();
  toast('Riwayat lokal dibersihin');
}

/* ---------- boot + events ---------- */
function bindEvents() {
  document.addEventListener('click', e => {
    const v = e.target.closest('[data-view]');
    if (v && v.tagName === 'BUTTON') { showView(v.dataset.view); return; }
    const op = e.target.closest('[data-open]');
    if (op) { openTool(op.dataset.open); return; }
    const pal = e.target.closest('[data-palette]');
    if (pal) { openPalette(); return; }
    const jc = e.target.closest('[data-jump-cat]');
    if (jc) { state.cat = jc.dataset.jumpCat; state.mode = 'all'; state.limit = 24; showView('tools'); renderGrid(); return; }
  });
  $('#grid').addEventListener('click', e => {
    const f = e.target.closest('[data-fav]');
    if (f) { e.stopPropagation(); toggleFav(f.dataset.fav); return; }
    const c = e.target.closest('.card');
    if (c && c.dataset.id) openTool(c.dataset.id);
  });
  $('#grid').addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const c = e.target.closest('.card');
    if (c && c.dataset.id) { e.preventDefault(); openTool(c.dataset.id); }
  });
  $('#pfTab').addEventListener('click', e => {
    const f = e.target.closest('[data-fav]');
    if (f) { e.stopPropagation(); toggleFav(f.dataset.fav); return; }
    const lk = e.target.closest('[data-like]');
    if (lk) {
      const p = P.posts.find(x => String(x.id) === lk.dataset.like); if (!p) return;
      p.liked = !p.liked; p.likes = Math.max(0, (p.likes || 0) + (p.liked ? 1 : -1));
      saveP(); queueSync(); renderPfTab(); return;
    }
    const del = e.target.closest('[data-del-post]');
    if (del) { P.posts = P.posts.filter(x => String(x.id) !== del.dataset.delPost); saveP(); queueSync(); renderPfTab(); renderProfile(); toast('Postingan dihapus'); return; }
    const c = e.target.closest('.card');
    if (c && c.dataset.id) openTool(c.dataset.id);
  });
  $('#stories').addEventListener('click', e => {
    const b = e.target.closest('.story'); if (!b) return;
    const k = b.dataset.story;
    if (k === 'me') { showView('profile'); return; }
    if (k.startsWith('mode:')) { state.mode = k.slice(5); state.cat = 'all'; }
    else if (k.startsWith('cat:')) { state.cat = k.slice(4); state.mode = 'all'; }
    state.limit = 24;
    renderGrid();
    $('#grid').scrollIntoView({ behavior: S.motion ? 'smooth' : 'auto', block: 'start' });
  });
  $('#cats').addEventListener('click', e => {
    const b = e.target.closest('.cat'); if (!b) return;
    state.cat = b.dataset.cat; state.limit = 24; renderGrid();
    try { history.replaceState(null, '', b.dataset.cat === 'all' ? (location.pathname + location.search) : '#c=' + b.dataset.cat); } catch (err) {}
  });
  $('#modeChips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    state.mode = b.dataset.mode; state.limit = 24; renderGrid();
  });
  $('#q').addEventListener('input', e => {
    state.q = e.target.value; state.limit = 24;
    if (state.view !== 'tools') showView('tools');
    renderGrid();
  });
  $('#loadMore').addEventListener('click', () => { state.limit += 24; renderGrid(); });
  $('#emptyReset').addEventListener('click', () => { state.q = ''; state.cat = 'all'; state.mode = 'all'; $('#q').value = ''; state.limit = 24; renderGrid(); });
  $('#themeBtn').addEventListener('click', toggleTheme);
  $('#profChip').addEventListener('click', () => showView('profile'));
  $('#heroRandom').addEventListener('click', () => openTool(TOOLS[Math.floor(Math.random() * TOOLS.length)].id));
  const fab = { fabTop: () => window.scrollTo({ top: 0, behavior: S.motion ? 'smooth' : 'auto' }), fabTheme: toggleTheme, fabRandom: () => openTool(TOOLS[Math.floor(Math.random() * TOOLS.length)].id), fabSearch: openPalette };
  Object.keys(fab).forEach(id => { const el = $('#' + id); if (el) el.addEventListener('click', fab[id]); });

  /* profil */
  $('#pfEditBtn').addEventListener('click', () => {
    const pan = $('#pfEdit'); pan.hidden = !pan.hidden;
    if (!pan.hidden) {
      $('#pfNameIn').value = P.name === 'Tamu' ? '' : P.name;
      $('#pfBioIn').value = P.bio || '';
      $('#pfEdit').scrollIntoView({ behavior: S.motion ? 'smooth' : 'auto', block: 'nearest' });
      $('#pfAcc').hidden = true;
      $('#pfNameIn').focus();
    }
  });
  $('#pfEditCancel').addEventListener('click', () => { $('#pfEdit').hidden = true; });
  $('#pfSave').addEventListener('click', () => {
    const n = $('#pfNameIn').value.trim();
    if (n) {
      P.name = n.slice(0, 32);
      if (!P.handle || P.handle === 'tamu') P.handle = n.toLowerCase().replace(/[^a-z0-9_]+/g, '').slice(0, 20) || 'tamu';
    }
    P.bio = $('#pfBioIn').value.trim().slice(0, 160);
    saveP(); queueSync(); $('#pfEdit').hidden = true;
    renderUser(); renderProfile(); renderGrid(); renderStories();
    toast('Profil disimpan');
  });
  $('#pfAvIn').addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    try { P.av = await readAsDataURL(f, 256, .82); saveP(); queueSync(); renderUser(); renderProfile(); renderStories(); toast('Avatar diganti'); }
    catch (err) { toast('Gagal baca gambar', 'err'); }
    e.target.value = '';
  });
  $('#pfCoverBtn').addEventListener('click', () => {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = async () => {
      const f = inp.files[0]; if (!f) return;
      try { P.cover = await readAsDataURL(f, 1200, .78); saveP(); coverCSS(); toast('Cover diganti'); }
      catch (err) { toast('Gagal baca gambar', 'err'); }
    };
    inp.click();
  });
  $('#pfCoverReset').addEventListener('click', () => { P.cover = ''; saveP(); coverCSS(); toast('Cover dihapus'); });
  $('#pfShareBtn').addEventListener('click', async () => {
    const url = location.origin + location.pathname;
    const txt = (P.name || 'Tamu') + ' di Whor\'Rives · Lv ' + lvlInfo(P.xp).l + ' ' + rankOf(lvlInfo(P.xp).l) + ' — ' + TOOLS.length + ' tool gratis, satu klik.';
    if (navigator.share) { try { await navigator.share({ title: 'Whor\'Rives', text: txt, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    copyText(txt + ' ' + url, 'Link profil disalin');
  });
  $('#pfLinks').addEventListener('click', e => {
    const b = e.target.closest('[data-ptab]'); if (!b) return;
    state.ptab = b.dataset.ptab; renderProfile();
  });
  $('#pfAccBtn').addEventListener('click', () => {
    const pan = $('#pfAcc'); pan.hidden = !pan.hidden;
    if (!pan.hidden) { $('#pfEdit').hidden = true; pan.scrollIntoView({ behavior: S.motion ? 'smooth' : 'auto', block: 'nearest' }); (sessionUser ? $('#accLogout') : $('#accUser')).focus(); }
  });
  $('#accLogin').addEventListener('click', () => authAction('login'));
  $('#accRegister').addEventListener('click', () => authAction('register'));
  $('#accLogout').addEventListener('click', async () => {
    await api('/api/auth', { method: 'POST', body: JSON.stringify({ action: 'logout' }) });
    sessionUser = null; renderProfile(); toast('Keluar dari akun');
  });
  $('#accPass').addEventListener('keydown', e => { if (e.key === 'Enter') authAction('login'); });

  /* settings */
  const seg = (sel, fn) => { const box = document.querySelector(sel); if (!box) return; box.addEventListener('click', e => { const b = e.target.closest('button[data-v]'); if (b) fn(b.dataset.v); }); };
  seg('[data-theme-seg]', v => { S.theme = v; saveS(); applyLook(); syncSettingUI(); });
  seg('[data-density-seg]', v => { S.density = v; saveS(); applyLook(); syncSettingUI(); });
  seg('[data-motion-seg]', v => { S.motion = v === '1'; saveS(); applyLook(); syncSettingUI(); });
  const sw = $('#swatches');
  if (sw) sw.addEventListener('click', e => { const b = e.target.closest('[data-acc]'); if (!b) return; S.accent = b.dataset.acc; saveS(); applyLook(); syncSettingUI(); });
  $('#resetView').addEventListener('click', () => { S = Object.assign({}, DEFS); saveS(); applyLook(); syncSettingUI(); toast('Tampilan balik ke default'); });
  $('#exportData').addEventListener('click', exportData);
  $('#importData').addEventListener('change', e => { const f = e.target.files[0]; if (f) importData(f); e.target.value = ''; });
  $('#clearData').addEventListener('click', clearLocal);
  if ($('#ownerMail')) $('#ownerMail').textContent = OWNER_EMAIL;
  $('#fbSend').addEventListener('click', saveFeedback);
  $('#fbCopy').addEventListener('click', () => {
    const r = fbReport(); if (!r) return;
    copyText('[' + r.type + '] ' + r.msg, 'Laporan disalin — tinggal paste & kirim');
  });
  $('#fbMail').addEventListener('click', () => {
    const r = fbReport(); if (!r) return;
    location.href = 'mailto:' + OWNER_EMAIL + '?subject=' + encodeURIComponent('Whor\'Rives — ' + r.type) + '&body=' + encodeURIComponent(r.msg + '\n\n— ' + r.ua);
  });

  /* palette + keyboard */
  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette.classList.contains('show') ? closePalette() : openPalette(); return; }
    if (palette.classList.contains('show')) {
      if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); palIdx = Math.min(palIdx + 1, palItems.length - 1); palRender(); scrollPalIntoView(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); palIdx = Math.max(palIdx - 1, 0); palRender(); scrollPalIntoView(); }
      else if (e.key === 'Enter') { e.preventDefault(); const t = palItems[palIdx]; if (t) { closePalette(); openTool(t.id); } }
      return;
    }
    if (e.key === '/' && !typing) { e.preventDefault(); if (state.view === 'tools') $('#q').focus(); else openPalette(); return; }
    if (e.key === '?' && !typing) { e.preventDefault(); if (state.view !== 'about') showView('about'); setTimeout(() => { const k = $('#keysCard'); if (k) k.scrollIntoView({ behavior: S.motion ? 'smooth' : 'auto', block: 'center' }); }, 150); return; }
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeTool();
  });
  window.addEventListener('hashchange', applyHash);
  if (window.matchMedia) {
    const mq = matchMedia('(prefers-color-scheme: light)');
    if (mq.addEventListener) mq.addEventListener('change', () => { if (S.theme === 'system') applyLook(); });
  }
}
function applyHash() {
  const t = location.hash.match(/^#t=([\w-]+)$/);
  if (t) { openTool(t[1]); return; }
  const c = location.hash.match(/^#c=([\w-]+)$/);
  if (c && CATS.some(x => x.id === c[1])) {
    state.cat = c[1]; state.mode = 'all'; state.q = ''; state.limit = 24;
    const qi = $('#q'); if (qi) qi.value = '';
    showView('tools'); renderGrid();
  }
}
function scrollPalIntoView() { const el = $('.pal-item.on', palList); if (el) el.scrollIntoView({ block: 'nearest' }); }

/* ---------- go ---------- */
function boot() {
  const sp = $('#splash'); if (sp) setTimeout(() => sp.remove(), 1500);
  checkStreak();
  applyLook();
  $('#hTool').textContent = nf(TOOLS.length);
  const catN = CATS.filter(c => c.id !== 'all').length;
  $('#hCat').textContent = catN;
  if ($('#ftCount')) $('#ftCount').textContent = TOOLS.length;
  if ($('#heroToolCount')) $('#heroToolCount').textContent = TOOLS.length;
  syncSettingUI();
  buildCats();
  renderStories();
  renderGrid();
  renderRecent();
  renderUser();
  renderProfile();
  renderAbout();
  syncProfileRemote();
  bindEvents();
  applyHash();
  if (!location.hash) showView('home');
}
function syncProfileRemote() { refreshSession(); }

/* Whor'Rives v5 — tool tambahan (dimuat sebelum app.js, digabung ke TOOLS oleh app.js) */
(function () {
  const R = [];
  const add = o => { o.local = true; R.push(o); };

  /* ---------- Markdown → HTML ---------- */
  function mdToHtml(src) {
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const inline = s => esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
      .replace(/~~([^~]+)~~/g, '<del>$1</del>')
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img alt="$1" src="$2" style="max-width:100%;border-radius:10px">')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    const lines = String(src || '').replace(/\r/g, '').split('\n');
    let out = '', inCode = false, list = '';
    const closeList = () => { if (list) { out += '</' + list + '>'; list = ''; } };
    for (const raw of lines) {
      if (/^```/.test(raw)) { closeList(); out += inCode ? '</code></pre>' : '<pre><code>'; inCode = !inCode; continue; }
      if (inCode) { out += esc(raw) + '\n'; continue; }
      const l = raw.trimEnd();
      if (!l.trim()) { closeList(); continue; }
      let m;
      if ((m = l.match(/^(#{1,6})\s+(.*)$/))) { closeList(); out += '<h' + m[1].length + '>' + inline(m[2]) + '</h' + m[1].length + '>'; }
      else if (/^\s*([-*_])\s*\1\s*\1[\s*_-]*$/.test(l)) { closeList(); out += '<hr>'; }
      else if ((m = l.match(/^>\s?(.*)$/))) { closeList(); out += '<blockquote>' + inline(m[1]) + '</blockquote>'; }
      else if ((m = l.match(/^\s*[-*+]\s+(.*)$/))) { if (list !== 'ul') { closeList(); out += '<ul>'; list = 'ul'; } out += '<li>' + inline(m[1]) + '</li>'; }
      else if ((m = l.match(/^\s*\d+[.)]\s+(.*)$/))) { if (list !== 'ol') { closeList(); out += '<ol>'; list = 'ol'; } out += '<li>' + inline(m[1]) + '</li>'; }
      else { closeList(); out += '<p>' + inline(l) + '</p>'; }
    }
    if (inCode) out += '</code></pre>';
    closeList();
    return out;
  }
  add({
    id: 'md2html', cat: 'teks', name: 'Markdown ke HTML', desc: 'Ubah catatan Markdown jadi HTML rapi atau pratinjau langsung.', icon: '📝',
    fields: [
      { k: 'mode', type: 'select', label: 'Keluaran', opts: [['preview', 'Pratinjau'], ['code', 'Kode HTML']], def: 'preview' },
      { k: 'md', type: 'textarea', label: 'Markdown', rows: 8, def: '# Judul\n\nTulis **tebal**, *miring*, `kode`.\n\n- poin satu\n- poin dua\n\n> kutipan\n\n[link](https://example.com)', ph: '# Judul…' }
    ],
    run: v => {
      const html = mdToHtml(v.md);
      if (v.mode === 'code') return html;
      return { type: 'html', html };
    }
  });

  /* ---------- JSON formatter + validator ---------- */
  add({
    id: 'jsonfmt', cat: 'dev', name: 'JSON Rapi + Validasi', desc: 'Format, minify, sekaligus cek JSON-nya valid atau nggak.', icon: '{ }',
    fields: [
      { k: 'mode', type: 'select', label: 'Aksi', opts: [['pretty', 'Rapikan'], ['min', 'Minify']], def: 'pretty' },
      { k: 'src', type: 'textarea', label: 'JSON', rows: 8, ph: '{"nama":"Whor","aktif":true}' }
    ],
    run: v => {
      let d;
      try { d = JSON.parse(v.src); }
      catch (e) {
        const pos = /position (\d+)/.exec(e.message);
        let info = '';
        if (pos) { const i = +pos[1]; const before = v.src.slice(0, i); info = ' (baris ' + (before.split('\n').length) + ', kolom ' + (i - before.lastIndexOf('\n')) + ')'; }
        throw new Error('JSON nggak valid' + info + ': ' + e.message);
      }
      if (v.mode === 'min') return JSON.stringify(d);
      return { type: 'text', text: JSON.stringify(d, null, 2), note: '✓ JSON valid' + (Array.isArray(d) ? ' · array ' + d.length + ' item' : typeof d === 'object' && d ? ' · object ' + Object.keys(d).length + ' key' : '') };
    }
  });

  /* ---------- CSV ↔ Excel / JSON / Markdown ---------- */
  function parseCSV(text) {
    const rows = []; let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',' ) { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); cell = ''; rows.push(row); row = []; }
      else if (c !== '\r') cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows.filter(r => r.length > 1 || (r[0] || '').trim() !== '');
  }
  add({
    id: 'csv2xls', cat: 'data', name: 'CSV ke Excel', desc: 'Tempel CSV, langsung jadi file Excel (.xls), JSON, atau tabel Markdown.', icon: '📊',
    fields: [
      { k: 'mode', type: 'select', label: 'Keluaran', opts: [['xls', 'File Excel (.xls)'], ['json', 'JSON'], ['md', 'Tabel Markdown']], def: 'xls' },
      { k: 'src', type: 'textarea', label: 'CSV (baris pertama = judul kolom)', rows: 8, def: 'nama,nilai\nApel,12\nJeruk,8\nMangga,15', ph: 'nama,nilai\nApel,12' }
    ],
    run: v => {
      const rows = parseCSV(v.src);
      if (rows.length < 1) throw new Error('CSV kosong');
      if (v.mode === 'json') {
        const head = rows[0];
        const out = rows.slice(1).map(r => { const o = {}; head.forEach((h, i) => o[h.trim()] = (r[i] || '').trim()); return o; });
        return JSON.stringify(out, null, 2);
      }
      if (v.mode === 'md') {
        const e = s => String(s || '').replace(/\|/g, '\\|');
        const head = rows[0], body = rows.slice(1);
        return '| ' + head.map(e).join(' | ') + ' |\n| ' + head.map(() => '---').join(' | ') + ' |\n' + body.map(r => '| ' + head.map((_, i) => e(r[i])).join(' | ') + ' |').join('\n');
      }
      const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const html = '<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"><style>td,th{border:1px solid #ccc;padding:4px 8px;font-family:Arial}th{background:#c9f74a}</style></head><body><table>' +
        rows.map((r, i) => '<tr>' + r.map(c => i === 0 ? '<th>' + esc(c) + '</th>' : '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</table></body></html>';
      const blob = new Blob(['\ufeff' + html], { type: 'application/vnd.ms-excel' });
      return { type: 'file', blob, name: 'tabel-' + Date.now() + '.xls', note: rows.length - 1 + ' baris data · ' + rows[0].length + ' kolom' };
    }
  });

  /* ---------- gzip/base64 ---------- */
  add({
    id: 'gzipb64', cat: 'dev', name: 'Gzip + Base64', desc: 'Kompres teks jadi gzip base64 atau buka lagi gzip base64 ke teks asli.', icon: '🗜️',
    fields: [
      { k: 'dir', type: 'select', label: 'Arah', opts: [['enc', 'Teks → Gzip Base64'], ['dec', 'Gzip Base64 → Teks']], def: 'enc' },
      { k: 'src', type: 'textarea', label: 'Isi', rows: 6, ph: 'teks atau base64…' }
    ],
    run: async v => {
      const b64 = buf => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
      if (v.dir === 'enc') {
        const data = new TextEncoder().encode(v.src);
        const cs = new CompressionStream('gzip');
        const w = cs.writable.getWriter(); w.write(data); w.close();
        const buf = await new Response(cs.readable).arrayBuffer();
        return { type: 'text', text: b64(buf), note: v.src.length + ' karakter → ' + buf.byteLength + ' byte gzip (' + Math.max(1, Math.round(buf.byteLength / Math.max(1, v.src.length) * 100)) + '%)' };
      }
      const raw = atob(v.src.trim());
      const u = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) u[i] = raw.charCodeAt(i);
      const cs = new DecompressionStream('gzip');
      const w = cs.writable.getWriter(); w.write(u); w.close();
      let txt;
      try { txt = await new Response(cs.readable).text(); } catch (e) { throw new Error('Bukan gzip base64 yang valid'); }
      return txt;
    }
  });

  /* ---------- tilang ---------- */
  const TILANG = [
    ['helm', 'Tidak pakai helm', 250000, 'Pasal 291 UU 22/2009'],
    ['lampu', 'Menerobos lampu merah', 500000, 'Pasal 287 UU 22/2009'],
    ['cepat', 'Melebihi batas kecepatan', 500000, 'Pasal 287 UU 22/2009'],
    ['sabuk', 'Tidak pakai sabuk pengaman', 250000, 'Pasal 289 UU 22/2009'],
    ['hp', 'Main HP saat nyetir', 750000, 'Pasal 283 UU 22/2009'],
    ['sim', 'Tidak punya SIM', 1000000, 'Pasal 281 UU 22/2009'],
    ['stnk', 'STNK mati / tidak punya', 500000, 'Pasal 288 UU 22/2009'],
    ['arus', 'Melawan arus', 500000, 'Pasal 287 UU 22/2009'],
    ['atap', 'Angkut orang di atap/bak', 500000, 'Pasal 303 UU 22/2009'],
    ['plat', 'Plat nomor tidak terpasang/resmi', 500000, 'Pasal 280 UU 22/2009']
  ];
  add({
    id: 'tilang', cat: 'data', name: 'Cek Denda Tilang', desc: 'Perkirakan denda maksimum tilang sesuai UU Lalu Lintas + jumlah pelanggaran.', icon: '🚦',
    fields: [
      { k: 'jenis', type: 'select', label: 'Pelanggaran', opts: TILANG.map(t => [t[0], t[1]]), def: 'helm' },
      { k: 'n', type: 'number', label: 'Berapa kali', def: '1' }
    ],
    run: v => {
      const t = TILANG.find(x => x[0] === v.jenis);
      const n = Math.max(1, Math.min(99, parseInt(v.n, 10) || 1));
      const tot = t[2] * n;
      const rp = x => 'Rp ' + x.toLocaleString('id-ID');
      return { type: 'text', note: t[3], text: t[1] + '\nDenda maksimum: ' + rp(t[2]) + (n > 1 ? ' × ' + n + ' = ' + rp(tot) : '') + '\n\nCatatan: angka ini batas maksimum di undang-undang. Hakim di sidang bisa menjatuhkan denda lebih rendah, atau putusan lain (tilang ditempat, denda + kurungan).' };
    }
  });

  /* ---------- pajak praktis ---------- */
  add({
    id: 'pajak', cat: 'data', name: 'Hitung Pajak Praktis', desc: 'PPN 11%, PPh final UMKM 0,5%, atau PPh 23 2% — langsung lihat rinciannya.', icon: '🧾',
    fields: [
      { k: 'jenis', type: 'select', label: 'Jenis pajak', opts: [['ppn', 'PPN 11% (tambah ke harga)'], ['umkm', 'PPh final UMKM 0,5%'], ['ph23', 'PPh 23 2% (jasa/royalti)']], def: 'ppn' },
      { k: 'nominal', type: 'number', label: 'Nilai (Rp)', def: '100000' }
    ],
    run: v => {
      const x = Math.max(0, +v.nominal || 0);
      const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
      let t = [], out = '';
      if (v.jenis === 'ppn') { const p = x * 0.11; out = rp(x + p); t = ['Dasar pengenaan: ' + rp(x), 'PPN 11%: ' + rp(p), 'Total bayar: ' + rp(x + p)]; }
      else if (v.jenis === 'umkm') { const p = x * 0.005; out = rp(p); t = ['Peredaran bruto: ' + rp(x), 'PPh final 0,5%: ' + rp(p), 'Sisa bersih: ' + rp(x - p)]; }
      else { const p = x * 0.02; out = rp(p); t = ['Nilai bruto: ' + rp(x), 'PPh 23 (2%): ' + rp(p), 'Dibayarkan ke penerima: ' + rp(x - p)]; }
      return { type: 'text', note: 'Estimasi cepat, bukan pengganti hitungan konsultan pajak.', text: t.join('\n') + '\n\nIntinya: ' + out };
    }
  });

  /* ---------- hari libur tetap + hitung mundur ---------- */
  add({
    id: 'liburnas', cat: 'produktif', name: 'Libur Nasional Tetap', desc: 'Daftar libur nasional tanggal tetap + hitung mundur ke libur berikutnya.', icon: '📅',
    fields: [{ k: 'y', type: 'select', label: 'Tahun', opts: [['0', 'Tahun ini'], ['1', 'Tahun depan']], def: '0' }],
    run: v => {
      const H = [[1, 1, 'Tahun Baru Masehi'], [5, 1, 'Hari Buruh Internasional'], [6, 1, 'Hari Lahir Pancasila'], [8, 17, 'Hari Kemerdekaan RI'], [12, 25, 'Hari Natal']];
      const now = new Date(); const year = now.getFullYear() + (+v.y || 0);
      const pad = n => String(n).padStart(2, '0');
      const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      const rows = H.map(([m, d, n]) => { const dt = new Date(year, m - 1, d); const left = Math.ceil((dt - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000); return { dt, n, left }; });
      const next = rows.filter(r => r.left >= 0).sort((a, b) => a.left - b.left)[0];
      const list = rows.map(r => '• ' + HARI[r.dt.getDay()] + ', ' + r.dt.getDate() + ' ' + BLN[r.dt.getMonth()] + ' ' + year + ' — ' + r.n + (r.left >= 0 ? ' (' + r.left + ' hari lagi)' : ' (lewat)')).join('\n');
      return { type: 'text', note: 'Libur keagamaan & cuti bersama (Idul Fitri, Nyepi, Imlek, dll) tanggalnya ikut kalender & SKB pemerintah — cek situs resmi biar nggak salah cuti.', text: (next ? '▸ Libur tetap terdekat: ' + next.n + ' — ' + next.left + ' hari lagi\n\n' : '') + 'Libur nasional tanggal tetap ' + year + ':\n' + list };
    }
  });

  /* ---------- warisan (faraid ringkas) ---------- */
  add({
    id: 'waris', cat: 'data', name: 'Kalkulator Warisan', desc: 'Hitung bagian ahli waris (faraid ringkas) + lihat rumusnya.', icon: '🕌',
    fields: [
      { k: 'harta', type: 'number', label: 'Harta bersih (Rp, setelah utang & wasiat)', def: '100000000' },
      { k: 'pasangan', type: 'select', label: 'Pasangan', opts: [['none', 'Tidak ada'], ['suami', 'Suami'], ['istri', 'Istri']], def: 'istri' },
      { k: 'anakL', type: 'number', label: 'Anak laki-laki', def: '1' },
      { k: 'anakP', type: 'number', label: 'Anak perempuan', def: '1' },
      { k: 'ibu', type: 'select', label: 'Ibu', opts: [['ada', 'Ada'], ['tidak', 'Tidak ada']], def: 'ada' },
      { k: 'ayah', type: 'select', label: 'Ayah', opts: [['ada', 'Ada'], ['tidak', 'Tidak ada']], def: 'ada' }
    ],
    run: v => {
      const H = Math.max(0, +v.harta || 0);
      const L = Math.max(0, parseInt(v.anakL, 10) || 0), Pn = Math.max(0, parseInt(v.anakP, 10) || 0);
      const anakAda = L + Pn > 0;
      const parts = []; let total = 0; const add = (n, f, why) => { parts.push({ n, f, why }); total += f; };
      if (v.pasangan === 'suami') add('Suami', anakAda ? 1 / 4 : 1 / 2, anakAda ? '1/4 karena ada anak' : '1/2 karena tidak ada anak');
      if (v.pasangan === 'istri') add('Istri', anakAda ? 1 / 8 : 1 / 4, anakAda ? '1/8 karena ada anak' : '1/4 karena tidak ada anak');
      if (v.ibu === 'ada') add('Ibu', anakAda ? 1 / 6 : 1 / 3, anakAda ? '1/6 karena ada anak' : '1/3 karena tidak ada anak');
      if (v.ayah === 'ada') add('Ayah', anakAda ? 1 / 6 : 0, anakAda ? '1/6 karena ada anak' : 'sisa (asabah)');
      if (anakAda) {
        const sisa = Math.max(0, 1 - total);
        const unit = sisa / (L * 2 + Pn);
        if (L) add(L + ' anak laki-laki', unit * 2 * L, 'sisa dibagi 2:1, tiap anak laki 2 bagian');
        if (Pn) add(Pn + ' anak perempuan', unit * Pn, 'sisa dibagi 2:1, tiap anak perempuan 1 bagian');
      } else if (v.ayah === 'ada') {
        const sisa = Math.max(0, 1 - total);
        add('Ayah (sisa)', sisa, 'asabah, ambil sisa setelah bagian tetap');
      } else {
        const sisa = Math.max(0, 1 - total);
        if (sisa > 0.0001) add('Sisa (radd/ahli waris lain)', sisa, 'tidak ada anak & ayah — sisa untuk radd atau ahli waris lain (saudara/kakek)');
      }
      const scale = total > 1 ? 1 / total : 1;
      const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
      const lines = parts.map(p => '• ' + p.n + ': ' + (Math.round(p.f * scale * 10000) / 100) + '% = ' + rp(H * p.f * scale) + '  (' + p.why + ')');
      return { type: 'text', note: total > 1 ? 'Total bagian di atas 1 → di-aul (dibagi proporsional).' : 'Versi ringkas: belum menghitung kakek/nenek, saudara, wasiat, hibah, dan kasus khusus lain.', text: 'Total harta: ' + rp(H) + '\n\n' + lines.join('\n') };
    }
  });

  /* ---------- prompt library ---------- */
  const PROMPTS = [
    ['Coding', [['Debug error', 'Aku punya error ini: [tempel pesan error]. Kodenya: [tempel kode]. Jelaskan penyebabnya, tunjukkan baris yang salah, lalu kasih perbaikan paling minimal.'], ['Review kode', 'Review kode ini dari sisi bug, keamanan, dan keterbacaan. Kasih daftar perbaikan urut prioritas: [tempel kode]'], ['Bikin fungsi', 'Buat fungsi [bahasa] untuk [tugas]. Sertakan contoh pemakaian dan kasus tepi yang ditangani.']]],
    ['Tulis', [['Caption sosmed', 'Buat 5 caption [platform] untuk [topik], gaya santai, maksimal 2 kalimat, ada hook di awal.'], ['Rapikan tulisan', 'Rapikan teks ini tanpa mengubah arti: [tempel teks]. Perbaiki ejaan, tanda baca, dan alurnya.'], ['Ide konten', 'Kasih 10 ide konten [niche] yang belum banyak dipakai, masing-masing 1 kalimat hook + alasan kenapa menarik.']]],
    ['Belajar', [['Jelasin simpel', 'Jelaskan [konsep] seperti ngobrol ke teman yang baru mulai. Pakai analogi sehari-hari, lalu kasih 1 contoh salah dan 1 contoh benar.'], ['Rencana belajar', 'Bikin rencana belajar [topik] 14 hari, 30 menit sehari, dengan target harian yang bisa dicek.']]],
    ['Bisnis', [['Riset kompetitor', 'Bandingkan [produk A] dan [produk B]: target, harga, kelebihan, kekurangan, dan posisi jual masing-masing.']]],
    ['Desain', [['Brief desain', 'Tulis brief desain untuk [produk]: tujuan, audiens, pesan utama, gaya visual, dan 3 elemen wajib.']]]
  ];
  R.push({
    id: 'promptlib', cat: 'produktif', name: 'Prompt Library', desc: 'Kumpulan template prompt siap tempel buat AI — tinggal salin dan isi.', icon: '📚', local: true, live: true,
    fields: [],
    run: () => ({
      type: 'live', mount(host) {
        host.innerHTML = PROMPTS.map(g => '<div class="pl-group"><h4>' + g[0] + '</h4>' + g[1].map(p =>
          '<div class="pl-item"><div class="pl-top"><b>' + p[0] + '</b><button class="btn sm" type="button" data-pl="' + encodeURIComponent(p[1]) + '">Salin</button></div><p>' + p[1] + '</p></div>').join('') + '</div>').join('');
        host.addEventListener('click', e => { const b = e.target.closest('[data-pl]'); if (b) copyText(decodeURIComponent(b.dataset.pl), 'Prompt disalin'); });
      }
    })
  });

  /* ---------- OCR (Tesseract dimuat pas dipakai) ---------- */
  function loadScript(src) {
    return new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = src; s.async = true;
      s.onload = () => ok(); s.onerror = () => no(new Error('Gagal memuat ' + src));
      document.head.appendChild(s);
    });
  }
  R.push({
    id: 'ocr', cat: 'gambar', name: 'Baca Teks dari Gambar (OCR)', desc: 'Foto dokumen/brosur → jadi teks yang bisa disalin. Mesin OCR dimuat cuma pas dipakai.', icon: '🔍', local: false,
    fields: [
      { k: 'img', type: 'image', label: 'Gambar' },
      { k: 'lang', type: 'select', label: 'Bahasa', opts: [['ind', 'Indonesia'], ['eng', 'Inggris'], ['ind+eng', 'Indonesia + Inggris']], def: 'ind' }
    ],
    run: async (v, t) => {
      if (!window.Tesseract) {
        if (!t._ocrLoading) t._ocrLoading = loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
        await t._ocrLoading;
      }
      const worker = await window.Tesseract.createWorker(v.lang);
      try {
        const { data } = await worker.recognize(v.img);
        const text = (data.text || '').trim();
        if (!text) throw new Error('Nggak ada teks yang kebaca. Coba foto yang lebih terang dan tegak.');
        return { type: 'text', text, note: 'Keyakinan rata-rata: ' + Math.round(data.confidence || 0) + '%' };
      } finally { await worker.terminate(); }
    }
  });

  /* ---------- QR generator offline (lib vendor dimuat pas dipakai) ---------- */
  let qrReady = null;
  function loadQrLib() {
    if (window.qrcode) return Promise.resolve();
    if (!qrReady) qrReady = loadScript('vendor/qrcode.js').then(() => { if (!window.qrcode) throw new Error('Pustaka QR gagal dimuat'); });
    return qrReady;
  }
  function qrSvg(text, ecc, cell) {
    const q = window.qrcode(0, ecc || 'M');
    q.addData(String(text)); q.make();
    return q.createSvgTag({ cellSize: cell || 6, margin: 4 * (cell || 6), scalable: true });
  }
  R.push({
    id: 'qroff', cat: 'gambar', name: 'QR Generator Offline', desc: 'Bikin QR dari teks/link tanpa internet. SVG tajam, bisa diunduh.', icon: '▦', local: true,
    fields: [
      { k: 'teks', type: 'textarea', label: 'Isi QR (teks/link)', rows: 3, def: 'https://example.com' },
      { k: 'ecc', type: 'select', label: 'Koreksi error', opts: [['L', 'L (paling ringkas)'], ['M', 'M (standar)'], ['Q', 'Q (tahan rusak)'], ['H', 'H (paling tahan)']], def: 'M' }
    ],
    run: async v => {
      await loadQrLib();
      const svg = qrSvg(v.teks, v.ecc, 8);
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      return { type: 'image', url: URL.createObjectURL(blob), caption: 'QR untuk: ' + v.teks.slice(0, 60) + (v.teks.length > 60 ? '…' : '') };
    }
  });

  /* ---------- bundel: link WA + QR + format pesan ---------- */
  R.push({
    id: 'bundel', cat: 'produktif', name: 'Bundel: Link WA + QR', desc: 'Sekali isi: langsung dapat link wa.me siap klik, QR-nya, dan teks pesan rapi.', icon: '📦', local: true, live: true,
    fields: [],
    run: () => ({ type: 'live', mount(host) {
      host.innerHTML = '<div class="fld"><span>Toko / nama</span><input id="bdNama" placeholder="Warung Rives"></div>' +
        '<div class="fld"><span>Nomor WA (08… atau 62…)</span><input id="bdNo" inputmode="numeric" placeholder="08123456789"></div>' +
        '<div class="fld"><span>Pesan</span><textarea id="bdPesan" rows="3" placeholder="Halo kak, mau order…"></textarea></div>' +
        '<div class="fld"><span>Harga / info (opsional)</span><input id="bdHarga" placeholder="Rp 25.000"></div>' +
        '<button class="btn solid" type="button" id="bdGo">Bikin link + QR</button><div id="bdOut" style="margin-top:12px"></div>';
      const G = id => host.querySelector('#' + id);
      G('bdGo').onclick = async () => {
        let no = G('bdNo').value.replace(/\D/g, '');
        if (!no) { toast('Isi nomor WA dulu', 'warn'); return; }
        if (no.startsWith('0')) no = '62' + no.slice(1);
        const nama = G('bdNama').value.trim() || 'Toko';
        const pesan = G('bdPesan').value.trim() || 'Halo, aku mau tanya-tanya dulu ya.';
        const harga = G('bdHarga').value.trim();
        const text = 'Halo *' + nama + '*\n' + pesan + (harga ? '\n\n' + harga : '');
        const link = 'https://wa.me/' + no + '?text=' + encodeURIComponent(text);
        try {
          await loadQrLib();
          const svg = qrSvg(link, 'M', 7);
          G('bdOut').innerHTML = '<div class="out-text" style="white-space:pre-wrap">' + text.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</div>' +
            '<div class="out-actions"><button class="btn solid" data-b="link">Salin link WA</button><button class="btn" data-b="text">Salin pesan</button><a class="btn" href="' + link + '" target="_blank" rel="noopener">Buka WA</a></div>' +
            '<div class="bd-qr" style="background:#fff;padding:10px;border-radius:14px;margin-top:10px;max-width:240px">' + svg + '</div>';
          G('bdOut').querySelectorAll('[data-b]').forEach(b => b.onclick = () => copyText(b.dataset.b === 'link' ? link : text, b.dataset.b === 'link' ? 'Link WA disalin' : 'Pesan disalin'));
        } catch (e) { toast(e.message, 'err'); }
      };
    } })
  });

  /* ---------- TTS ke MP3 (via /api/tts) ---------- */
  add({
    id: 'ttsmp3', cat: 'teks', name: 'TTS ke MP3', desc: 'Ubah teks jadi file MP3 yang bisa diunduh (server TTS, tanpa API key).',
    icon: '🎙️', fields: [
      { k: 'v', type: 'textarea', label: 'Teks (maks 190 karakter)', ph: 'Halo, ini pesan suara dari Whor\'Rives…', rows: 4 },
      { k: 'tl', label: 'Bahasa', type: 'select', opts: [['id', 'Indonesia'], ['jv', 'Jawa'], ['su', 'Sunda'], ['en', 'English']], def: 'id' }
    ],
    run: ({ v, tl }) => {
      const q = String(v || '').trim();
      if (!q) throw new Error('Tulis teksnya dulu');
      if (q.length > 190) throw new Error('Maksimal 190 karakter — pecah jadi beberapa bagian');
      const lang = ['id', 'jv', 'su', 'en'].includes(tl) ? tl : 'id';
      return {
        type: 'media', title: 'Hasil TTS', sub: q.slice(0, 40) + (q.length > 40 ? '…' : ''),
        items: [{ kind: 'audio', url: '/api/tts?tl=' + lang + '&q=' + encodeURIComponent(q), name: 'tts-' + lang + '.mp3', label: 'Audio MP3', direct: true }]
      };
    }
  });

  window.WR_EXTRA = R;
})();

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

/* ---------- mode fokus ---------- */
(function focusMode() {
  const tb = document.querySelector('.topbar');
  if (!tb) return;
  const href = document.getElementById('themeBtn');
  const b = document.createElement('button');
  b.id = 'focusBtn'; b.type = 'button'; b.title = 'Mode fokus (F)';
  b.className = href ? href.className : 'ic-btn';
  b.innerHTML = ICO.target;
  tb.insertBefore(b, href || null);
  const set = on => {
    document.body.classList.toggle('focusmode', on);
    b.classList.toggle('on', on);
    if (S) { S.focus = on; try { saveS(); } catch {} }
    toast(on ? 'Mode fokus nyala — tinggal cari tool' : 'Mode fokus mati');
  };
  b.onclick = () => set(!document.body.classList.contains('focusmode'));
  if (S && S.focus) set(true);
  document.addEventListener('keydown', e => {
    if (e.key === 'f' && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !palette.classList.contains('show') && !document.querySelector('.modal.show')) set(!document.body.classList.contains('focusmode'));
  });
})();

/* ---------- drag & drop file ke mana aja ---------- */
(function dnd() {
  const ov = document.createElement('div');
  ov.id = 'dropOv'; ov.innerHTML = '<div class="drop-card"><b>◎ Lepas di sini</b><small>Gambar → resize/kompres · .json → JSON rapi · .csv → Excel · .md/.txt → Markdown</small></div>';
  document.body.appendChild(ov);
  let depth = 0;
  window.addEventListener('dragenter', e => { if ([...e.dataTransfer.types].includes('Files')) { depth++; ov.classList.add('on'); } });
  window.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
  window.addEventListener('dragleave', e => { if (--depth <= 0) { depth = 0; ov.classList.remove('on'); } });
  window.addEventListener('drop', async e => {
    const f = e.dataTransfer.files && e.dataTransfer.files[0];
    if (!f) return;
    e.preventDefault(); depth = 0; ov.classList.remove('on');
    const dropIn = el => { const dt = new DataTransfer(); dt.items.add(f); el.files = dt.files; el._file = f; el.dispatchEvent(new Event('change', { bubbles: true })); };
    const open = id => new Promise(r => { openTool(id); setTimeout(r, 260); });
    if (f.type.startsWith('image/')) {
      const existing = document.querySelector('#drForm input[type=file]');
      if (existing && drawer.classList.contains('open')) { dropIn(existing); toast('Gambar masuk ke ' + (cur ? cur.name : 'tool')); return; }
      await open('resize');
      const inp = document.querySelector('#drForm input[type=file]');
      if (inp) { dropIn(inp); toast('Gambar kebuka di tool gambar'); }
      return;
    }
    const nm = (f.name || '').toLowerCase();
    if (nm.endsWith('.json')) { await open('jsonfmt'); const ta = document.querySelector('#drForm textarea'); if (ta) { ta.value = await f.text(); } return; }
    if (nm.endsWith('.csv')) { await open('csv2xls'); const ta = document.querySelector('#drForm textarea'); if (ta) { ta.value = await f.text(); } return; }
    if (nm.endsWith('.md') || nm.endsWith('.txt')) { await open('md2html'); const ta = document.querySelector('#drForm textarea'); if (ta) { ta.value = await f.text(); } return; }
    await open('hash');
  });
})();

/* ---------- avatar generator + cover preset + kartu story + papan lokal ---------- */
const AV_STYLES = [
  ['blob', '#c9f74a', '#0f172a'], ['ring', '#8b7bff', '#1e1b4b'], ['grid', '#38bdf8', '#082f49'], ['wave', '#fbbf24', '#3b1d00'], ['beam', '#f472b6', '#3d0d2b'], ['dot', '#4ade80', '#062e1c']
];
function makeAvatar(name, styleIdx) {
  const ini = (name || 'Tamu').trim().split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toUpperCase() || 'T';
  const st = AV_STYLES[(styleIdx == null ? (P.avStyle || 0) : styleIdx) % AV_STYLES.length];
  const [mode, c1, c2] = st;
  let deco = '';
  if (mode === 'blob') deco = '<circle cx="200" cy="70" r="120" fill="' + c1 + '" opacity=".35"/><circle cx="60" cy="230" r="90" fill="' + c1 + '" opacity=".25"/>';
  else if (mode === 'ring') deco = '<circle cx="128" cy="128" r="150" fill="none" stroke="' + c1 + '" stroke-width="36" opacity=".5"/><circle cx="128" cy="128" r="98" fill="none" stroke="' + c1 + '" stroke-width="10" opacity=".5"/>';
  else if (mode === 'grid') deco = Array.from({ length: 36 }, (_, i) => '<rect x="' + ((i % 6) * 52) + '" y="' + (Math.floor(i / 6) * 52) + '" width="44" height="44" rx="10" fill="' + c1 + '" opacity="' + (0.08 + ((i * 7) % 5) / 30) + '"/>').join('');
  else if (mode === 'wave') deco = '<path d="M0 180 Q64 130 128 180 T256 180 V256 H0Z" fill="' + c1 + '" opacity=".35"/><path d="M0 210 Q64 160 128 210 T256 210 V256 H0Z" fill="' + c1 + '" opacity=".25"/>';
  else if (mode === 'beam') deco = '<polygon points="0,0 256,0 200,256 0,180" fill="' + c1 + '" opacity=".3"/><polygon points="60,0 180,0 120,256 0,256" fill="' + c1 + '" opacity=".18"/>';
  else deco = Array.from({ length: 60 }, (_, i) => '<circle cx="' + ((i * 53) % 256) + '" cy="' + ((i * 97) % 256) + '" r="' + (2 + (i % 4) * 2) + '" fill="' + c1 + '" opacity=".3"/>').join('');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c2 + '"/><stop offset="1" stop-color="#0b0f14"/></linearGradient></defs><rect width="256" height="256" fill="url(#g)"/>' + deco + '<text x="128" y="128" text-anchor="middle" dominant-baseline="central" font-family="Instrument Serif,Georgia,serif" font-size="118" font-weight="700" fill="' + c1 + '">' + ini + '</text></svg>';
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
function makeCover(i) {
  const presets = [['#c9f74a', '#0a3b1f', '#020617'], ['#8b7bff', '#2a1e6b', '#05040f'], ['#38bdf8', '#0c3050', '#020617'], ['#fbbf24', '#4a2c00', '#120a00'], ['#f472b6', '#48103a', '#0d0209'], ['#22d3ee', '#083b45', '#001014']];
  const [a, b, c] = presets[i % presets.length];
  const cv = document.createElement('canvas'); cv.width = 1200; cv.height = 420;
  const x = cv.getContext('2d');
  const g = x.createLinearGradient(0, 0, 1200, 420);
  g.addColorStop(0, b); g.addColorStop(0.55, c); g.addColorStop(1, b);
  x.fillStyle = g; x.fillRect(0, 0, 1200, 420);
  const rg = x.createRadialGradient(900, 80, 10, 900, 80, 520);
  rg.addColorStop(0, a + 'cc'); rg.addColorStop(1, 'transparent');
  x.fillStyle = rg; x.fillRect(0, 0, 1200, 420);
  x.strokeStyle = a + '33'; x.lineWidth = 2;
  for (let k = 0; k < 10; k++) { x.beginPath(); x.moveTo(k * 140 - 100, 420); x.lineTo(k * 140 + 120, 0); x.stroke(); }
  return cv.toDataURL('image/jpeg', 0.72);
}
function pfActionBar() {
  const cover = document.getElementById('pfCover');
  const profView = document.getElementById('view-profile');
  if (!cover || !profView || document.getElementById('pfActs')) return;
  const bar = document.createElement('div');
  bar.id = 'pfActs'; bar.className = 'pf-acts';
  bar.innerHTML = '<button class="btn sm" data-a="av">Avatar</button><button class="btn sm" data-a="cover">Cover</button><button class="btn sm" data-a="story">Kartu story</button><button class="btn sm" data-a="lb">Papan lokal</button>';
  cover.parentNode.insertBefore(bar, cover.nextSibling);
  bar.querySelector('[data-a="av"]').onclick = () => {
    P.avStyle = ((P.avStyle == null ? 0 : P.avStyle) + 1) % AV_STYLES.length;
    P.av = makeAvatar(P.name, P.avStyle);
    try { saveP(); } catch {}
    if (typeof renderUser === 'function') renderUser();
    toast('Avatar baru dipasang');
  };
  bar.querySelector('[data-a="cover"]').onclick = () => {
    P.coverIdx = ((P.coverIdx == null ? -1 : P.coverIdx) + 1) % 6;
    P.cover = makeCover(P.coverIdx);
    try { saveP(); } catch {}
    if (typeof renderUser === 'function') renderUser();
    toast('Cover diganti');
  };
  bar.querySelector('[data-a="story"]').onclick = storyCard;
  bar.querySelector('[data-a="lb"]').onclick = leaderboard;
}
function modalShell(id, html) {
  let m = document.getElementById(id);
  if (m) m.remove();
  m = document.createElement('div');
  m.id = id; m.className = 'wr-modal show';
  m.innerHTML = '<div class="wr-modal-card">' + html + '<button class="wr-modal-x" type="button">✕</button></div>';
  document.body.appendChild(m);
  m.querySelector('.wr-modal-x').onclick = () => m.remove();
  m.addEventListener('click', e => { if (e.target === m) m.remove(); });
  return m;
}
function storyCard() {
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
  const x = cv.getContext('2d');
  const liar = typeof lvlInfo === 'function' ? lvlInfo(P.xp || 0) : { l: 1 };
  const acc = (S && S.accent) || '#c9f74a';
  const g = x.createLinearGradient(0, 0, 1080, 1920);
  g.addColorStop(0, '#05070a'); g.addColorStop(0.55, '#0b1220'); g.addColorStop(1, '#05070a');
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
  const rg = x.createRadialGradient(860, 260, 20, 860, 260, 760);
  rg.addColorStop(0, acc + '55'); rg.addColorStop(1, 'transparent');
  x.fillStyle = rg; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = '#ffffff10'; x.strokeStyle = '#ffffff18'; x.lineWidth = 3;
  const card = (cx, cy, w, h) => { x.beginPath(); x.roundRect(cx, cy, w, h, 48); x.fill(); x.stroke(); };
  card(80, 620, 920, 1120);
  const ini = (P.name || 'Tamu').trim().split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toUpperCase() || 'T';
  const ag = x.createLinearGradient(440, 300, 640, 520); ag.addColorStop(0, acc); ag.addColorStop(1, '#0b1220');
  x.fillStyle = ag; x.beginPath(); x.arc(540, 420, 130, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#05070a'; x.font = '700 110px Georgia, serif'; x.textAlign = 'center'; x.fillText(ini, 540, 462);
  x.fillStyle = '#fff'; x.font = '700 76px Georgia, serif'; x.fillText((P.name || 'Tamu').slice(0, 16), 540, 720);
  x.fillStyle = acc; x.font = '600 40px system-ui, sans-serif'; x.fillText('@' + (P.handle || 'tamu') + ' · Lv ' + liar.l + ' ' + (typeof rankOf === 'function' ? rankOf(liar.l) : ''), 540, 790);
  const stats = [['XP', (P.xp || 0).toLocaleString('id-ID')], ['Streak', (P.streak || 0) + ' hari'], ['Pakai tool', (P.runs || 0) + '×'], ['Favorit', String((P.favs || []).length)]];
  stats.forEach((s, i) => {
    const cx = 170 + (i % 2) * 380, cy = 900 + Math.floor(i / 2) * 210;
    x.fillStyle = '#ffffff10'; x.beginPath(); x.roundRect(cx, cy, 350, 170, 30); x.fill();
    x.fillStyle = '#9aa4b2'; x.font = '600 30px system-ui, sans-serif'; x.textAlign = 'left'; x.fillText(s[0], cx + 34, cy + 62);
    x.fillStyle = '#fff'; x.font = '700 58px system-ui, sans-serif'; x.fillText(s[1], cx + 34, cy + 132);
  });
  x.textAlign = 'center'; x.fillStyle = '#9aa4b2'; x.font = '600 34px system-ui, sans-serif'; x.fillText("Whor'Rives — warung tool online", 540, 1540);
  x.fillStyle = '#ffffff22'; x.beginPath(); x.roundRect(80, 1600, 920, 150, 36); x.fill();
  x.fillStyle = '#fff'; x.font = '600 36px system-ui, sans-serif'; x.fillText('161+ tool gratis, jalan di browser', 540, 1660);
  x.fillStyle = '#9aa4b2'; x.font = '400 28px system-ui, sans-serif'; x.fillText('whor-rives.vercel.app — bikin sendiri, gratis', 540, 1710);
  const url = cv.toDataURL('image/png');
  const m = modalShell('storyModal', '<h3>Kartu Story</h3><img src="' + url + '" alt="kartu story" style="width:100%;max-height:60vh;object-fit:contain;border-radius:14px;background:#000">' +
    '<div class="row gap" style="margin-top:12px"><a class="btn solid" download="whor-story.png" href="' + url + '">↓ Unduh PNG</a><button class="btn" data-sh="1" type="button">↗ Bagikan</button></div>');
  m.querySelector('[data-sh]').onclick = async () => {
    try {
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], 'whor-story.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: 'Whor\'Rives' });
      else toast('Share file nggak didukung di browser ini — unduh aja PNG-nya', 'warn');
    } catch (e) { if (e.name !== 'AbortError') toast('Share gagal', 'err'); }
  };
}
function boardRead() { try { return JSON.parse(localStorage.getItem('wr-board') || '[]'); } catch { return []; } }
function boardUpsert() {
  try {
    const b = boardRead().filter(x => x.h !== (P.handle || 'tamu'));
    b.push({ h: P.handle || 'tamu', n: P.name || 'Tamu', xp: P.xp || 0, lv: (typeof lvlInfo === 'function' ? lvlInfo(P.xp || 0).l : 1), runs: P.runs || 0, me: 0, ts: Date.now() });
    const sorted = b.sort((a, c) => c.xp - a.xp).slice(0, 12);
    sorted.forEach(x => x.me = x.h === (P.handle || 'tamu') ? 1 : 0);
    localStorage.setItem('wr-board', JSON.stringify(sorted));
  } catch {}
}
function leaderboard() {
  boardUpsert();
  const b = boardRead().sort((a, c) => c.xp - a.xp);
  const rows = b.map((x, i) => '<div class="lb-row' + (x.me ? ' me' : '') + '"><span class="lb-rank">' + (i === 0 ? '01' : i === 1 ? '02' : i === 2 ? '03' : '#' + (i + 1)) + '</span><div class="lb-who"><b>' + esc(x.n) + '</b><small>@' + esc(x.h) + ' · Lv ' + x.lv + ' · ' + x.runs + '× pakai tool</small></div><span class="lb-xp">' + (x.xp || 0).toLocaleString('id-ID') + ' XP</span></div>').join('');
  modalShell('lbModal', '<h3>' + ICO.trophy + ' Papan Peringkat Lokal</h3><p class="dim">Disimpan di browser ini aja — profil yang pernah kamu buka bakal muncul di sini.</p>' + (rows || '<p class="dim">Belum ada profil lain.</p>'));
}

/* ---------- onboarding 3 langkah ---------- */
function onboarding() {
  if (localStorage.getItem('wr-onboard') === '1') return;
  /* gerbang login dulu: jangan pernah muncul di belakang layar terkunci */
  if (document.body.classList.contains('locked') || !document.getElementById('gate').classList.contains('off')) { window.__wrOnboardPending = true; return; }
  let step = 0, pick = [];
  const popIds = TOOLS.slice(0, 40).filter(t => t.cat !== 'all').slice(0, 18);
  const ov = document.createElement('div');
  ov.id = 'onb'; ov.className = 'wr-modal show';
  document.body.appendChild(ov);
  const draw = () => {
    if (step === 0) {
      ov.innerHTML = '<div class="wr-modal-card onb-card"><span class="onb-step">Langkah 1 / 3</span><h3>Pilih warna aksen</h3><p class="dim">Bisa diganti kapan aja di Pengaturan.</p><div class="onb-acc">' + ACCENTS.slice(0, 6).map(c => '<button type="button" class="sw' + (c === S.accent ? ' on' : '') + '" data-c="' + c + '" style="--c:' + c + '"></button>').join('') + '</div><div class="row gap" style="margin-top:16px"><button class="btn solid" data-next="1" type="button">Lanjut →</button><button class="btn" data-skip="1" type="button">Lewati</button></div></div>';
      ov.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { S.accent = b.dataset.c; if (typeof saveS === 'function') saveS(); if (typeof applyLook === 'function') applyLook(); ov.querySelectorAll('.sw').forEach(x => x.classList.toggle('on', x === b)); });
      ov.querySelector('[data-next]').onclick = () => { step = 1; draw(); };
      ov.querySelector('[data-skip]').onclick = finish;
    } else if (step === 1) {
      ov.innerHTML = '<div class="wr-modal-card onb-card"><span class="onb-step">Langkah 2 / 3</span><h3>Pin 3 tool favorit</h3><p class="dim">Biar sekali klik langsung kebuka dari beranda.</p><div class="onb-grid">' + popIds.map(t => '<button type="button" class="onb-tool' + (pick.includes(t.id) ? ' on' : '') + '" data-t="' + t.id + '"><i>' + t.icon + '</i>' + esc(t.name) + '</button>').join('') + '</div><div class="row gap" style="margin-top:16px"><button class="btn solid" data-next="1" type="button">Lanjut →</button><button class="btn" data-skip="1" type="button">Lewati</button></div></div>';
      ov.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
        const id = b.dataset.t;
        if (pick.includes(id)) pick = pick.filter(x => x !== id);
        else { if (pick.length >= 3) { toast('Maksimal 3 pin, lepas salah satu dulu', 'warn'); return; } pick.push(id); }
        b.classList.toggle('on');
      });
      ov.querySelector('[data-next]').onclick = () => { if (pick.length) { P.pins = pick.slice(); try { saveP(); } catch {} } step = 2; draw(); };
      ov.querySelector('[data-skip]').onclick = finish;
    } else {
      ov.innerHTML = '<div class="wr-modal-card onb-card onb-done"><span class="onb-step">Langkah 3 / 3</span><h3>Siap dipakai</h3><p class="dim">Tekan <kbd>/</kbd> buat cari tool, <b>Ctrl/⌘+K</b> buat command palette, <b>?</b> buat daftar shortcut.<br>Dari HP: Share → Tambahkan ke Layar Utama buat mode app.</p><button class="btn solid" data-fin="1" type="button">Mulai jelajah</button></div>';
      ov.querySelector('[data-fin]').onclick = finish;
    }
  };
  function finish() { localStorage.setItem('wr-onboard', '1'); ov.remove(); if (typeof renderGrid === 'function') renderGrid(); }
  draw();
}

/* ---------- sinkron profil + feedback ke server (kalau jalan di Vercel) ---------- */
async function pullProfile() {
  if (typeof apiReq !== 'function') return;
  try {
    const d = await apiReq('/api/profile');
    const r = d && (d.user || d.profile || d);
    if (!r) return;
    let changed = false;
    if ((r.xp || 0) > (P.xp || 0)) { P.xp = r.xp; changed = true; }
    if ((r.streak || 0) > (P.streak || 0)) { P.streak = r.streak; changed = true; }
    if ((r.runs || 0) > (P.runs || 0)) { P.runs = r.runs; changed = true; }
    if (Array.isArray(r.favs) && r.favs.length > (P.favs || []).length) { P.favs = r.favs; changed = true; }
    if (Array.isArray(r.posts) && !(P.posts || []).length && r.posts.length) { P.posts = r.posts; changed = true; }
    if (changed) { try { saveP(); } catch {} if (typeof renderUser === 'function') renderUser(); if (typeof renderGrid === 'function') renderGrid(); }
  } catch (e) { /* offline / belum login */ }
}
const fbBtn = document.getElementById('fbSend');
if (fbBtn) fbBtn.addEventListener('click', () => {
  if (typeof apiReq !== 'function') return;
  const t = (document.getElementById('fbType') || {}).value || 'umum';
  const m = ((document.getElementById('fbMsg') || {}).value || '').trim();
  if (!m) return;
  apiReq('/api/feedback', { method: 'POST', body: JSON.stringify({ type: t, msg: m, page: location.hash || '#tools', ua: navigator.userAgent.slice(0, 120) }) }).then(() => {
    const b = document.getElementById('fbSend'); if (b) { const old = b.textContent; b.textContent = '✓ Terkirim ke server'; setTimeout(() => b.textContent = old, 2200); }
  }).catch(() => {});
});

/* ---------- gabung extra-tools + tool baru v5 ---------- */
(window.WR_EXTRA || []).forEach(t => { if (!TOOLS.some(x => x.id === t.id)) TOOLS.push(t); });


/* swatch berbayar level */
function paintSwatches5() {
  const sw = $('#swatches');
  if (!sw) return;
  const lv = typeof lvlInfo === 'function' ? lvlInfo(P.xp || 0).l : 1;
  sw.innerHTML = ACCENTS.map(c => {
    const need = LVLOCK[c] || 1;
    const lock = lv < need;
    return '<button type="button" class="swatch' + (c.toLowerCase() === S.accent.toLowerCase() ? ' on' : '') + (lock ? ' lock' : '') + '" data-acc="' + c + '" ' + (lock ? 'disabled' : '') + ' style="background:' + c + '" aria-label="Aksen ' + c + '">' + (lock ? '<span>Lv ' + need + '</span>' : '') + '</button>';
  }).join('');
}
const _ssu5b = syncSettingUI;
syncSettingUI = function () { _ssu5b(); paintSwatches5(); };

/* ============================================================
   Whor'Rives — sosial: Story, DM, Script Bot, Whor CS
   (semua ikon elemen, tanpa emoji)
   ============================================================ */

const SOC_ICO = {
  close: '<i data-ico="close"></i>',
  mail: '<i data-ico="mail"></i>',
  file: '<i data-ico="file"></i>',
  upload: '<i data-ico="upload"></i>',
  lock: '<i data-ico="lock"></i>',
  trash: '<i data-ico="trash"></i>',
  eye: '<i data-ico="eye"></i>',
  edit: '<i data-ico="edit"></i>',
  down: '<i data-ico="download"></i>',
  back: '<i data-ico="back"></i>',
  send: '<i data-ico="send"></i>'
};
const socAv = (name, pp, cls) => {
  const n = String(name || '?').trim();
  const has = typeof pp === 'string' && /^data:image\//.test(pp);
  return '<span class="soc-av ' + (cls || '') + '">' + (has ? '<img src="' + pp + '" alt="">' : esc(n.charAt(0).toUpperCase() || '?')) + '</span>';
};
const socAgo = ts => {
  const d = Math.max(0, Date.now() - (Number(ts) || 0));
  if (d < 60000) return 'baru saja';
  if (d < 3600000) return Math.floor(d / 60000) + ' menit lalu';
  if (d < 86400000) return Math.floor(d / 3600000) + ' jam lalu';
  return Math.floor(d / 86400000) + ' hari lalu';
};
const socFmtSize = n => {
  n = Number(n) || 0;
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  return (n / 1048576).toFixed(2) + ' MB';
};
const socErr = async r => {
  try { const j = await r.json(); return j.error || ('Gagal (' + r.status + ')'); }
  catch (e) { return 'Gagal (' + r.status + ')'; }
};
const socJson = (url, opt) => fetch(url, Object.assign({ headers: { 'content-type': 'application/json' }, credentials: 'same-origin' }, opt || {}));

function socBind() {
  document.addEventListener('click', e => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const cl = t.closest('[data-soc-close]');
    if (cl) { const ov = cl.closest('.soc-ov, .sry-view, .dm-ov'); if (ov) ov.classList.remove('show'); return; }
    if (t.closest('#dmBtn')) { openDM(); return; }
    if (t.closest('#dmClose')) { closeDM(); return; }
    if (t.closest('#dmBack')) { const box = $('#dmBox'); if (box) box.classList.remove('chat'); return; }
    const du = t.closest('[data-dm-u]');
    if (du) { openChat(du.dataset.dmU); return; }
    const sry = t.closest('[data-sry-open]');
    if (sry) { openStory(Number(sry.dataset.sryOpen)); return; }
    if (t.closest('[data-sry-add]')) { openStoryAdd(); return; }
    if (t.closest('#sryPrev')) { stepStory(-1); return; }
    if (t.closest('#sryNext')) { stepStory(1); return; }
    if (t.closest('#sryClose')) { closeStory(); return; }
    const bg = t.closest('[data-sry-bg]');
    if (bg) {
      const host = bg.closest('#sryForm'); if (!host) return;
      host.querySelectorAll('[data-sry-bg]').forEach(b => b.classList.toggle('on', b === bg));
      host.dataset.bg = bg.dataset.sryBg;
      return;
    }
    const sbCat = t.closest('[data-sb-cat]');
    if (sbCat) { sbState.cat = sbCat.dataset.sbCat; sbLoad(); return; }
    const sbAct = t.closest('[data-sb-act]');
    if (sbAct) { sbAction(sbAct.dataset.sbAct, sbAct.dataset.id); return; }
    const sbCard = t.closest('.sbx-card[data-sb-toggle]');
    if (sbCard) {
      const open = sbCard.classList.toggle('open');
      sbCard.setAttribute('aria-expanded', String(open));
      return;
    }
    if (t.closest('#sbxLogin')) { sbState.owner ? sbLogout() : sbOpenLogin(); return; }
    if (t.closest('#sbxAdd')) { sbOpenForm(); return; }
    if (t.closest('#sbxBackup')) { sbBackupAll(); return; }
    if (t.closest('#csBtn')) { toggleCS(); return; }
    if (t.closest('#csClose')) { toggleCS(false); return; }
    const sug = t.closest('[data-cs-sug]');
    if (sug) { csSend(sug.dataset.csSug); return; }
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target instanceof Element ? e.target.closest('.sbx-card[data-sb-toggle]') : null;
    if (!card || e.target.closest('[data-sb-act], button, a')) return;
    e.preventDefault(); card.click();
  });

  document.addEventListener('submit', e => {
    const f = e.target;
    if (!(f instanceof HTMLFormElement)) return;
    if (f.id === 'dmFind') {
      e.preventDefault();
      const inp = $('#dmFindIn'); const u = inp ? inp.value.trim().toLowerCase() : '';
      if (!u) return;
      dmFind(u);
      return;
    }
    if (f.id === 'dmForm') { e.preventDefault(); dmSend(); return; }
    if (f.id === 'sryForm') { e.preventDefault(); srySubmit(f); return; }
    if (f.id === 'sbForm') { e.preventDefault(); sbSave(f); return; }
    if (f.id === 'sbLoginForm') { e.preventDefault(); sbLogin(f); return; }
    if (f.id === 'csForm') { e.preventDefault(); const inp = $('#csIn'); if (inp) csSend(inp.value); return; }
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const dm = $('#dmOv'); if (dm && dm.classList.contains('show')) { closeDM(); return; }
    const st = $('#sryView'); if (st && st.classList.contains('show')) { closeStory(); return; }
    const ovs = $$('.soc-ov.show'); if (ovs.length) { ovs[ovs.length - 1].classList.remove('show'); return; }
  });
}

/* ============================ STORY ============================ */
const SRY_BG = [
  'linear-gradient(160deg,#25401f,#0f1c14 55%,#1f3b46)',
  'linear-gradient(160deg,#3b1f3a,#171020 60%,#4a2a1c)',
  'linear-gradient(160deg,#173a55,#0d1726 55%,#2d3c1e)',
  'linear-gradient(160deg,#4a2f1a,#1c120c 60%,#263a46)',
  'linear-gradient(160deg,#28311f,#10140f 55%,#4b3a18)',
  'linear-gradient(160deg,#2c2240,#120f1c 60%,#1e3b33)'
];
let sryState = { list: [], idx: 0, timer: null };

async function loadStories() {
  try {
    const r = await socJson('/api/social?k=stories');
    if (!r.ok) return;
    const d = await r.json();
    sryState.list = Array.isArray(d.stories) ? d.stories : [];
    renderStoryBar();
  } catch (e) {}
}

function renderStoryBar() {
  const host = $('#storyBar'); if (!host) return;
  const me = sessionUser ? sessionUser.username.toLowerCase() : null;
  const list = sryState.list.slice().sort((a, b) => {
    const am = a.user === me ? 1 : 0, bm = b.user === me ? 1 : 0;
    if (am !== bm) return bm - am;
    return (b.ts || 0) - (a.ts || 0);
  });
  let html = '<button class="sry-item sry-add" type="button" data-sry-add aria-label="Bikin cerita">' +
    '<span class="sry-ring sry-plus"><i data-ico="plus"></i></span><span class="sry-name">Bikin cerita</span></button>';
  html += list.map((s, i) => {
    const active = me && s.user === me;
    const seen = s.seen && !active;
    return '<button class="sry-item' + (seen ? ' seen' : '') + '" type="button" data-sry-open="' + i + '" aria-label="Cerita ' + esc(s.name) + '">' +
      '<span class="sry-ring">' + socAv(s.name) + '</span>' +
      '<span class="sry-name">' + (active ? 'Cerita lu' : esc(s.name)) + '</span></button>';
  }).join('');
  host.innerHTML = html;
  hydrateIcons(host);
}

function openStoryAdd() {
  if (!sessionUser) {
    toast('Masuk dulu di halaman Profil buat bikin cerita');
    showView('profile');
    setTimeout(() => { const i = $('#accUser'); if (i) i.focus(); }, 380);
    return;
  }
  const ov = $('#sryAdd'); if (!ov) return;
  const f = $('#sryForm'); if (!f) return;
  const ta = $('#sryText'); if (ta) ta.value = '';
  f.dataset.bg = '0';
  f.querySelectorAll('[data-sry-bg]').forEach(b => b.classList.toggle('on', b.dataset.sryBg === '0'));
  const c = $('#sryCount'); if (c) c.textContent = '0 / 280';
  ov.classList.add('show');
  setTimeout(() => { if (ta) ta.focus(); }, 120);
}

async function srySubmit(f) {
  const ta = $('#sryText');
  const text = ta ? ta.value.trim() : '';
  if (!text) { toast('Tulis dulu isi ceritanya'); return; }
  const btn = f.querySelector('button[type=submit]');
  if (btn) btn.disabled = true;
  try {
    const r = await socJson('/api/social?k=stories', { method: 'POST', body: JSON.stringify({ action: 'add', text, bg: Number(f.dataset.bg) || 0 }) });
    if (!r.ok) { toast(await socErr(r), 'err'); return; }
    f.closest('.soc-ov').classList.remove('show');
    toast('Cerita lu udah tayang 24 jam');
    await loadStories();
  } catch (e) { toast('Gagal posting cerita', 'err'); }
  finally { if (btn) btn.disabled = false; }
}

function openStory(idx) {
  const me = sessionUser ? sessionUser.username.toLowerCase() : null;
  const list = sryState.list.slice().sort((a, b) => {
    const am = a.user === me ? 1 : 0, bm = b.user === me ? 1 : 0;
    if (am !== bm) return bm - am;
    return (b.ts || 0) - (a.ts || 0);
  });
  if (!list.length) return;
  sryState.sorted = list;
  sryState.idx = Math.max(0, Math.min(list.length - 1, idx));
  const ov = $('#sryView'); if (!ov) return;
  ov.classList.add('show');
  paintStory();
  markStorySeen();
}

function paintStory() {
  const s = (sryState.sorted || [])[sryState.idx]; if (!s) return;
  const card = $('#sryCard'); if (!card) return;
  card.style.background = SRY_BG[s.bg] || SRY_BG[0];
  const who = $('#sryWho');
  if (who) who.innerHTML = socAv(s.name, '', 'sm') + '<div><b>' + esc(s.name) + '</b><small>' + socAgo(s.ts) + '</small></div>';
  const txt = $('#sryBody');
  if (txt) { txt.textContent = s.text; txt.classList.remove('in'); void txt.offsetWidth; txt.classList.add('in'); }
  const cnt = $('#sryViews');
  if (cnt) cnt.textContent = (s.views || 0) + ' dilihat';
  const dots = $('#sryDots');
  if (dots) dots.innerHTML = (sryState.sorted || []).map((_, i) => {
    const cls = i < sryState.idx ? 'done' : (i === sryState.idx ? 'now' : '');
    return '<span class="sry-dot ' + cls + '"><i style="animation-duration:6s"></i></span>';
  }).join('');
  $('#sryIdx').textContent = (sryState.idx + 1) + ' / ' + sryState.sorted.length;
  const del = $('#sryDel');
  if (del) del.hidden = !(sessionUser && s.user === sessionUser.username.toLowerCase());
  clearTimeout(sryState.timer);
  sryState.timer = setTimeout(() => stepStory(1), 6000);
}

async function markStorySeen() {
  const s = (sryState.sorted || [])[sryState.idx]; if (!s) return;
  if (s.seen) return;
  s.seen = true;
  try {
    const r = await socJson('/api/social?k=stories', { method: 'POST', body: JSON.stringify({ action: 'view', id: s.id }) });
    if (r.ok) {
      const d = await r.json();
      if (typeof d.views === 'number') { s.views = d.views; const c = $('#sryViews'); if (c) c.textContent = d.views + ' dilihat'; }
    }
  } catch (e) {}
  renderStoryBar();
}

function stepStory(dir) {
  const list = sryState.sorted || [];
  if (!list.length) return;
  const n = sryState.idx + dir;
  if (n < 0) { sryState.idx = 0; paintStory(); return; }
  if (n >= list.length) { closeStory(); return; }
  sryState.idx = n;
  paintStory();
  markStorySeen();
}

function closeStory() {
  clearTimeout(sryState.timer);
  const ov = $('#sryView'); if (ov) ov.classList.remove('show');
}

async function sryDelete() {
  const s = (sryState.sorted || [])[sryState.idx]; if (!s) return;
  if (!confirm('Hapus cerita ini?')) return;
  try {
    const r = await socJson('/api/social?k=stories', { method: 'POST', body: JSON.stringify({ action: 'delete', id: s.id }) });
    if (!r.ok) { toast(await socErr(r), 'err'); return; }
    toast('Cerita dihapus');
    sryState.list = sryState.list.filter(x => x.id !== s.id);
    sryState.sorted = (sryState.sorted || []).filter(x => x.id !== s.id);
    if (!sryState.sorted.length) { closeStory(); renderStoryBar(); return; }
    sryState.idx = Math.min(sryState.idx, sryState.sorted.length - 1);
    paintStory(); markStorySeen(); renderStoryBar();
  } catch (e) { toast('Gagal hapus cerita', 'err'); }
}
window.addEventListener('sry-del', sryDelete);

/* ============================ DM ============================ */
let dmState = { peer: null, msgs: [], threads: [], poll: null, timer: null, sending: false };

function injectSocial() {
  if ($('#socRoot')) return;
  const wrap = document.createElement('div');
  wrap.id = 'socRoot';
  wrap.innerHTML = `
  <!-- STORY VIEWER -->
  <div class="sry-view" id="sryView" aria-hidden="true">
    <div class="sry-dim" data-soc-close></div>
    <div class="sry-card" id="sryCard" role="dialog" aria-modal="true" aria-label="Cerita">
      <div class="sry-top">
        <div class="sry-dots" id="sryDots"></div>
        <div class="sry-head">
          <div class="sry-who" id="sryWho"></div>
          <button class="sry-x" id="sryClose" type="button" aria-label="Tutup cerita">${SOC_ICO.close}</button>
        </div>
      </div>
      <button class="sry-zone prev" id="sryPrev" type="button" aria-label="Sebelumnya"></button>
      <button class="sry-zone next" id="sryNext" type="button" aria-label="Berikutnya"></button>
      <div class="sry-body" id="sryBody"></div>
      <div class="sry-foot"><span id="sryViews">0 dilihat</span><span id="sryIdx"></span>
        <button class="sry-del" id="sryDel" type="button" hidden>Hapus</button></div>
    </div>
  </div>

  <!-- STORY ADD -->
  <div class="soc-ov" id="sryAdd" aria-hidden="true">
    <div class="soc-dim" data-soc-close></div>
    <form class="soc-card narrow" id="sryForm" data-bg="0">
      <div class="soc-head"><b>Bikin cerita</b><button type="button" class="soc-x" data-soc-close aria-label="Tutup">${SOC_ICO.close}</button></div>
      <label class="soc-lbl" for="sryText">Isi cerita</label>
      <textarea id="sryText" class="inp soc-ta" maxlength="280" rows="4" placeholder="Lagi mikirin apa?" required></textarea>
      <div class="soc-between"><small>Hanya teks, tampil 24 jam dan bisa dilihat semua pengunjung.</small><small id="sryCount">0 / 280</small></div>
      <label class="soc-lbl">Pilih latar</label>
      <div class="sry-bgs">${SRY_BG.map((g, i) => `<button type="button" class="sry-bg" data-sry-bg="${i}" style="background:${g}" aria-label="Latar ${i + 1}"></button>`).join('')}</div>
      <button class="btn wfull" type="submit">Tayangin cerita</button>
    </form>
  </div>

  <!-- DM -->
  <div class="dm-ov" id="dmOv" aria-hidden="true">
    <div class="soc-dim" data-soc-close></div>
    <div class="dm-box" id="dmBox" role="dialog" aria-modal="true" aria-label="Pesan langsung">
      <aside class="dml">
        <div class="dml-head"><b>Pesan</b><button class="icbtn" type="button" id="dmClose" aria-label="Tutup pesan">${SOC_ICO.close}</button></div>
        <form class="dm-find" id="dmFind"><input id="dmFindIn" class="inp" type="text" placeholder="Cari username..." autocomplete="off" maxlength="20"><button class="btn sm" type="submit">Cari</button></form>
        <div class="dm-threads" id="dmThreads"></div>
      </aside>
      <section class="dmr" id="dmRoom">
        <div class="dmr-head">
          <button class="icbtn only-m" id="dmBack" type="button" aria-label="Kembali">${SOC_ICO.back}</button>
          <div class="dmr-who" id="dmWho"><span class="soc-av">?</span><div><b>Pilih obrolan</b><small>Cari username atau pilih dari daftar</small></div></div>
        </div>
        <div class="dm-msgs" id="dmMsgs"><div class="dm-empty">Belum ada obrolan yang dibuka.</div></div>
        <form class="dm-form" id="dmForm" hidden>
          <textarea id="dmIn" class="inp" rows="1" maxlength="1000" placeholder="Tulis pesan..." aria-label="Tulis pesan"></textarea>
          <button class="btn sm" type="submit" aria-label="Kirim">${SOC_ICO.send}<span>Kirim</span></button>
        </form>
      </section>
    </div>
  </div>

  <!-- CS CHAT -->
  <button class="cs-btn" id="csBtn" type="button" aria-label="Chat customer service"><i data-ico="sparkle"></i><span>Tanya CS</span></button>
  <section class="cs-panel" id="csPanel" aria-hidden="true">
    <div class="cs-head"><div class="cs-id"><span class="cs-dot"></span><div><b>Whor CS</b><small>asisten AI · siap bantu</small></div></div><button class="icbtn" type="button" id="csClose" aria-label="Tutup chat">${SOC_ICO.close}</button></div>
    <div class="cs-msgs" id="csMsgs"></div>
    <div class="cs-sugs" id="csSugs"></div>
    <form class="cs-form" id="csForm"><textarea id="csIn" class="inp" rows="1" maxlength="600" placeholder="Tanya apa aja soal Whor'Rives..." aria-label="Pesan untuk CS"></textarea><button class="btn sm" type="submit">Kirim</button></form>
  </section>

  <!-- SCRIPT BOT MODALS -->
  <div class="soc-ov" id="sbFormOv" aria-hidden="true">
    <div class="soc-dim" data-soc-close></div>
    <form class="soc-card" id="sbForm">
      <div class="soc-head"><b id="sbFormTitle">Upload script</b><button type="button" class="soc-x" data-soc-close aria-label="Tutup">${SOC_ICO.close}</button></div>
      <input type="hidden" id="sbEditId">
      <label class="soc-lbl" for="sbName">Nama script</label>
      <input id="sbName" class="inp" type="text" maxlength="80" placeholder="Contoh: Auto Sticker Bot" required>
      <label class="soc-lbl" for="sbCat">Kategori</label>
      <select id="sbCat" class="inp" required>
        <option value="telegram">Telegram</option>
        <option value="whatsapp">WhatsApp</option>
        <option value="discord">Discord</option>
      </select>
      <label class="soc-lbl" for="sbFile">File script</label>
      <input id="sbFile" class="inp" type="file" accept=".js,.mjs,.cjs,.ts,.py,.json,.zip,.txt,.sh,.md,.yml,.yaml,.php,.lua,.java,.cs,.go,.rb,.env,.conf,.toml,.xml,.html,.css">
      <small class="soc-hint" id="sbFileHint">Maksimal 15 MB. File bisa berupa .js, .zip, .py, .json, atau teks lain.</small>
      <label class="soc-lbl" for="sbFname">Nama file</label>
      <input id="sbFname" class="inp" type="text" maxlength="80" placeholder="otomatis dari file, contoh: echo.py">
      <label class="soc-lbl" for="sbDesc">Deskripsi bot</label>
      <textarea id="sbDesc" class="inp soc-ta" rows="4" maxlength="700" placeholder="Jelasin fungsi bot, cara pasang, dan kebutuhan lainnya."></textarea>
      <div class="soc-actions"><button class="btn ghost" type="button" data-soc-close>Batal</button><button class="btn" type="submit" id="sbSaveBtn">Simpan script</button></div>
    </form>
  </div>

  <div class="soc-ov" id="sbLoginOv" aria-hidden="true">
    <div class="soc-dim" data-soc-close></div>
    <form class="soc-card narrow" id="sbLoginForm">
      <div class="soc-head"><b>Login akun khusus</b><button type="button" class="soc-x" data-soc-close aria-label="Tutup">${SOC_ICO.close}</button></div>
      <p class="soc-p">Cuma akun khusus yang bisa upload, ubah, dan hapus script bot. Pengunjung lain tetap bisa lihat dan unduh.</p>
      <label class="soc-lbl" for="sbUser">Username</label>
      <input id="sbUser" class="inp" type="text" autocomplete="username" required>
      <label class="soc-lbl" for="sbPass">Password</label>
      <input id="sbPass" class="inp" type="password" autocomplete="current-password" required>
      <button class="btn wfull" type="submit">Masuk</button>
    </form>
  </div>

  <div class="soc-ov" id="sbViewOv" aria-hidden="true">
    <div class="soc-dim" data-soc-close></div>
    <div class="soc-card wide">
      <div class="soc-head"><b id="sbViewTitle">Preview script</b><button type="button" class="soc-x" data-soc-close aria-label="Tutup">${SOC_ICO.close}</button></div>
      <div id="sbViewBody"></div>
    </div>
  </div>`;
  document.body.appendChild(wrap);
  hydrateIcons(wrap);
  bindSocialInputs();
}

function bindSocialInputs() {
  const ta = $('#sryText');
  if (ta) ta.addEventListener('input', () => { const c = $('#sryCount'); if (c) c.textContent = ta.value.length + ' / 280'; });
  const del = $('#sryDel');
  if (del) del.addEventListener('click', sryDelete);
  const dmIn = $('#dmIn');
  if (dmIn) dmIn.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); dmSend(); }
  });
  const csIn = $('#csIn');
  if (csIn) csIn.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); csSend(csIn.value); }
  });
}

/* ---------- DM logic ---------- */
async function dmFetch(url, opt) {
  return socJson(url, opt);
}

async function dmRefreshBadge() {
  if (!sessionUser) { const b = $('#dmBadge'); if (b) b.hidden = true; return; }
  try {
    const r = await dmFetch('/api/social?k=dm');
    if (!r.ok) return;
    const d = await r.json();
    dmState.threads = Array.isArray(d.threads) ? d.threads : [];
    const total = dmState.threads.reduce((n, t) => n + (Number(t.unread) || 0), 0);
    const b = $('#dmBadge');
    if (b) { b.hidden = !total; b.textContent = total > 99 ? '99+' : String(total); }
    if ($('#dmOv') && $('#dmOv').classList.contains('show')) renderDMThreads();
  } catch (e) {}
}

function openDM() {
  if (!sessionUser) {
    toast('Masuk dulu buat pakai DM');
    showView('profile');
    setTimeout(() => { const i = $('#accUser'); if (i) i.focus(); }, 380);
    return;
  }
  const ov = $('#dmOv'); if (!ov) return;
  ov.classList.add('show');
  ov.setAttribute('aria-hidden', 'false');
  const box = $('#dmBox'); if (box) box.classList.remove('chat');
  dmState.peer = null; dmState.msgs = [];
  $('#dmForm').hidden = true;
  $('#dmWho').innerHTML = '<span class="soc-av">?</span><div><b>Pilih obrolan</b><small>Cari username atau pilih dari daftar</small></div>';
  $('#dmMsgs').innerHTML = '<div class="dm-empty">Belum ada obrolan yang dibuka.</div>';
  renderDMThreads();
  dmRefreshBadge();
  dmStartPoll();
}

function closeDM() {
  const ov = $('#dmOv'); if (ov) { ov.classList.remove('show'); ov.setAttribute('aria-hidden', 'true'); }
  dmStopPoll();
  const box = $('#dmBox'); if (box) box.classList.remove('chat');
  dmState.peer = null;
}

function dmStartPoll() {
  dmStopPoll();
  dmState.timer = setInterval(async () => {
    const ov = $('#dmOv');
    if (!ov || !ov.classList.contains('show')) { dmStopPoll(); return; }
    if (dmState.peer) await loadDMMessages(dmState.peer, true);
    dmRefreshBadge();
  }, 5000);
}
function dmStopPoll() { if (dmState.timer) { clearInterval(dmState.timer); dmState.timer = null; } }

function renderDMThreads() {
  const host = $('#dmThreads'); if (!host) return;
  const list = dmState.threads || [];
  if (!list.length) {
    host.innerHTML = '<div class="dm-empty small">Belum ada chat. Cari username di atas buat mulai ngobrol.</div>';
    return;
  }
  host.innerHTML = list.map(t => {
    const active = dmState.peer && dmState.peer.username.toLowerCase() === t.u;
    return '<button type="button" class="dm-t' + (active ? ' on' : '') + '" data-dm-u="' + esc(t.u) + '">' +
      socAv(t.name || t.u, t.pp) +
      '<span class="dm-t-mid"><b>' + esc(t.name || t.u) + '</b><small>' + esc(t.last || 'Mulai obrolan') + '</small></span>' +
      '<span class="dm-t-end"><small>' + (t.ts ? socAgo(t.ts) : '') + '</small>' + (t.unread ? '<i class="dm-unread">' + (t.unread > 99 ? '99+' : t.unread) + '</i>' : '') + '</span></button>';
  }).join('');
}

async function dmFind(u) {
  const box = $('#dmBox');
  try {
    const r = await dmFetch('/api/social?k=dm&find=' + encodeURIComponent(u));
    if (!r.ok) { toast(await socErr(r), 'err'); return; }
    const d = await r.json();
    const inp = $('#dmFindIn'); if (inp) inp.value = '';
    if (box) box.classList.add('chat');
    await openChat(d.user.username);
  } catch (e) { toast('Gagal mencari akun', 'err'); }
}

async function openChat(u) {
  const box = $('#dmBox');
  if (box) box.classList.add('chat');
  dmState.peer = { username: u, pp: '', bio: '' };
  const host = $('#dmMsgs'); if (host) host.innerHTML = '<div class="dm-empty">Memuat pesan...</div>';
  await loadDMMessages(u, false);
  const inp = $('#dmIn'); if (inp) setTimeout(() => inp.focus(), 80);
}

async function loadDMMessages(u, silent) {
  try {
    const r = await dmFetch('/api/social?k=dm&with=' + encodeURIComponent(u));
    if (!r.ok) {
      if (!silent) { const host = $('#dmMsgs'); if (host) host.innerHTML = '<div class="dm-empty">' + esc(await socErr(r)) + '</div>'; }
      return;
    }
    const d = await r.json();
    dmState.peer = d.peer;
    const msgs = Array.isArray(d.messages) ? d.messages : [];
    const changed = msgs.length !== dmState.msgs.length || (msgs.length && dmState.msgs.length && msgs[msgs.length - 1].id !== dmState.msgs[dmState.msgs.length - 1].id);
    dmState.msgs = msgs;
    if (changed || !silent) {
      renderDMMessages();
      if (!silent) {
        const t = dmState.threads.find(x => x.u.toLowerCase() === u.toLowerCase());
        if (t) t.unread = 0;
        dmRefreshBadge();
      }
    }
    const who = $('#dmWho');
    if (who) who.innerHTML = socAv(d.peer.username, d.peer.pp) + '<div><b>' + esc(d.peer.username) + '</b><small>' + esc(d.peer.bio || 'Pengguna Whor\'Rives') + '</small></div>';
    const f = $('#dmForm'); if (f) f.hidden = false;
  } catch (e) { if (!silent) { const host = $('#dmMsgs'); if (host) host.innerHTML = '<div class="dm-empty">Koneksi bermasalah.</div>'; } }
}

function renderDMMessages() {
  const host = $('#dmMsgs'); if (!host || !dmState.peer) return;
  const me = sessionUser ? sessionUser.username.toLowerCase() : '';
  if (!dmState.msgs.length) {
    host.innerHTML = '<div class="dm-empty">Belum ada pesan. Sapa @' + esc(dmState.peer.username) + ' duluan.</div>';
    return;
  }
  host.innerHTML = dmState.msgs.map(m => {
    const mine = m.from === me;
    return '<div class="dm-m' + (mine ? ' mine' : '') + '"><div class="dm-b">' + esc(m.text) + '</div><small>' + socAgo(m.ts) + '</small></div>';
  }).join('');
  host.scrollTop = host.scrollHeight;
}

async function dmSend() {
  const inp = $('#dmIn'); if (!inp || !dmState.peer || dmState.sending) return;
  const text = inp.value.trim();
  if (!text) return;
  dmState.sending = true;
  const btn = $('#dmForm button[type=submit]'); if (btn) btn.disabled = true;
  try {
    const r = await dmFetch('/api/social?k=dm', { method: 'POST', body: JSON.stringify({ to: dmState.peer.username, text }) });
    if (!r.ok) { toast(await socErr(r), 'err'); return; }
    const d = await r.json();
    inp.value = '';
    inp.style.height = 'auto';
    dmState.msgs.push(d.message);
    renderDMMessages();
    dmRefreshBadge();
  } catch (e) { toast('Gagal ngirim pesan', 'err'); }
  finally { dmState.sending = false; if (btn) btn.disabled = false; }
}

/* ============================ SCRIPT BOT ============================ */
const SBX_CATS = [
  { id: 'all', label: 'Semua' },
  { id: 'telegram', label: 'Telegram' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'discord', label: 'Discord' }
];
const SBX_CAT_LABEL = { telegram: 'Telegram', whatsapp: 'WhatsApp', discord: 'Discord' };
let sbState = { cat: 'all', list: [], total: 0, owner: false, loading: false, editData: null, checked: false };

function sbToken() { try { return localStorage.getItem('wr-sb-token') || ''; } catch (e) { return ''; } }
function sbSetToken(t) { try { t ? localStorage.setItem('wr-sb-token', t) : localStorage.removeItem('wr-sb-token'); } catch (e) {} }
function sbHeaders(extra) {
  const t = sbToken();
  return Object.assign({ 'content-type': 'application/json' }, t ? { Authorization: 'Bearer ' + t } : {}, extra || {});
}
async function sbCheck() {
  try {
    const r = await fetch('/api/social?k=scripts', { method: 'POST', headers: sbHeaders(), credentials: 'same-origin', body: JSON.stringify({ action: 'check' }) });
    if (r.ok) { const d = await r.json(); sbState.owner = !!d.owner; }
    else sbState.owner = false;
  } catch (e) {}
  sbState.checked = true;
  sbAuthUI();
}

function sbAuthUI() {
  const login = $('#sbxLogin'), add = $('#sbxAdd'), note = $('#sbxNote'), backup = $('#sbxBackup');
  if (login) login.innerHTML = sbState.owner ? (SOC_ICO.lock + '<span>Logout akun khusus</span>') : (SOC_ICO.lock + '<span>Login akun khusus</span>');
  if (add) add.hidden = !sbState.owner;
  if (backup) backup.hidden = !sbState.owner;
  if (note) {
    note.hidden = !sbState.owner;
    if (sbState.owner) note.innerHTML = SOC_ICO.lock + '<span>Aktif sebagai <b>zunscript</b>. Lu bisa upload, ubah, dan hapus script di sini.</span>';
  }
}

function renderScriptBot() {
  const chips = $('#sbxChips');
  if (chips) {
    chips.innerHTML = SBX_CATS.map(c => '<button type="button" role="tab" class="sbx-chip' + (sbState.cat === c.id ? ' on' : '') + '" data-sb-cat="' + c.id + '" aria-selected="' + (sbState.cat === c.id) + '">' + c.label + '</button>').join('');
  }
  sbAuthUI();
  if (!sbState.checked) sbCheck();
  sbLoad();
}

async function sbLoad() {
  const grid = $('#sbGrid'); if (!grid) return;
  if (sbState.loading) return;
  sbState.loading = true;
  if (!sbState.list.length) grid.innerHTML = '<div class="sbx-empty">Memuat script...</div>';
  try {
    const r = await fetch('/api/social?k=scripts&cat=' + encodeURIComponent(sbState.cat), { credentials: 'same-origin' });
    if (!r.ok) { grid.innerHTML = '<div class="sbx-empty">' + esc(await socErr(r)) + '</div>'; return; }
    const d = await r.json();
    sbState.list = Array.isArray(d.scripts) ? d.scripts : [];
    sbState.total = d.total || 0;
    renderSBList();
  } catch (e) {
    grid.innerHTML = '<div class="sbx-empty">Gagal memuat daftar script. Cek koneksi lalu coba lagi.</div>';
  } finally {
    sbState.loading = false;
  }
}

function renderSBList() {
  const chips = $('#sbxChips');
  if (chips) chips.querySelectorAll('[data-sb-cat]').forEach(b => { const on = b.dataset.sbCat === sbState.cat; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
  const grid = $('#sbGrid'); if (!grid) return;
  const list = sbState.list || [];
  if (!list.length) {
    grid.innerHTML = '<div class="sbx-empty"><i data-ico="file"></i><b>Belum ada script di kategori ini</b><span>' + (sbState.cat === 'all' ? 'Nanti kalau akun khusus udah upload, script bakal muncul di sini.' : 'Coba lihat kategori lain atau kembali ke Semua.') + '</span></div>';
    hydrateIcons(grid);
    return;
  }
  grid.innerHTML = list.map(s => {
    const cat = s.cat || 'telegram';
    const ext = String(s.filename || '').split('.').pop().slice(0, 8).toUpperCase();
    return '<article class="sbx-card" tabindex="0" role="button" aria-expanded="false" data-sb-toggle>' +
      '<div class="sbx-top"><span class="sbx-ico"><i data-ico="file"></i><b>' + esc(ext || 'FILE') + '</b></span><span style="display:flex;align-items:center;gap:6px"><span class="sbx-cat ' + esc(cat) + '">' + esc(SBX_CAT_LABEL[cat] || cat) + '</span><button class="sbx-exp" type="button" data-sb-exp aria-label="Buka detail"><span>Detail</span><i>+</i></button></span></div>' +
      '<h3>' + esc(s.name) + '</h3>' +
      '<p>' + esc(s.desc || 'Belum ada deskripsi untuk script ini.') + '</p>' +
      '<div class="sbx-meta"><span>' + esc(s.filename || 'script') + '</span><i></i><span>' + socFmtSize(s.size) + '</span><i></i><span>' + socAgo(s.updated || s.ts) + '</span></div>' +
      '<div class="sbx-more">' +
      '<div class="sbx-more-row"><span>Versi</span><b>v' + esc(String(s.ver || 1)) + '</b></div>' +
      '<div class="sbx-more-row"><span>Potongan</span><b>' + esc(String(s.chunks || 1)) + ' bagian</b></div>' +
      '<div class="sbx-more-row"><span>Ukuran</span><b>' + esc(socFmtSize(s.size)) + '</b></div>' +
      '<div class="sbx-more-row"><span>Terakhir update</span><b>' + esc(socAgo(s.updated || s.ts)) + '</b></div>' +
      '<div class="sbx-more-note">Tersimpan aman di Whor\'Rives dan otomatis dibackup ke GitHub repo pemilik. Klik Unduh buat ambil file aslinya, atau Lihat buat intip isinya dulu.</div>' +
      '</div>' +
      '<div class="sbx-foot"><button type="button" class="btn sm" data-sb-act="dl" data-id="' + esc(s.id) + '">' + SOC_ICO.down + '<span>Unduh</span></button>' +
      '<button type="button" class="btn ghost sm" data-sb-act="view" data-id="' + esc(s.id) + '">' + SOC_ICO.eye + '<span>Lihat</span></button>' +
      (sbState.owner ? '<button type="button" class="btn ghost sm icon-only" data-sb-act="edit" data-id="' + esc(s.id) + '" aria-label="Edit script">' + SOC_ICO.edit + '</button><button type="button" class="btn ghost sm icon-only danger" data-sb-act="del" data-id="' + esc(s.id) + '" aria-label="Hapus script">' + SOC_ICO.trash + '</button>' : '') +
      '</div></article>';
  }).join('');
  hydrateIcons(grid);
}

async function sbGet(id) {
  const r = await fetch('/api/social?k=scripts&id=' + encodeURIComponent(id), { credentials: 'same-origin' });
  if (!r.ok) throw new Error(await socErr(r));
  const d = await r.json();
  return d.script;
}

function dataUrlToBlob(dataUrl) {
  const parts = String(dataUrl || '').split(',');
  const mime = (/^data:([^;]+)/.exec(parts[0]) || [])[1] || 'application/octet-stream';
  const bin = atob(parts[1] || '');
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

function bufToB64(u8) {
  let s = '';
  const step = 0x8000;
  for (let i = 0; i < u8.length; i += step) s += String.fromCharCode.apply(null, u8.subarray(i, i + step));
  return btoa(s);
}

async function sbChunk(id, i) {
  const r = await fetch('/api/social?k=scripts&id=' + encodeURIComponent(id) + '&chunk=' + i, { credentials: 'same-origin' });
  if (!r.ok) throw new Error(await socErr(r));
  const d = await r.json();
  const bin = atob(d.data || '');
  const u = new Uint8Array(bin.length);
  for (let j = 0; j < bin.length; j++) u[j] = bin.charCodeAt(j);
  return u;
}

async function sbBlob(s) {
  if (s.data) return dataUrlToBlob(s.data);
  if (s.chunks) {
    const parts = [];
    for (let i = 0; i < s.chunks; i++) parts.push(await sbChunk(s.id, i));
    return new Blob(parts, { type: s.mime || 'application/octet-stream' });
  }
  throw new Error('Data script kosong');
}

async function sbPreviewText(s) {
  if (s.data) return (await dataUrlToBlob(s.data).text());
  if (s.chunks) return new TextDecoder().decode(await sbChunk(s.id, 0));
  return '';
}

async function sbAction(act, id) {
  if (!id) return;
  try {
    if (act === 'dl') {
      const s = await sbGet(id);
      const blob = await sbBlob(s);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = s.filename || 'script.txt';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast('Script diunduh: ' + (s.filename || 'script'));
      return;
    }
    if (act === 'view') {
      const s = await sbGet(id);
      const isText = /^text\//.test(s.mime || '') || /javascript|json|xml|yaml|x-sh|x-python/.test(s.mime || '') || /^\.?(txt|md|js|mjs|cjs|ts|py|json|yml|yaml|sh|env|conf|html|css|xml|php|lua)$/i.test('.' + String(s.filename || '').split('.').pop());
      $('#sbViewTitle').textContent = s.name;
      let body = '<div class="sbx-vmeta"><span class="sbx-cat ' + esc(s.cat) + '">' + esc(SBX_CAT_LABEL[s.cat] || s.cat) + '</span><span>' + esc(s.filename) + '</span><span>' + socFmtSize(s.size) + '</span><span>' + socAgo(s.updated || s.ts) + '</span></div>';
      if (s.desc) body += '<p class="soc-p">' + esc(s.desc) + '</p>';
      if (isText) {
        let txt = '';
        try { txt = await sbPreviewText(s); } catch (e) {}
        body += '<pre class="sbx-code">' + esc(txt.slice(0, 20000)) + (txt.length > 20000 ? '\n\n... (dipotong, unduh file buat lihat semua)' : '') + '</pre>';
      } else {
        body += '<div class="sbx-bin">File biner ' + esc(s.filename) + ' (' + socFmtSize(s.size) + '). Unduh aja buat lihat isinya.</div>';
      }
      body += '<div class="soc-actions"><button type="button" class="btn sm" data-sb-act="dl" data-id="' + esc(s.id) + '">' + SOC_ICO.down + '<span>Unduh file</span></button></div>';
      $('#sbViewBody').innerHTML = body;
      hydrateIcons($('#sbViewOv'));
      $('#sbViewOv').classList.add('show');
      return;
    }
    if (act === 'edit') {
      if (!sbState.owner) { sbOpenLogin(); return; }
      const s = await sbGet(id);
      sbOpenForm(s);
      return;
    }
    if (act === 'del') {
      if (!sbState.owner) { sbOpenLogin(); return; }
      const s = (sbState.list || []).find(x => x.id === id);
      if (!confirm('Hapus script "' + ((s && s.name) || 'ini') + '"?')) return;
      const r = await fetch('/api/social?k=scripts', { method: 'POST', headers: sbHeaders(), credentials: 'same-origin', body: JSON.stringify({ action: 'delete', id }) });
      if (!r.ok) { toast(await socErr(r), 'err'); return; }
      toast('Script dihapus');
      sbState.list = [];
      await sbLoad();
    }
  } catch (e) { toast(e.message || 'Aksi gagal', 'err'); }
}

function sbOpenLogin() {
  const ov = $('#sbLoginOv'); if (!ov) return;
  const f = $('#sbLoginForm'); if (f) { f.reset(); }
  ov.classList.add('show');
  setTimeout(() => { const i = $('#sbUser'); if (i) i.focus(); }, 100);
}

async function sbLogin(f) {
  const u = $('#sbUser').value.trim();
  const p = $('#sbPass').value;
  const btn = f.querySelector('button[type=submit]');
  if (btn) btn.disabled = true;
  try {
    const r = await fetch('/api/social?k=scripts', { method: 'POST', headers: { 'content-type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ action: 'login', username: u, password: p }) });
    if (!r.ok) { toast(await socErr(r), 'err'); return; }
    const d = await r.json();
    sbSetToken(d.token || '');
    sbState.owner = true;
    sbState.checked = true;
    f.closest('.soc-ov').classList.remove('show');
    toast('Login akun khusus berhasil');
    sbAuthUI();
    sbState.list = [];
    await sbLoad();
    renderSBList();
  } catch (e) { toast('Gagal login', 'err'); }
  finally { if (btn) btn.disabled = false; }
}

async function sbLogout() {
  try {
    await fetch('/api/social?k=scripts', { method: 'POST', headers: sbHeaders(), credentials: 'same-origin', body: JSON.stringify({ action: 'logout' }) });
  } catch (e) {}
  sbSetToken('');
  if (sessionUser && sessionUser.username.toLowerCase() === 'zunscript') {
    try { await fetch('/api/auth?action=logout', { method: 'POST', credentials: 'same-origin' }); } catch (e) {}
    sessionUser = null;
    try { renderUser(); renderProfile(); } catch (e) {}
  }
  sbState.owner = false;
  toast('Udah logout dari akun khusus');
  sbAuthUI();
  sbState.list = [];
  await sbLoad();
}

async function sbBackupAll() {
  if (!sbState.owner) { sbOpenLogin(); return; }
  const btn = $('#sbxBackup');
  try {
    if (!sbState.list.length || sbState.total !== sbState.list.length) {
      const r = await fetch('/api/social?k=scripts', { credentials: 'same-origin' });
      if (!r.ok) throw new Error(await socErr(r));
      const d = await r.json();
      sbState.list = Array.isArray(d.scripts) ? d.scripts : [];
    }
    const total = sbState.list.length;
    if (!total) { toast('Belum ada script buat backup'); return; }
    let ok = 0, fail = 0, last = '';
    for (let i = 0; i < total; i++) {
      if (btn) { btn.disabled = true; btn.textContent = 'Backup GitHub... ' + (i + 1) + '/' + total; }
      try {
        const r = await fetch('/api/social?k=scripts', { method: 'POST', headers: sbHeaders(), credentials: 'same-origin', body: JSON.stringify({ action: 'backup-one', id: sbState.list[i].id }) });
        const d = r.ok ? await r.json() : {};
        if (d.backup) ok++;
        else { fail++; last = d.backupError || d.error || 'gagal backup'; }
      } catch (e) { fail++; last = e.message || 'gagal backup'; }
    }
    if (btn) { btn.disabled = false; btn.textContent = 'Backup GitHub'; }
    toast('Backup GitHub: ' + ok + ' berhasil, ' + fail + ' gagal' + (last ? ' — ' + last : ''));
    if (ok) { sbState.list = []; await sbLoad(); }
  } catch (e) {
    if (btn) { btn.disabled = false; btn.textContent = 'Backup GitHub'; }
    toast('Gagal backup: ' + (e.message || e), 'err');
  }
}

function sbOpenForm(s) {
  const ov = $('#sbFormOv'); if (!ov) return;
  const f = $('#sbForm'); if (!f) return;
  f.reset();
  sbState.editData = null;
  $('#sbEditId').value = s ? s.id : '';
  $('#sbFormTitle').textContent = s ? 'Edit script' : 'Upload script';
  $('#sbName').value = s ? s.name : '';
  $('#sbCat').value = s ? s.cat : 'telegram';
  $('#sbDesc').value = s ? (s.desc || '') : '';
  const fn = $('#sbFname'); if (fn) fn.value = s ? (s.filename || '') : '';
  const hint = $('#sbFileHint');
  if (s) {
    sbState.editData = s.data;
    if (hint) hint.dataset.oldname = s.filename || 'script.txt';
    if (hint) hint.textContent = 'File sekarang: ' + s.filename + ' (' + socFmtSize(s.size) + '). Pilih file baru kalau mau ganti, atau biarin kosong.';
  } else if (hint) hint.textContent = 'Maksimal 15 MB. File bisa berupa .js, .zip, .py, .json, atau teks lain.';
  ov.classList.add('show');
  setTimeout(() => { const i = $('#sbName'); if (i) i.focus(); }, 100);
}

function sbSave(f) {
  const name = $('#sbName').value.trim();
  const cat = $('#sbCat').value;
  const desc = $('#sbDesc').value.trim();
  const id = $('#sbEditId').value;
  const fileIn = $('#sbFile');
  const file = fileIn && fileIn.files && fileIn.files[0];
  const fnInput = $('#sbFname') && $('#sbFname').value.trim();
  const hint = $('#sbFileHint');
  const filename = fnInput || (file && file.name) || (hint && hint.dataset.oldname) || 'script.txt';
  if (name.length < 2) { toast('Nama script minimal 2 karakter'); return; }
  if (!file && !id) { toast('Pilih file script dulu'); return; }
  if (file && file.size > 15 * 1024 * 1024) { toast('File kegedean, maksimal 15 MB', 'err'); return; }
  const btn = $('#sbSaveBtn'); if (btn) { btn.disabled = true; btn.textContent = 'Nyimpen...'; }
  const done = () => { if (btn) { btn.disabled = false; btn.textContent = 'Simpan script'; } };
  const finish = async (msg) => {
    f.closest('.soc-ov').classList.remove('show');
    toast(msg || (id ? 'Script diupdate' : 'Script berhasil diupload'));
    sbState.editData = null;
    sbState.list = [];
    await sbLoad();
    done();
  };
  const call = async (payload) => {
    const r = await fetch('/api/social?k=scripts', { method: 'POST', headers: sbHeaders(), credentials: 'same-origin', body: JSON.stringify(payload) });
    if (!r.ok) throw new Error(await socErr(r));
    return r.json();
  };
  (async () => {
    try {
      if (!file) {
        await call({ action: 'meta', id, name, cat, desc, filename });
        await finish();
        return;
      }
      const buf = new Uint8Array(await file.arrayBuffer());
      const mime = file.type || 'application/octet-stream';
      const init = await call({ action: 'init', id: id || undefined, name, cat, desc, filename, mime, size: buf.length });
      const chunkSize = init.chunkSize || (512 * 1024);
      const total = init.chunks || Math.ceil(buf.length / chunkSize);
      for (let i = 0; i < total; i++) {
        const part = buf.subarray(i * chunkSize, (i + 1) * chunkSize);
        await call({ action: 'chunk', uploadId: init.uploadId, i, data: bufToB64(part) });
        if (btn) btn.textContent = 'Nyimpen... ' + Math.round(((i + 1) / total) * 100) + '%';
      }
      const d = await call({ action: 'commit', uploadId: init.uploadId });
      await finish((d && d.backup) ? 'Script berhasil diupload + backup GitHub' : 'Script tersimpan, backup GitHub gagal — coba Backup GitHub');
      return;
    } catch (e) {
      toast(e.message || 'Gagal nyimpen script', 'err');
      done();
    }
  })();
}

/* ============================ WHOR CS ============================ */
let csState = { open: false, sending: false, started: false, msgs: [] };
const CS_SUGS = ['Cara download YouTube?', 'Apa itu Script Bot?', 'Cara kirim DM?', 'Cara bikin akun?'];

function csPaint() {
  const host = $('#csMsgs'); if (!host) return;
  host.innerHTML = csState.msgs.map(m =>
    '<div class="cs-m ' + (m.role === 'user' ? 'me' : 'ai') + '">' +
    '<div class="cs-b">' + esc(m.content).replace(/\n/g, '<br>') + '</div></div>'
  ).join('') + (csState.sending ? '<div class="cs-m ai"><div class="cs-b cs-typing"><i></i><i></i><i></i></div></div>' : '');
  host.scrollTop = host.scrollHeight;
}

function csInit() {
  if (csState.started) return;
  csState.started = true;
  csState.msgs = [{ role: 'assistant', content: "Halo, aku Whor CS. Mau tanya soal tool, downloader, Script Bot, DM, atau akun? Tanya aja, nanti aku bantu." }];
  const sugs = $('#csSugs');
  if (sugs) sugs.innerHTML = CS_SUGS.map(s => '<button type="button" class="cs-sug" data-cs-sug="' + esc(s) + '">' + esc(s) + '</button>').join('');
  csPaint();
}

function toggleCS(force) {
  const p = $('#csPanel'); if (!p) return;
  csInit();
  csState.open = typeof force === 'boolean' ? force : !csState.open;
  p.classList.toggle('show', csState.open);
  p.setAttribute('aria-hidden', String(!csState.open));
  const btn = $('#csBtn'); if (btn) btn.classList.toggle('on', csState.open);
  if (csState.open) setTimeout(() => { const i = $('#csIn'); if (i) i.focus(); }, 140);
}

async function csSend(raw) {
  const text = String(raw || '').trim();
  if (!text || csState.sending) return;
  csInit();
  const inp = $('#csIn'); if (inp) { inp.value = ''; inp.style.height = 'auto'; }
  csState.msgs.push({ role: 'user', content: text.slice(0, 600) });
  csState.sending = true;
  csPaint();
  const history = csState.msgs.slice(-8);
  try {
    const r = await socJson('/api/chat', { method: 'POST', body: JSON.stringify({ messages: history }) });
    if (!r.ok) {
      const err = await socErr(r);
      csState.msgs.push({ role: 'assistant', content: err || 'Asisten lagi sibuk, coba lagi sebentar ya.' });
    } else {
      const d = await r.json();
      csState.msgs.push({ role: 'assistant', content: d.reply || 'Maaf, aku belum bisa jawab itu.' });
    }
  } catch (e) {
    csState.msgs.push({ role: 'assistant', content: 'Koneksi ke asisten putus. Coba lagi ya.' });
  }
  csState.sending = false;
  csPaint();
}

/* ============================ INIT ============================ */
function initSocial() {
  injectSocial();
  socBind();
  sbCheck();
  loadStories();
  if (sessionUser) dmRefreshBadge();
  setInterval(() => { if (sessionUser) dmRefreshBadge(); }, 20000);
  const fin = $('#sbFile'); if (fin) fin.addEventListener('change', () => { const f0 = fin.files && fin.files[0]; const fn = $('#sbFname'); if (f0 && fn && !fn.value.trim()) fn.value = f0.name; });
  const txt = $('#sryText');
  if (txt) txt.addEventListener('input', () => { const c = $('#sryCount'); if (c) c.textContent = txt.value.length + ' / 280'; });
}

boot();
setTimeout(() => {

/* ---------- init v5 (dipanggil setelah boot) ---------- */
try {
  const oldSaveP = saveP;
  saveP = function () { oldSaveP(); boardUpsert(); };
} catch (e) {}
try { pfActionBar(); onboarding(); } catch (e) { console.warn('v5 init', e); }
try { buildCats(); renderUser(); renderGrid(); renderTop(); paintSwatches5(); } catch (e) { console.warn('v5 render', e); }
try { pullProfile(); } catch (e) {}
if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
let ipBtn = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); ipBtn = e; toast('Bisa di-install jadi app — buka Pengaturan ya'); });
window.W5 = W5;


/* ---------- v6: dock 3 tab + progress bar ---------- */
(function () {
  const nav = document.getElementById('bnav');
  const toggle = document.getElementById('bnToggle');
  if (!nav || !toggle) return;
  const more = document.getElementById('bnMore');
  const setOpen = o => {
    nav.classList.toggle('open', o);
    document.body.classList.toggle('bn-open', o);
    if (more) more.hidden = !o;
    toggle.setAttribute('aria-expanded', o ? 'true' : 'false');
    if (!o) sync();
  };
  toggle.addEventListener('click', e => { e.stopPropagation(); setOpen(!nav.classList.contains('open')); });
  nav.addEventListener('click', e => {
    if (e.target.closest('[data-view],[data-palette]')) setTimeout(() => setOpen(false), 90);
  });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target)) setOpen(false); });
  if (more) more.addEventListener('click', e => { if (e.target.closest('button,a')) setTimeout(() => setOpen(false), 60); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  // geser ke bawah = tutup dock
  let ly = 0;
  window.addEventListener('scroll', () => {
    if (nav.classList.contains('open') && window.scrollY > ly + 70) setOpen(false);
    ly = window.scrollY;
  }, { passive: true });

  // titik penanda kalau view yang aktif ada di dalam menu melebar
  const sync = () => {
    const v = document.body.dataset.view;
    const inMore = !!nav.querySelector('.bn-x[data-view="' + v + '"]');
    toggle.classList.toggle('has-on', inMore && !nav.classList.contains('open'));
  };
  const syncOpen = () => { toggle.classList.remove('has-on'); if (!nav.classList.contains('open')) sync(); };
  new MutationObserver(() => { sync(); }).observe(document.body, { attributes: true, attributeFilter: ['data-view'] });
  toggle.addEventListener('click', () => setTimeout(sync, 0));
  sync();
})();

(function () {
  const bar = document.createElement('div');
  bar.id = 'wrProg'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  let raf = 0;
  const upd = () => {
    raf = 0;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 40 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
  };
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  window.addEventListener('resize', upd, { passive: true });
  upd();
})();


/* ============================================================
   revamp v6 — gerbang login/daftar, video deck, pemanggilan, motion
   ============================================================ */
(function revampV6(){
  const G = id => document.getElementById(id);
  const gate = G('gate');
  if (!gate) return;

  /* ---------------- gate login / daftar ---------------- */
  let mode = 'login';
  let busy = false;
  const tabL = G('gateTabLogin'), tabR = G('gateTabRegister');
  const form = G('gateForm'), userI = G('gateUser'), passI = G('gatePass'), pass2 = G('gatePass2');
  const confirm = G('gateConfirmWrap'), submit = G('gateSubmit'), submitTxt = G('gateSubmitTxt');
  const note = G('gateNote'), sw = G('gateSwitch'), eye = G('gateEye');
  const DEF_NOTE = 'Akun & password lu diproses aman lewat /api/auth.';

  function say(txt, err) {
    if (!note) return;
    note.textContent = txt || DEF_NOTE;
    note.classList.toggle('err', !!err);
  }
  function setMode(m) {
    mode = m === 'register' ? 'register' : 'login';
    if (tabL) { tabL.classList.toggle('on', mode === 'login'); tabL.setAttribute('aria-selected', mode === 'login'); }
    if (tabR) { tabR.classList.toggle('on', mode === 'register'); tabR.setAttribute('aria-selected', mode === 'register'); }
    if (confirm) confirm.hidden = mode !== 'register';
    if (pass2) pass2.required = mode === 'register';
    if (passI) passI.autocomplete = mode === 'register' ? 'new-password' : 'current-password';
    if (submitTxt) submitTxt.textContent = mode === 'register' ? 'Bikin akun & masuk' : 'Masuk ke warung';
    if (sw) sw.innerHTML = mode === 'register' ? 'Udah punya akun? <b>Masuk</b>' : 'Belum punya akun? <b>Daftar</b>';
    const t = G('gateTitle'), sub = G('gateSub');
    if (t) t.textContent = mode === 'register' ? 'Daftar, terus gas.' : 'Masuk dulu, bre.';
    if (sub) sub.textContent = mode === 'register' ? 'Satu akun buat semua tool, script bot, profil, dan level lu.' : 'Masuk pakai akun YANG SUDAH ADA. Nggak ada akun lama yang di-reset.';
    say(DEF_NOTE, false);
  }
  function unlock() {
    document.body.classList.remove('locked');
    gate.classList.add('off');
    gate.setAttribute('aria-hidden', 'true');
    if (G('splash')) G('splash').classList.add('gone');
    /* onboarding baru jalan SETELAH gerbang kebuka */
    if (window.__wrOnboardPending && localStorage.getItem('wr-onboard') !== '1') {
      window.__wrOnboardPending = false;
      setTimeout(() => { try { if (typeof onboarding === 'function') onboarding(); } catch (e) {} }, 650);
    }
  }
  function lock(msg) {
    document.body.classList.add('locked');
    gate.classList.remove('off');
    gate.removeAttribute('aria-hidden');
    setMode('login');
    if (msg) say(msg, false);
    setTimeout(() => { try { userI.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }

  if (tabL) tabL.onclick = () => setMode('login');
  if (tabR) tabR.onclick = () => setMode('register');
  if (sw) sw.onclick = () => setMode(mode === 'login' ? 'register' : 'login');
  if (eye) eye.onclick = () => {
    const show = passI.type === 'password';
    passI.type = show ? 'text' : 'password';
    eye.textContent = show ? 'Sembunyiin' : 'Lihat';
    eye.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Lihat password');
  };

  async function submitGate(ev) {
    if (ev) ev.preventDefault();
    if (busy) return;
    const u = (userI.value || '').trim();
    const p = passI.value || '';
    if (!/^[A-Za-z0-9_]{3,20}$/.test(u)) return say('Username 3–20 karakter, cuma huruf, angka, atau _.', true);
    if (p.length < 6) return say('Password minimal 6 karakter.', true);
    if (mode === 'register' && p !== pass2.value) return say('Ulangi password-nya belum sama.', true);
    busy = true; submit.classList.add('busy');
    say(mode === 'register' ? 'Lagi bikin akun…' : 'Lagi masuk…', false);
    try {
      const r = await fetch('/api/auth?action=' + mode, {
        method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: p })
      });
      let d = {}; try { d = await r.json(); } catch (e) {}
      if (!r.ok) throw new Error(d.error || (mode === 'register' ? 'Gagal daftar, coba username lain.' : 'Username atau password salah.'));
      try { sessionUser = d.user || d.account || { username: u }; } catch (e) {}
      if (typeof adoptUser === 'function' && d.user) { try { adoptUser(d.user); } catch (e) {} }
      if (typeof refreshSession === 'function') { try { await refreshSession(); } catch (e) {} }
      say('Beres! Ngunci gerbang…', false);
      gate.classList.add('leaving');
      setTimeout(() => {
        gate.classList.remove('leaving'); unlock();
        try { if (typeof showView === 'function') showView('home'); } catch (e) {}
        try { if (typeof toast === 'function') toast(mode === 'register' ? 'Akun kebuat. Selamat datang, ' + u + '!' : 'Selamat datang balik, ' + u + '!', 'ok'); } catch (e) {}
        try { if (typeof renderUser === 'function') renderUser(); } catch (e) {}
      }, 380);
    } catch (err) {
      note.classList.remove('shake'); void note.offsetWidth; note.classList.add('shake');
      say(err.message || 'Gagal nyambung ke server.', true);
    } finally { busy = false; submit.classList.remove('busy'); }
  }
  if (form) form.addEventListener('submit', submitGate);
  [userI, passI, pass2].forEach(el => el && el.addEventListener('input', () => { if (note && note.classList.contains('err')) say(DEF_NOTE, false); }));

  /* logout / keluar akun -> kunci lagi */
  function hookLogout(el) {
    if (!el) return;
    el.addEventListener('click', () => setTimeout(() => {
      if (!document.body.classList.contains('locked')) lock('Sesi lu ditutup. Masuk lagi kapan aja.');
    }, 260));
  }
  hookLogout(G('sideOut')); hookLogout(G('accLogout'));

  /* cek sesi pertama */
  if (form) { form.style.transition = 'opacity .3s'; form.style.opacity = '.35'; form.style.pointerEvents = 'none'; }
  document.body.classList.add('locked');
  fetch('/api/auth?action=me', { credentials: 'same-origin' })
    .then(r => r.ok ? r.json() : null).catch(() => null)
    .then(d => {
      const u = d && (d.user || d.account);
      if (u) {
        try { sessionUser = u; } catch (e) {}
        if (typeof adoptUser === 'function') { try { adoptUser(u); } catch (e) {} }
        unlock();
      } else { lock(); }
    })
    .finally(() => { if (form) { form.style.opacity = ''; form.style.pointerEvents = ''; } });
  setMode('login');

  /* ---------------- canvas bintang (gate/home/about) ---------------- */
  function stars(canvas, opts) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    let w = 0, h = 0, dpr = Math.min(2, window.devicePixelRatio || 1), pts = [], raf = 0, t = 0;
    const o = opts || {};
    function size() {
      const b = canvas.getBoundingClientRect(); w = Math.max(1, b.width); h = Math.max(1, b.height);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(o.max || 90, Math.round(w * h / (o.area || 14000)));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22, r: Math.random() * 1.5 + .4 }));
    }
    function draw() {
      t += 1; ctx.clearRect(0, 0, w, h);
      const grad = o.orb;
      if (grad) {
        const gx = w * (.5 + .22 * Math.sin(t / 320)), gy = h * (.45 + .18 * Math.cos(t / 420));
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * .55);
        g.addColorStop(0, o.color || 'rgba(201,247,74,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0; if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = o.dot || 'rgba(255,255,255,.45)'; ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 12000) {
            ctx.strokeStyle = (o.line || 'rgba(201,247,74,.13)').replace(/[\d.]+\)$/, (Math.max(0, 1 - d / 12000) * .20).toFixed(2) + ')');
            ctx.lineWidth = .6; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }
    size(); draw();
    let ro; try { ro = new ResizeObserver(size); ro.observe(canvas); } catch (e) {}
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { if (!raf) raf = requestAnimationFrame(draw); }
      else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }), { threshold: .02 });
    io.observe(canvas);
    window.addEventListener('resize', size);
  }
  stars(G('gateCanvas'), { max: 70, line: 'rgba(201,247,74,.2)', dot: 'rgba(244,245,247,.5)', orb: true });
  stars(G('homeCanvas'), { max: 46, area: 26000, line: 'rgba(201,247,74,.16)', dot: 'rgba(255,255,255,.3)', orb: true });
  stars(G('abCanvas'), { max: 48, area: 24000, line: 'rgba(201,247,74,.14)', dot: 'rgba(255,255,255,.28)', orb: false });

  /* ---------------- video deck ---------------- */
  const video = G('filmVideo');
  if (video) {
    const stage = G('hoVideoStage');
    const big = G('homeBigPlay'), play = G('homePlay'), seek = G('homeSeek'), fill = G('homeFill');
    const time = G('homeTime'), mute = G('homeMute'), full = G('homeFull');
    const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
    function sync() {
      const d = video.duration || 31, c = video.currentTime || 0, p = Math.min(100, (c / d) * 100);
      if (fill) fill.style.width = p + '%'; if (seek) seek.value = p;
      if (time) time.textContent = fmt(c) + ' / ' + fmt(d);
      stage && stage.classList.toggle('playing', !video.paused);
      if (big) big.style.opacity = video.paused ? '' : '0';
      if (play) play.textContent = video.paused ? '▶' : '❚❚';
    }
    function toggle() {
      if (video.paused) { video.play().catch(() => {}); stage && stage.classList.remove('paused'); }
      else video.pause();
    }
    video.addEventListener('timeupdate', sync);
    video.addEventListener('loadedmetadata', sync);
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    video.addEventListener('click', toggle);
    if (big) big.onclick = toggle;
    if (play) play.onclick = toggle;
    if (seek) seek.addEventListener('input', () => { if (video.duration) video.currentTime = (seek.value / 100) * video.duration; });
    if (mute) mute.onclick = () => { video.muted = !video.muted; mute.textContent = video.muted ? '🔇' : '🔊'; };
    if (full) full.onclick = () => {
      const el = stage || video;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    };
    let userPlayed = false;
    ['pointerdown', 'keydown'].forEach(ev => video.addEventListener(ev, () => { userPlayed = true; }));
    if (userPlayed) video.muted = false;
    sync();
  }

  /* ---------------- story bar (tab Tools ala ikyy) ---------------- */
  const sbar = G('storyBar');
  if (sbar && typeof TOOLS !== 'undefined') {
    const picks = ['qris', 'cuaca', 'tts', 'shortlink', 'resize', 'bg', 'wa', 'tg'];
    const chosen = [];
    picks.forEach(p => { const t = TOOLS.find(x => x.id === p || (x.name || '').toLowerCase().includes(p)); if (t && !chosen.includes(t)) chosen.push(t); });
    TOOLS.slice(0, 8).forEach(t => { if (chosen.length < 10 && !chosen.includes(t)) chosen.push(t); });
    sbar.innerHTML = '<span class="sry-lbl">Lagi dicari</span>' + chosen.slice(0, 9).map(t =>
      '<button class="sry-chip" type="button" data-suggest="' + esc(t.id) + '">' + esc(t.name) + '<i>↗</i></button>'
    ).join('') + '<button class="sry-chip sry-rnd" type="button" data-suggest="!rnd">Acak<i>✦</i></button>';
    sbar.addEventListener('click', e => {
      const b = e.target.closest('[data-suggest]'); if (!b) return;
      const id = b.dataset.suggest;
      if (id === '!rnd') { if (typeof randomTool === 'function') randomTool(); else { const t = TOOLS[Math.floor(Math.random() * TOOLS.length)]; if (typeof openTool === 'function') openTool(t.id); } return; }
      const t = TOOLS.find(x => x.id === id); if (!t) return;
      if (typeof openTool === 'function') openTool(t.id);
    });
  }

  /* ---------------- pemanggilan: card toggle + copy ---------------- */
  document.addEventListener('click', e => {
    const tg = e.target.closest('[data-call-toggle]');
    if (tg) {
      const box = tg.closest('.card-call'); if (!box) return;
      const open = box.classList.toggle('open');
      tg.setAttribute('aria-expanded', open);
      tg.querySelector('i').textContent = open ? '−' : '+';
      return;
    }
    const cp = e.target.closest('[data-call-copy],[data-dr-copy]');
    if (cp) {
      const id = cp.dataset.callCopy || cp.dataset.drCopy;
      const t = (typeof TOOLS !== 'undefined') ? TOOLS.find(x => x.id === id) : null;
      const code = t ? callSnippet(t) : '';
      const done = () => { const old = cp.textContent; cp.textContent = 'Tersalin ✓'; cp.classList.add('done'); setTimeout(() => { cp.textContent = old; cp.classList.remove('done'); }, 1400); };
      if (navigator.clipboard && code) navigator.clipboard.writeText(code).then(done).catch(() => {});
      else if (code) { const ta = document.createElement('textarea'); ta.value = code; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (err) {} ta.remove(); }
    }
  });
  document.addEventListener('click', e => {
    const dc = e.target.closest('[data-dr-copy]'); if (!dc) return;
    const t = (typeof TOOLS !== 'undefined') ? TOOLS.find(x => x.id === dc.dataset.drCopy) : null; if (!t) return;
    const code = callBlock(t), old = dc.textContent;
    const done = () => { dc.textContent = 'Kode tersalin ✓'; setTimeout(() => dc.textContent = old, 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(done).catch(() => {});
  });

  /* ---------------- home: kategori + terminal deck ---------------- */
  const homeCats = G('homeCats');
  if (homeCats && typeof CATS !== 'undefined' && typeof TOOLS !== 'undefined') {
    const counts = { all: TOOLS.length };
    TOOLS.forEach(t => { counts[t.cat] = (counts[t.cat] || 0) + 1; });
    homeCats.innerHTML = CATS.filter(c => c.id !== 'all').map(c =>
      '<button class="ho-cat" type="button" data-home-cat="' + esc(c.id) + '"><div><b>' + esc(c.name) + '</b><small>' + (counts[c.id] || 0) + ' tool</small></div><span>→</span></button>'
    ).join('');
    homeCats.addEventListener('click', e => {
      const b = e.target.closest('.ho-cat'); if (!b) return;
      state.cat = b.dataset.homeCat; state.mode = 'all'; state.q = ''; state.limit = 24;
      const qi = G('q'); if (qi) qi.value = '';
      try { history.replaceState(null, '', '#c=' + state.cat); } catch (err) {}
      showView('tools'); renderGrid(); if (typeof buildCats === 'function') buildCats();
      const grid = G('grid'); if (grid) grid.scrollIntoView({ behavior: S.motion ? 'smooth' : 'auto', block: 'start' });
    });
  }
  const deckLines = G('deckLines'), deckCopy = G('deckCopy');
  const deckSample = (typeof TOOLS !== 'undefined') ? TOOLS.find(x => x.id === 'base64') : null;
  const deckCall = deckSample ? callSnippet(deckSample) : 'await WR.call("base64", { mode: "encode", v: "Whor\'Rives" })';
  const DECK = {
    tool: {
      copy: deckCall,
      lines: [
        '<span class="c1">$</span> whorrives run base64 <span class="c5">"Whor\'Rives"</span>',
        '<span class="c1">//</span> await WR.call(<span class="c4">"base64"</span>, { mode, v })',
        '<span class="c2">→</span> { <span class="c4">type</span>: <span class="c5">"text"</span>, <span class="c4">text</span>: <span class="c5">"V2hvcidSaXZlcw=="</span> }',
        '<span class="c3">✓</span> selesai <span class="c1">·</span> 0.08s <span class="c1">·</span> 184+ tool'
      ]
    },
    api: {
      copy: 'curl -s https://whor-rives.vercel.app/api/tools?limit=5',
      lines: [
        '<span class="c1">$</span> curl <span class="c5">/api/tools?limit=5</span>',
        '<span class="c2">HTTP/2</span> 200 <span class="c1">·</span> application/json',
        '{ <span class="c4">"tools"</span>: [ { <span class="c4">"id"</span>: <span class="c5">"base64"</span>, ... } ],',
        '  <span class="c4">"total"</span>: <span class="c2">184</span>, <span class="c4">"cats"</span>: [...] }',
        '<span class="c3">✓</span> API publik <span class="c1">·</span> tanpa API key'
      ]
    },
    script: {
      copy: 'curl -s https://whor-rives.vercel.app/api/social?k=scripts',
      lines: [
        '<span class="c1">$</span> curl <span class="c5">/api/social?k=scripts</span>',
        '<span class="c2">HTTP/2</span> 200 <span class="c1">·</span> 3 script bot',
        '<span class="c4">"id"</span>: <span class="c5">"525d045980ef"</span> <span class="c1">·</span> RimuruMD v4.7',
        '<span class="c4">"id"</span>: <span class="c5">"bab885e80cd2"</span> <span class="c1">·</span> Cpanel',
        '<span class="c3">↓</span> unduh langsung dari tab <span class="c5">Script Bot</span>'
      ]
    }
  };
  let deckKey = 'tool';
  function paintDeck(k) {
    if (!deckLines || !DECK[k]) return;
    deckKey = k;
    deckLines.innerHTML = DECK[k].lines.map((ln, i) => '<div class="dl" style="animation-delay:' + (i * 80) + 'ms">' + ln + '</div>').join('');
    document.querySelectorAll('.deck-tab').forEach(b => b.classList.toggle('on', b.dataset.deck === k));
  }
  document.querySelectorAll('.deck-tab').forEach(b => b.addEventListener('click', () => paintDeck(b.dataset.deck)));
  if (deckCopy) deckCopy.addEventListener('click', () => {
    const text = (DECK[deckKey] || DECK.tool).copy, old = deckCopy.textContent;
    const done = () => { deckCopy.textContent = 'Tersalin ✓'; setTimeout(() => deckCopy.textContent = old, 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done).catch(() => {});
  });
  paintDeck('tool');
  const hoToVideo = G('hoToVideo');
  if (hoToVideo) hoToVideo.addEventListener('click', () => {
    const sec = G('hoVideoSec'); if (!sec) return;
    sec.scrollIntoView({ behavior: S.motion ? 'smooth' : 'auto', block: 'center' });
    const v = G('filmVideo'); if (v && v.paused) { try { v.play(); } catch (err) {} }
  });
  fetch('/api/social?k=scripts').then(r => r.json()).then(d => {
    const el = G('homeScriptCount'); if (el && typeof d.total === 'number') { el.textContent = d.total; }
  }).catch(() => {});

  /* ---------------- reveal on scroll ---------------- */
  document.documentElement.classList.add('rv-ready');
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .08, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv, .ho-video-sec, .ho-bento, .card, .pcard, .hb-card').forEach(el => { if (!el.classList.contains('rv')) el.classList.add('rv'); io.observe(el); });

  /* ---------------- count up ---------------- */
  function countUp(el) {
    if (!el || el.dataset.counted) return;
    const raw = (el.textContent || '').trim(); const m = raw.match(/^(\d[\d.,]*)(.*)$/); if (!m) return;
    const target = parseInt(m[1].replace(/[.,]/g, ''), 10); if (!target || target > 99999) return;
    const suffix = m[2] || ''; el.dataset.counted = '1';
    let start = 0, t0 = 0; const dur = 1100;
    function step(ts) {
      if (!t0) t0 = ts; const p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * e) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = '0' + suffix; requestAnimationFrame(step);
  }
  const co = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { countUp(en.target); co.unobserve(en.target); } }), { threshold: .35 });
  ['homeToolCount', 'homeScriptCount', 'homeBentoCount', 'aboutStats', 'hTool', 'ftCount'].forEach(id => { const el = G(id); if (el) co.observe(el); });
  document.querySelectorAll('.hb-card h3, .ab-stat b').forEach(el => co.observe(el));

  /* ---------------- tilt 3d ---------------- */
  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.classList.add('tilt');
    el.addEventListener('pointermove', ev => {
      const b = el.getBoundingClientRect();
      const x = (ev.clientX - b.left) / b.width - .5, y = (ev.clientY - b.top) / b.height - .5;
      el.style.transform = 'perspective(900px) rotateX(' + (-y * 5).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg) translateY(-2px)';
      el.style.setProperty('--mx', ((x + .5) * 100).toFixed(1) + '%');
      el.style.setProperty('--my', ((y + .5) * 100).toFixed(1) + '%');
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  /* ---------------- ripple ---------------- */
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.btn, .fab, .nav-btn, .gate-submit, .hv-btn, .chip, .story');
    if (!b || b.disabled) return;
    const rect = b.getBoundingClientRect(), d = Math.max(rect.width, rect.height);
    const sp = document.createElement('span'); sp.className = 'rip';
    sp.style.width = sp.style.height = d + 'px';
    sp.style.left = (e.clientX - rect.left - d / 2) + 'px';
    sp.style.top = (e.clientY - rect.top - d / 2) + 'px';
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.style.overflow = 'hidden'; b.appendChild(sp);
    setTimeout(() => sp.remove(), 650);
  });

  /* ---------------- profile tabs slide + expand card ---------------- */
  const pfLinks = G('pfLinks'), pfTab = G('pfTab');
  if (pfLinks && pfTab) {
    pfLinks.addEventListener('click', e => {
      if (!e.target.closest('[data-ptab]')) return;
      pfTab.classList.remove('pf-in'); void pfTab.offsetWidth; pfTab.classList.add('pf-in');
    });
  }
  document.addEventListener('click', e => {
    const pm = e.target.closest('[data-pf-more]');
    if (pm) {
      const card = pm.closest('.pcard'); if (!card) return;
      const open = card.classList.toggle('pf-open');
      pm.setAttribute('aria-expanded', String(open));
      const arrow = pm.querySelector('b'); if (arrow) arrow.textContent = open ? '▴' : '▾';
      return;
    }
    const p = e.target.closest('#pfTab .pcard, #pfTab .pf-post, .ab-team .pcard');
    if (!p || e.target.closest('button, a, input, textarea, video')) return;
    p.classList.toggle('expanded');
  });
})();

initSocial();
}, 60);
setTimeout(() => { try { hydrateIcons(); } catch (e) {} }, 0);
})();
