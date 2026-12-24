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
