import crypto from 'crypto';
import { get, set, del, cmd, kvConfigured } from '../lib/kv.js';
import { hashPw, newToken } from '../lib/auth.js';
import { clientIp, rateLimiter, sessionUser } from '../lib/social.js';

const OWNER = 'zunscript';
const PW_SALT = '8444bc877f48a686';
const PW_HASH = 'b40ee7b18bc692eb5f35a74a95d8cf1a847a95c7a5cc8269916d06622e0e5c31cbe683a28839858a7cb8e5f86e30802c03a4894935b8878d343c79ea5e2eeb9e';
const CATS = new Set(['telegram', 'whatsapp', 'discord']);
const KEY = 'sb:scripts';
const _rl = rateLimiter();
const _saveRl = rateLimiter();

function safeName(n, fallback = 'script.txt') {
  const s = String(n || '').replace(/[\\/:*?"<>|\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
  return s || fallback;
}
function parseDataUrl(s) {
  const m = /^data:([^;,]+)?(;base64)?,(.*)$/s.exec(String(s || ''));
  if (!m) return null;
  if (m[2]) return { mime: m[1] || 'application/octet-stream', buf: Buffer.from(m[3], 'base64') };
  return { mime: m[1] || 'text/plain', buf: Buffer.from(decodeURIComponent(m[3]), 'utf8') };
}
function bearer(req) {
  const h = req.headers.authorization || '';
  return h.startsWith('Bearer ') ? h.slice(7).trim() : '';
}
async function isOwner(req) {
  const tok = bearer(req);
  if (tok && (await get('sbt:' + tok)) === OWNER) return true;
  const s = await sessionUser(req);
  return !!(s && s.key === OWNER);
}
async function ensureOwnerAccount() {
  if (await get('u:' + OWNER)) return;
  const salt = 'bbb62b9c81834c5f5b71eb1a6685f446';
  const user = {
    username: OWNER, passSalt: salt, passHash: '18088639f2b9a8ae91b5af14a43c36871948bfb651a24d354b9644830b6e9842c53bda9a32ff302113ba05624bec0ca80dd7bab02cb64070f67f082122cdec9e',
    bio: 'Pengelola Script Bot Whor\'Rives', pp: '', followers: 0, friends: [], likes: 0, posts: [],
    xp: 0, streak: 0, last: null, favs: [], runs: 0, createdAt: Date.now()
  };
  await set('u:' + OWNER, user);
}
function summary(s) {
  const f = s.file || {};
  return { id: s.id, name: s.name, desc: s.desc, cat: s.cat, filename: s.filename, mime: s.mime, size: s.size, author: s.author, ts: s.ts, updated: s.updated };
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  if (!kvConfigured()) return res.status(503).json({ error: 'KV belum terpasang' });

  if (req.method === 'GET') {
    if (req.query.id) {
      const list = (await get(KEY)) || [];
      const s = list.find(x => x.id === String(req.query.id));
      if (!s) return res.status(404).json({ error: 'Script tidak ditemukan' });
      return res.status(200).json({ script: s });
    }
    const list = (await get(KEY)) || [];
    const cat = String(req.query.cat || 'all').toLowerCase();
    const out = list.filter(s => cat === 'all' || s.cat === cat).sort((a, b) => (b.updated || b.ts || 0) - (a.updated || a.ts || 0)).map(summary);
    return res.status(200).json({ scripts: out, total: out.length, owner: OWNER });
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method tidak dikenal' });
  const b = req.body || {};
  const action = String(b.action || '');
  const ip = clientIp(req);

  if (action === 'login') {
    if (_rl(ip, 6, 10 * 60 * 1000)) return res.status(429).json({ error: 'Kebanyakan percobaan. Coba lagi beberapa menit.' });
    const u = String(b.username || '').trim().toLowerCase();
    const p = String(b.password || '');
    let ok = false;
    if (u === OWNER && p) {
      const a = crypto.scryptSync(p, PW_SALT, 64);
      const c = Buffer.from(PW_HASH, 'hex');
      ok = a.length === c.length && crypto.timingSafeEqual(a, c);
    }
    if (!ok) return res.status(401).json({ error: 'Username atau password akun khusus salah' });
    await ensureOwnerAccount();
    const token = newToken();
    await cmd(['SET', 'sbt:' + token, OWNER, 'EX', 60 * 60 * 24 * 30]);
    return res.status(200).json({ token, user: OWNER });
  }
  if (action === 'logout') {
    const tok = bearer(req);
    if (tok) await del('sbt:' + tok);
    return res.status(200).json({ ok: true });
  }
  if (action === 'check') {
    return res.status(200).json({ owner: await isOwner(req), user: OWNER });
  }

  if (action === 'save') {
    if (!(await isOwner(req))) return res.status(401).json({ error: 'Butuh login akun khusus' });
    if (_saveRl(ip, 40, 10 * 60 * 1000)) return res.status(429).json({ error: 'Terlalu banyak perubahan, tunggu sebentar' });
    const name = String(b.name || '').trim().slice(0, 80);
    const desc = String(b.desc || '').trim().slice(0, 700);
    const cat = String(b.cat || '').toLowerCase();
    const filename = safeName(b.filename, 'script.txt');
    if (name.length < 2) return res.status(400).json({ error: 'Nama script minimal 2 karakter' });
    if (!CATS.has(cat)) return res.status(400).json({ error: 'Kategori tidak valid' });
    const parsed = parseDataUrl(b.data);
    if (!parsed || !parsed.buf.length) return res.status(400).json({ error: 'File script tidak terbaca' });
    if (parsed.buf.length > 600 * 1024) return res.status(400).json({ error: 'Ukuran file maksimal 600 KB' });
    const data = 'data:' + parsed.mime + ';base64,' + parsed.buf.toString('base64');
    const list = (await get(KEY)) || [];
    const old = b.id ? list.find(x => x.id === String(b.id)) : null;
    const totalBytes = list.reduce((n, x) => n + (Number(x.size) || 0), 0) - (old ? Number(old.size) || 0 : 0);
    if (totalBytes + parsed.buf.length > 4.2 * 1024 * 1024) return res.status(400).json({ error: 'Penyimpanan script penuh. Hapus script lama dulu.' });
    const now = Date.now();
    const item = {
      id: old ? old.id : crypto.randomBytes(6).toString('hex'),
      name, desc, cat, filename, mime: parsed.mime, size: parsed.buf.length,
      data, author: OWNER, ts: old ? old.ts : now, updated: now
    };
    let next;
    if (old) next = list.map(x => x.id === old.id ? item : x);
    else {
      if (list.length >= 60) return res.status(400).json({ error: 'Maksimal 60 script. Hapus yang lama dulu.' });
      next = list.concat([item]);
    }
    await set(KEY, next);
    return res.status(200).json({ script: summary(item) });
  }
  if (action === 'delete') {
    if (!(await isOwner(req))) return res.status(401).json({ error: 'Butuh login akun khusus' });
    const id = String(b.id || '');
    const list = (await get(KEY)) || [];
    const next = list.filter(x => x.id !== id);
    if (next.length === list.length) return res.status(404).json({ error: 'Script tidak ditemukan' });
    await set(KEY, next);
    return res.status(200).json({ ok: true });
  }
  return res.status(400).json({ error: 'Aksi tidak dikenal' });
}
