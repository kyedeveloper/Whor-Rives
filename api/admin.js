import { kvConfigured, cmd, get, set } from '../lib/kv.js';
import { adminConfigured, adminSourceInfo, adminCheck, adminSetup, adminRotate } from '../lib/admin.js';
import { publicUser } from '../lib/auth.js';

const _rl = new Map();
function limited(ip, max = 12, win = 60 * 1000) {
  const now = Date.now();
  const e = _rl.get(ip) || { n: 0, t: now };
  if (now - e.t > win) { e.n = 0; e.t = now; }
  e.n++; _rl.set(ip, e);
  return e.n > max;
}

function xpForLevel(target) {
  const lvl = Math.max(1, Math.min(100, Math.floor(Number(target) || 1)));
  let xp = 0, need = 90;
  for (let l = 1; l < lvl; l++) { xp += need; need = Math.round(need * 1.12); }
  return xp;
}

function levelOf(xp) {
  let l = 1, need = 90, left = Math.max(0, Math.floor(Number(xp) || 0));
  while (left >= need && l < 100) { left -= need; l++; need = Math.round(need * 1.12); }
  return l;
}

async function listUsers() {
  let cursor = '0', keys = [], pages = 0;
  do {
    const r = await cmd(['SCAN', cursor, 'MATCH', 'u:*', 'COUNT', '100']);
    if (!Array.isArray(r) || !Array.isArray(r[1])) throw new Error('SCAN balik bukan daftar key');
    cursor = String(r[0] || '0');
    keys = keys.concat(r[1]);
    pages++;
  } while (cursor !== '0' && pages < 50);
  const users = [];
  for (const k of keys.slice(0, 200)) {
    const u = await get(k);
    if (u && u.username) users.push(publicUser(u));
  }
  users.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  return users;
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  res.setHeader('cache-control', 'no-store');

  if (req.method === 'GET') {
    const source = await adminSourceInfo();
    return res.status(200).json({
      configured: !!source,
      source,
      kv: kvConfigured(),
      hint: source === 'env'
        ? 'Key admin diatur lewat Environment Variable ADMIN_KEY di Vercel.'
        : source === 'panel'
          ? 'Key admin tersimpan di KV. Masuk pakai key yang dibuat saat setup.'
          : 'Belum ada key admin. Buka panel admin untuk membuatnya sekali saja.'
    });
  }

  if (req.method === 'POST') {
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || (req.socket && req.socket.remoteAddress) || 'unknown';
    let b = req.body;
    if (typeof b === 'string') { try { b = JSON.parse(b || '{}'); } catch (e) { b = {}; } }
    b = b || {};
    const action = String(b.action || '');
    const key = String(b.key || req.headers['x-admin-key'] || '');
    const limit = action === 'login' || action === 'verify' || action === 'setup' ? 12 : 30;
    if (limited(ip, limit, 60 * 1000)) return res.status(429).json({ error: 'Terlalu banyak request. Coba lagi sebentar.' });

    if (action === 'setup') {
      const r = await adminSetup(key);
      if (!r.ok) return res.status(r.code || 400).json({ error: r.error });
      return res.status(200).json({ ok: true, source: await adminSourceInfo() });
    }
    if (action === 'login' || action === 'verify') {
      const ok = await adminCheck(key);
      if (!ok) return res.status(401).json({ error: 'Key admin salah.' });
      return res.status(200).json({ ok: true, source: await adminSourceInfo() });
    }
    if (action === 'rotate') {
      const r = await adminRotate(key, String(b.newKey || ''));
      if (!r.ok) return res.status(r.code || 400).json({ error: r.error });
      return res.status(200).json({ ok: true });
    }
    if (action === 'listUsers' || action === 'getUser' || action === 'setUser') {
      if (!kvConfigured()) return res.status(503).json({ error: 'KV belum terpasang' });
      if (!(await adminCheck(key))) return res.status(401).json({ error: 'Key admin salah.' });
      const username = String(b.username || '').trim().toLowerCase();
      if (!/^[a-z0-9_]{3,20}$/.test(username)) return res.status(400).json({ error: 'Username tidak valid (3–20 karakter, huruf/angka/underscore).' });
      if (action === 'getUser') {
        const user = await get('u:' + username);
        if (!user) return res.status(404).json({ error: 'Akun tidak ditemukan.' });
        return res.status(200).json({ ok: true, user: publicUser(user) });
      }
      if (action === 'listUsers') {
        const users = await listUsers();
        return res.status(200).json({ ok: true, count: users.length, users });
      }
      const user = await get('u:' + username);
      if (!user) return res.status(404).json({ error: 'Akun tidak ditemukan.' });
      const mode = b.mode === 'level' ? 'level' : 'xp';
      let xp;
      if (mode === 'level') {
        const lvl = Math.max(1, Math.min(100, Math.floor(Number(b.level) || 1)));
        xp = xpForLevel(lvl);
      } else {
        xp = Math.max(0, Math.min(1e9, Math.floor(Number(b.xp) || 0)));
      }
      user.xp = xp;
      user.streak = Number(user.streak) || 0;
      await set('u:' + username, user);
      return res.status(200).json({ ok: true, user: publicUser(user), xp, level: levelOf(xp) });
    }
    return res.status(400).json({ error: 'Action tidak dikenal. Pakai setup, login, verify, rotate, listUsers, atau setUser.' });
  }

  return res.status(405).json({ error: 'Method tidak dikenal' });
}
