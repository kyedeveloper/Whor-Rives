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
