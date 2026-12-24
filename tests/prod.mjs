import { chromium } from 'playwright-core';
const BASE = 'https://whor-rives.vercel.app';
const b = await chromium.launch({ args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
const errs = [];
p.on('pageerror', e => errs.push('pageerror: ' + e.message));
await p.goto(BASE + '/index.html?fresh=1' + Date.now(), { waitUntil: 'load' });
await p.waitForFunction(() => typeof TOOLS !== 'undefined' && TOOLS.length > 0, null, { timeout: 30000 });
const info = await p.evaluate(async () => {
  localStorage.removeItem('wr-onboard');
  document.getElementById('onb')?.remove();
  const m = document.querySelector('link[rel="manifest"]');
  const regs = navigator.serviceWorker ? await navigator.serviceWorker.getRegistrations() : [];
  return { tools: TOOLS.length, title: document.title, manifest: !!m, sw: regs.length, ttsFields: (TOOLS.find(t => t.id === 'tts') || {}).fields?.map(f => f.k).join(','), ttsmp3: !!TOOLS.find(t => t.id === 'ttsmp3') };
});
console.log(JSON.stringify(info));
// promptlib live
await p.evaluate(() => { location.hash = '#t=promptlib'; });
await p.waitForSelector('#drawer.open');
await p.locator('#drRun').click();
await p.waitForSelector('.pl-item', { timeout: 15000 });
const pl = await p.evaluate(() => ({ items: document.querySelectorAll('.pl-item').length, groups: document.querySelectorAll('.pl-group').length }));
console.log('promptlib', JSON.stringify(pl));
// tts -> cek select suara & hasil
await p.evaluate(() => { location.hash = '#t=tts'; });
await p.waitForTimeout(400);
const tts = await p.evaluate(() => ({ selects: [...document.querySelectorAll('#drForm select')].map(s => s.dataset.k + ':' + s.options.length) }));
console.log('tts', JSON.stringify(tts));
// ttsmp3 -> tombol unduh
await p.evaluate(() => { location.hash = '#t=ttsmp3'; });
await p.waitForTimeout(400);
await p.fill('#drForm [data-k="v"]', 'Halo dari warung Whor Rives');
await p.locator('#drRun').click();
await p.waitForSelector('#drOut .media-item, #drOut audio', { timeout: 30000 }).catch(() => {});
const out = await p.evaluate(() => ({ media: !!document.querySelector('#drOut .media-item'), audio: !!document.querySelector('#drOut audio'), txt: document.getElementById('drOut').innerText.slice(0, 120) }));
console.log('ttsmp3', JSON.stringify(out));
// share buttons
await p.evaluate(() => { location.hash = '#t=terbilang'; });
await p.waitForTimeout(400);
await p.fill('#drForm [data-k="v"]', '125000');
await p.locator('#drRun').click();
await p.waitForSelector('#drOut [data-wa]', { timeout: 15000 }).catch(() => {});
console.log('share', JSON.stringify(await p.evaluate(() => ({ wa: !!document.querySelector('#drOut [data-wa]'), tg: !!document.querySelector('#drOut [data-tg]') }))));
console.log('errs', errs.length, errs.slice(0, 3).join(' | '));
await b.close();
