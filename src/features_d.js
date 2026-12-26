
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
