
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
