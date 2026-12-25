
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
