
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
