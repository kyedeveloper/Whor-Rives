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
