import crypto from 'crypto';
import { hashPw, newToken, publicUser } from '../lib/auth.js';
import { get, set, del } from '../lib/kv.js';
import { kvConfigured } from '../lib/kv.js';

const COOKIE = 'wr_session';
const _rl = new Map();
function limited(ip, max = 10, win = 10 * 60 * 1000) {
  const now = Date.now();
  const e = _rl.get(ip) || { n: 0, t: now };
  if (now - e.t > win) { e.n = 0; e.t = now; }
  e.n++; _rl.set(ip, e);
  if (_rl.size > 5000) { for (const [k, v] of _rl) if (now - v.t > win) _rl.delete(k); }
  return e.n > max;
}

function readCookie(req) {
  const raw = req.headers.cookie || '';
  const part = raw.split(';').map(s => s.trim()).find(v => v.startsWith(COOKIE + '='));
  return part ? decodeURIComponent(part.slice(COOKIE.length + 1)) : null;
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  if (!kvConfigured()) return res.status(503).json({ error: 'KV belum terpasang' });

  const action = (req.query.action || (req.body && req.body.action) || 'me');

  if (req.method === 'POST' && action === 'logout') {
    const t = readCookie(req);
    if (t) await del('s:' + t);
    res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
    return res.status(200).json({ ok: true });
  }

  if (req.method === 'POST' && (action === 'register' || action === 'login')) {
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || (req.socket && req.socket.remoteAddress) || 'unknown';
    if (limited(ip)) { res.setHeader('retry-after', '600'); return res.status(429).json({ error: 'Kebanyakan percobaan. Coba lagi 10 menit lagi ya.' }); }
    const { username, password } = req.body || {};
    if (!username || !password) return res.status(400).json({ error: 'Username dan password wajib' });
    const k = String(username).trim().toLowerCase();
    if (!/^[a-z0-9_]{3,20}$/.test(k)) return res.status(400).json({ error: 'Username 3–20 karakter: huruf, angka, underscore' });
    if (String(password).length < 6) return res.status(400).json({ error: 'Password minimal 6 karakter' });

    if (action === 'register') {
      if (await get('u:' + k)) return res.status(409).json({ error: 'Username sudah terdaftar' });
      const salt = crypto.randomBytes(16).toString('hex');
      const user = {
        username: String(username).trim(), passSalt: salt, passHash: hashPw(password, salt),
        bio: '', pp: '', followers: 0, friends: [], likes: 0, posts: [],
        xp: 0, streak: 0, last: null, favs: [], runs: 0, createdAt: Date.now()
      };
      await set('u:' + k, user);
      _rl.delete(ip);
      const t = newToken(); await set('s:' + t, k);
      res.setHeader('Set-Cookie', `${COOKIE}=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000; Secure`);
      return res.status(200).json({ user: publicUser(user) });
    }

    const user = await get('u:' + k);
    if (!user) return res.status(401).json({ error: 'Akun tidak ditemukan' });
    const ok = crypto.scryptSync(String(password), user.passSalt, 64).toString('hex') === user.passHash;
    if (!ok) return res.status(401).json({ error: 'Password salah' });
    _rl.delete(ip);
    const t = newToken(); await set('s:' + t, k);
    res.setHeader('Set-Cookie', `${COOKIE}=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000; Secure`);
    return res.status(200).json({ user: publicUser(user) });
  }

  if (req.method === 'GET' && action === 'me') {
    const t = readCookie(req);
    if (!t) return res.status(401).json({ error: 'Belum login' });
    const k = await get('s:' + t);
    if (!k) return res.status(401).json({ error: 'Sesi tidak valid' });
    const user = await get('u:' + k);
    if (!user) return res.status(401).json({ error: 'Akun tidak ditemukan' });
    return res.status(200).json({ user: publicUser(user) });
  }

  return res.status(405).json({ error: 'Method tidak dikenal' });
}
