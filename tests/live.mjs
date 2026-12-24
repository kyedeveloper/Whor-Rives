import { chromium } from 'playwright-core';
const BASE = process.env.BASE || 'http://127.0.0.1:8099';
const b = await chromium.launch({ args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 420, height: 880 } });
const errs = [];
p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
await p.goto(BASE + '/index.html?fresh=1' + Date.now());
await p.waitForFunction(() => typeof TOOLS !== 'undefined' && TOOLS.length > 0, null, { timeout: 20000 });
await p.evaluate(() => { localStorage.removeItem('wr-onboard'); const o = document.getElementById('onb'); if (o) o.remove(); });
console.log('tools', await p.evaluate(() => TOOLS.length));

// promptlib
await p.evaluate(() => { location.hash = '#t=promptlib'; });
await p.waitForSelector('#drawer.open #drTitle');
await p.waitForTimeout(200);
console.log('pl fields', await p.evaluate(() => document.querySelectorAll('#drForm [data-k]').length));
await p.click('#drRun');
await p.waitForFunction(() => document.querySelectorAll('.pl-item').length > 0, null, { timeout: 10000 });
console.log('pl items', await p.evaluate(() => document.querySelectorAll('.pl-item').length), 'groups', await p.evaluate(() => document.querySelectorAll('.pl-group').length));
await p.click('.pl-item [data-pl]');
await p.waitForTimeout(150);
console.log('pl toast', await p.evaluate(() => (document.querySelector('#toasts') || {}).innerText || ''));

// bundel
await p.evaluate(() => { location.hash = '#t=bundel'; });
await p.waitForSelector('#drawer.open #drTitle');
console.log('bd fields', await p.evaluate(() => document.querySelectorAll('#drForm [data-k]').length));
await p.click('#drRun');
await p.waitForSelector('#bdGo', { timeout: 10000 });
await p.fill('#bdNama', 'Warung Rives');
await p.fill('#bdNo', '08123456789');
await p.fill('#bdPesan', 'Halo kak, mau order nasi goreng');
await p.fill('#bdHarga', 'Rp 25.000');
await p.click('#bdGo');
await p.waitForFunction(() => document.querySelector('#bdOut svg') && document.querySelector('#bdOut').innerText.length > 5, null, { timeout: 10000 });
console.log('bd out', JSON.stringify(await p.evaluate(() => ({ txt: document.querySelector('#bdOut').innerText.replace(/\n/g, ' | ').slice(0, 160), svg: !!document.querySelector('#bdOut svg'), btns: document.querySelectorAll('#bdOut [data-b]').length, wa: (document.querySelector('#bdOut a') || {}).href || '' }))));
console.log('errs', errs.join(' ; '));
await b.close();
