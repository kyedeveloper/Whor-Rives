// Smoke test: buka semua tool di Whor'Rives lewat deep link, pastikan drawer kepasang,
// formulir/live UI muncul, lalu tes alur utama (palette, kategori, profil, settings).
// Jalankan: node tests/smoke.mjs [baseUrl]
import { chromium } from 'playwright-core';

const BASE = process.argv[2] || 'http://127.0.0.1:8099/index.html';
const headless = process.env.HEADED ? false : true;
const browser = await chromium.launch({ headless, args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 420, height: 880 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

const errors = [];
let lastId = '';
page.on('crash', () => { fail('crash', 'halaman crash di ' + lastId); console.log('CRASH at', lastId); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 200)); });

const results = { total: 0, tools: 0, ok: 0, fail: [], flows: [], errors };
const fail = (name, why) => results.fail.push({ name, why });

await page.goto(BASE + (BASE.includes('?') ? '&' : '?') + 'fresh=1', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => typeof TOOLS !== 'undefined' && TOOLS.length > 0, null, { timeout: 15000 });
await page.evaluate(() => {
  localStorage.removeItem('wr-onboard');
  const ov = document.getElementById('onb');
  if (ov) ov.remove();
});

const meta = await page.evaluate(() => ({
  title: document.title,
  tools: TOOLS.length,
  cats: Array.from(document.querySelectorAll('#cats .cat')).length,
  ids: TOOLS.map(t => t.id),
  cards: document.querySelectorAll('#grid .card').length,
  hasManifest: !!document.querySelector('link[rel="manifest"]'),
  hasSw: 'serviceWorker' in navigator
}));
results.total = meta.tools;

if (meta.tools < 170) fail('jumlah tool', `cuma ${meta.tools}`);
if (meta.cats < 12) fail('kategori', `cuma ${meta.cats}`);
if (!meta.hasManifest) fail('manifest', 'link manifest nggak ada');
if (!meta.ids.includes('qroff')) fail('tool v5', 'qroff nggak ada');
if (!meta.ids.includes('bundel')) fail('tool v5', 'bundel nggak ada');
results.flows.push(`registry: ${meta.tools} tool, ${meta.cats} kategori, ${meta.cards} kartu di grid`);

// 1) Semua tool: buka via hash, cek drawer + field/live
const ids = meta.ids;
for (const id of ids) {
  try {
    lastId = id;
    await page.evaluate(id => { location.hash = '#t=' + id; }, id);
    await page.waitForFunction(() => {
      const d = document.getElementById('drawer');
      const t = document.getElementById('drTitle');
      return d && d.classList.contains('open') && t && t.textContent.trim().length > 0;
    }, null, { timeout: 3000 }).catch(() => {});
    const info = await page.evaluate(id => {
      const d = document.getElementById('drawer');
      const t = TOOLS.find(x => x.id === id);
      const open = !!(d && d.classList.contains('open'));
      const name = (d && document.getElementById('drTitle') ? document.getElementById('drTitle').textContent.trim() : '');
      const fields = d ? d.querySelectorAll('#drForm [data-k]').length : 0;
      const live = !!(d && d.querySelector('#drOut .live-host, #drOut .pl-item, #drOut [data-live], #drOut button'));
      const run = d && document.getElementById('drRun') ? !document.getElementById('drRun').hidden : false;
      return { open, name, fields, live, run, hasDef: !!t, needInput: t && (t.fields || []).some(f => ['image', 'file'].includes(f.type)) };
    }, id);
    if (!info.open || !info.name) fail(id, 'drawer nggak kebuka / nama kosong');
    else if (!info.fields && !info.live && !info.run) fail(id, 'nggak ada form/live/run');
    else results.ok++;
  } catch (e) {
    fail(id, 'error di ' + lastId + ': ' + String(e).slice(0, 120));
    if (page.isClosed()) { console.log('PAGE CLOSED at', lastId); break; }
  }
}
results.flows.push(`buka semua tool: ${results.ok}/${results.total} lolos`);

// 2) Jalankan tool teks tanpa input wajib, pastikan ada output
const canRun = await page.evaluate(() => TOOLS.filter(t => t.fields && t.fields.every(f => !['image', 'file'].includes(f.type)) && (t.fields.length ? t.fields.every(f => f.def !== undefined || f.type === 'checkbox') : true) && !/tts|speak|ai|tiktok|wa\b|img|gambar|satuan/i.test(t.id)).slice(0, 12).map(t => ({ id: t.id, name: t.name })));
let runOk = 0, runTried = 0;
for (const t of canRun) {
  runTried++;
  try {
    await page.evaluate(id => { location.hash = '#t=' + id; }, t.id);
    await page.waitForTimeout(180);
    const btn = await page.$('#drRun');
    if (!btn) { fail(t.id, 'tombol run nggak ada'); continue; }
    await btn.click();
    await page.waitForFunction(() => {
      const o = document.getElementById('drOut');
      return o && o.textContent.trim().length > 2;
    }, null, { timeout: 5000 }).catch(() => {});
    const outLen = await page.evaluate(() => document.getElementById('drOut').textContent.trim().length);
    if (outLen > 2) runOk++; else fail(t.id, 'output kosong setelah run');
  } catch (e) { fail(t.id, 'run error: ' + String(e).slice(0, 100)); }
}
results.flows.push(`jalankan ${runTried} tool sampling: ${runOk} ngeluarin output`);

// 3) Flow UI: palette Ctrl+K + angka, kategori, profil, mode fokus, riwayat
await page.evaluate(() => { location.hash = '#tools'; });
await page.keyboard.press('Control+k');
await page.waitForTimeout(350);
const pal = await page.evaluate(() => ({ open: !!(document.getElementById('palette') && document.getElementById('palette').classList.contains('show')), items: document.querySelectorAll('#palList .pal-item, #palette [data-tool]').length }));
results.flows.push(`palette Ctrl+K: ${pal.open ? 'kebuka' : 'GAGAL'} (${pal.items} item)`);
if (!pal.open) fail('palette', 'Ctrl+K nggak buka');

await page.keyboard.press('Escape');
await page.evaluate(() => { const c = document.querySelector('#cats .cat[data-cat="baru"]'); if (c) c.click(); });
await page.waitForTimeout(300);
const baruCount = await page.evaluate(() => document.querySelectorAll('#grid .card').length);
results.flows.push(`kategori Baru: ${baruCount} kartu`);
if (baruCount < 5) fail('kategori baru', `kartu cuma ${baruCount}`);

await page.evaluate(() => { const b = document.querySelector('.nav-btn[data-view="profile"]'); if (b) b.click(); });
await page.waitForTimeout(400);
const prof = await page.evaluate(() => ({
  view: !!document.querySelector('#view-profile.active, #view-profile:not([hidden])'),
  acts: document.querySelectorAll('.pf-acts button, .pf-acts a, [data-pf]').length,
  av: !!document.querySelector('#pfAv, .pf-av, .avatar')
}));
results.flows.push(`profil: ${prof.acts} tombol aksi, avatar ${prof.av ? 'ada' : 'nggak ketemu'}`);

await browser.close();

console.log('\n=== SMOKE RESULT ===');
for (const f of results.flows) console.log('• ' + f);
console.log(`tool lolos: ${results.ok}/${results.total}`);
console.log(`gagal: ${results.fail.length}`);
for (const f of results.fail.slice(0, 40)) console.log('  ✗ ' + f.name + ' — ' + f.why);
if (errors.length) {
  console.log('console/page errors (10 pertama):');
  for (const e of errors.slice(0, 10)) console.log('  ! ' + e);
}
const code = results.fail.length || errors.filter(e => !/favicon|manifest|sw\.js|429|503|404|ERR_FAILED|frankfurter|CORS/.test(e)).length ? 1 : 0;
process.exit(code);
