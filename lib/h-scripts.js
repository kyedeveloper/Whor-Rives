import crypto from 'crypto';
import { get, set, del, cmd, kvConfigured } from './kv.js';
import { hashPw, newToken } from './auth.js';
import { clientIp, rateLimiter, sessionUser } from './social.js';

const OWNER = 'zunscript';
const PW_SALT = '8444bc877f48a686';
const PW_HASH = 'b40ee7b18bc692eb5f35a74a95d8cf1a847a95c7a5cc8269916d06622e0e5c31cbe683a28839858a7cb8e5f86e30802c03a4894935b8878d343c79ea5e2eeb9e';
const CATS = new Set(['telegram', 'whatsapp', 'discord']);
const KEY = 'sb:scripts';
const MAX_FILE = 15 * 1024 * 1024;      // 15 MB per file
const CHUNK_SIZE = 512 * 1024;           // 512 KB raw per chunk (aman di bawah limit body Vercel & KV)
const MAX_TOTAL = 80 * 1024 * 1024;      // kuota total penyimpanan script
const TMP_TTL = 3600;                     // upload sementara kedaluwarsa 1 jam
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
  return { id: s.id, name: s.name, desc: s.desc, cat: s.cat, filename: s.filename, mime: s.mime, size: s.size, chunks: s.chunks || 0, author: s.author, ts: s.ts, updated: s.updated };
}

async function rawGet(key) { return cmd(['GET', key]); }
async function rawSet(key, val, ttl) {
  return ttl ? cmd(['SET', key, val, 'EX', ttl]) : cmd(['SET', key, val]);
}
async function dropChunks(id, n) {
  for (let i = 0; i < (Number(n) || 0); i++) { try { await del('sb:d:' + id + ':' + i); } catch (e) {} }
}
async function saveMeta(id, patch) {
  const list = (await get(KEY)) || [];
  const idx = list.findIndex(x => x.id === id);
  if (idx < 0) return null;
  list[idx] = Object.assign({}, list[idx], patch, { updated: Date.now() });
  await set(KEY, list);
  return summary(list[idx]);
}
function validMeta(b) {
  const name = String(b.name || '').trim().slice(0, 80);
  const desc = String(b.desc || '').trim().slice(0, 700);
  const cat = String(b.cat || '').toLowerCase();
  const filename = safeName(b.filename, 'script.txt');
  const mime = String(b.mime || 'application/octet-stream').slice(0, 120);
  return { name, desc, cat, filename, mime };
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  if (!kvConfigured()) return res.status(503).json({ error: 'KV belum terpasang' });

  if (req.method === 'GET') {
    if (req.query.id) {
      const list = (await get(KEY)) || [];
      const s = list.find(x => x.id === String(req.query.id));
      if (!s) return res.status(404).json({ error: 'Script tidak ditemukan' });
      if (req.query.chunk != null && req.query.chunk !== '') {
        const i = Number(req.query.chunk);
        if (!s.chunks || i < 0 || i >= s.chunks) return res.status(404).json({ error: 'Potongan file tidak ada' });
        const part = await rawGet('sb:d:' + s.id + ':' + i);
        if (part == null) return res.status(404).json({ error: 'Data potongan hilang' });
        return res.status(200).json({ i, data: part });
      }
      const out = Object.assign({}, s);
      if (s.chunks) delete out.data;
      return res.status(200).json({ script: out });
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

  if (action === 'init') {
    if (!(await isOwner(req))) return res.status(401).json({ error: 'Butuh login akun khusus' });
    if (_saveRl(ip, 20, 10 * 60 * 1000)) return res.status(429).json({ error: 'Terlalu banyak perubahan, tunggu sebentar' });
    const m = validMeta(b);
    if (m.name.length < 2) return res.status(400).json({ error: 'Nama script minimal 2 karakter' });
    if (!CATS.has(m.cat)) return res.status(400).json({ error: 'Kategori tidak valid' });
    const size = Number(b.size) || 0;
    if (size <= 0) return res.status(400).json({ error: 'File script tidak terbaca' });
    if (size > MAX_FILE) return res.status(400).json({ error: 'Ukuran file maksimal 15 MB' });
    const list = (await get(KEY)) || [];
    const oldId = b.id ? String(b.id) : '';
    const old = oldId ? list.find(x => x.id === oldId) : null;
    if (oldId && !old) return res.status(404).json({ error: 'Script yang mau diedit tidak ditemukan' });
    const totalBytes = list.reduce((n, x) => n + (Number(x.size) || 0), 0) - (old ? Number(old.size) || 0 : 0);
    if (totalBytes + size > MAX_TOTAL) return res.status(400).json({ error: 'Penyimpanan script penuh. Hapus script lama dulu.' });
    if (!old && list.length >= 60) return res.status(400).json({ error: 'Maksimal 60 script. Hapus yang lama dulu.' });
    const uploadId = crypto.randomBytes(9).toString('hex');
    const pending = Object.assign({ id: oldId || null, size }, m);
    await rawSet('sb:up:' + uploadId, JSON.stringify(pending), TMP_TTL);
    return res.status(200).json({ uploadId, chunkSize: CHUNK_SIZE, chunks: Math.ceil(size / CHUNK_SIZE) });
  }
  if (action === 'chunk') {
    if (!(await isOwner(req))) return res.status(401).json({ error: 'Butuh login akun khusus' });
    const uploadId = String(b.uploadId || '');
    if (!/^[a-f0-9]{18}$/.test(uploadId)) return res.status(400).json({ error: 'Sesi upload tidak valid' });
    const up = await rawGet('sb:up:' + uploadId);
    if (!up) return res.status(400).json({ error: 'Sesi upload kedaluwarsa, ulangi upload' });
    const i = Number(b.i);
    const total = Math.ceil(Number(JSON.parse(up).size) / CHUNK_SIZE);
    if (!Number.isInteger(i) || i < 0 || i >= total) return res.status(400).json({ error: 'Nomor potongan tidak valid' });
    const data = String(b.data || '');
    if (!/^[A-Za-z0-9+/=]+$/.test(data) || data.length > Math.ceil(CHUNK_SIZE / 3) * 4 + 8) return res.status(400).json({ error: 'Potongan file tidak valid' });
    await rawSet('sb:upd:' + uploadId + ':' + i, data, TMP_TTL);
    return res.status(200).json({ ok: true, i });
  }
  if (action === 'commit') {
    if (!(await isOwner(req))) return res.status(401).json({ error: 'Butuh login akun khusus' });
    const uploadId = String(b.uploadId || '');
    if (!/^[a-f0-9]{18}$/.test(uploadId)) return res.status(400).json({ error: 'Sesi upload tidak valid' });
    const upRaw = await rawGet('sb:up:' + uploadId);
    if (!upRaw) return res.status(400).json({ error: 'Sesi upload kedaluwarsa, ulangi upload' });
    const up = JSON.parse(upRaw);
    const n = Math.ceil(Number(up.size) / CHUNK_SIZE);
    let bytes = 0;
    for (let i = 0; i < n; i++) {
      const part = await rawGet('sb:upd:' + uploadId + ':' + i);
      if (part == null) return res.status(400).json({ error: 'Potongan ' + (i + 1) + ' belum terkirim, ulangi upload' });
      const len = Math.floor(String(part).length * 3 / 4) - (String(part).endsWith('==') ? 2 : String(part).endsWith('=') ? 1 : 0);
      bytes += len;
    }
    if (bytes > MAX_FILE) return res.status(400).json({ error: 'Ukuran file maksimal 15 MB' });
    const list = (await get(KEY)) || [];
    const old = up.id ? list.find(x => x.id === up.id) : null;
    const totalBytes = list.reduce((acc, x) => acc + (Number(x.size) || 0), 0) - (old ? Number(old.size) || 0 : 0);
    if (totalBytes + bytes > MAX_TOTAL) return res.status(400).json({ error: 'Penyimpanan script penuh. Hapus script lama dulu.' });
    const now = Date.now();
    const id = old ? old.id : crypto.randomBytes(6).toString('hex');
    if (old && old.chunks && (!old.chunks || old.id !== id)) { /* noop */ }
    if (old) await dropChunks(id, old.chunks);
    for (let i = 0; i < n; i++) {
      const tmp = 'sb:upd:' + uploadId + ':' + i;
      const dst = 'sb:d:' + id + ':' + i;
      try { await cmd(['RENAME', tmp, dst]); }
      catch (e) { const part = await rawGet(tmp); await rawSet(dst, part); await del(tmp); }
    }
    await del('sb:up:' + uploadId);
    const item = {
      id, name: up.name, desc: up.desc, cat: up.cat, filename: up.filename, mime: up.mime,
      size: bytes, chunks: n, author: OWNER, ts: old ? old.ts : now, updated: now
    };
    const next = old ? list.map(x => x.id === id ? item : x) : list.concat([item]);
    await set(KEY, next);
    return res.status(200).json({ script: summary(item) });
  }
  if (action === 'meta') {
    if (!(await isOwner(req))) return res.status(401).json({ error: 'Butuh login akun khusus' });
    const id = String(b.id || '');
    const m = validMeta(b);
    if (m.name.length < 2) return res.status(400).json({ error: 'Nama script minimal 2 karakter' });
    if (!CATS.has(m.cat)) return res.status(400).json({ error: 'Kategori tidak valid' });
    const s = await saveMeta(id, m);
    if (!s) return res.status(404).json({ error: 'Script tidak ditemukan' });
    return res.status(200).json({ script: s });
  }
  if (action === 'save') {
    if (!(await isOwner(req))) return res.status(401).json({ error: 'Butuh login akun khusus' });
    if (_saveRl(ip, 40, 10 * 60 * 1000)) return res.status(429).json({ error: 'Terlalu banyak perubahan, tunggu sebentar' });
    const m = validMeta(b);
    if (m.name.length < 2) return res.status(400).json({ error: 'Nama script minimal 2 karakter' });
    if (!CATS.has(m.cat)) return res.status(400).json({ error: 'Kategori tidak valid' });
    const parsed = parseDataUrl(b.data);
    if (!parsed || !parsed.buf.length) return res.status(400).json({ error: 'File script tidak terbaca' });
    if (parsed.buf.length > MAX_FILE) return res.status(400).json({ error: 'Ukuran file maksimal 15 MB' });
    const list = (await get(KEY)) || [];
    const old = b.id ? list.find(x => x.id === String(b.id)) : null;
    const totalBytes = list.reduce((n, x) => n + (Number(x.size) || 0), 0) - (old ? Number(old.size) || 0 : 0);
    if (totalBytes + parsed.buf.length > MAX_TOTAL) return res.status(400).json({ error: 'Penyimpanan script penuh. Hapus script lama dulu.' });
    const now = Date.now();
    const id = old ? old.id : crypto.randomBytes(6).toString('hex');
    if (old) await dropChunks(id, old.chunks);
    const chunks = Math.ceil(parsed.buf.length / CHUNK_SIZE);
    for (let i = 0; i < chunks; i++) {
      await rawSet('sb:d:' + id + ':' + i, parsed.buf.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE).toString('base64'));
    }
    const item = {
      id, name: m.name, desc: m.desc, cat: m.cat, filename: m.filename, mime: parsed.mime,
      size: parsed.buf.length, chunks, author: OWNER, ts: old ? old.ts : now, updated: now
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
    const victim = list.find(x => x.id === id);
    const next = list.filter(x => x.id !== id);
    if (next.length === list.length) return res.status(404).json({ error: 'Script tidak ditemukan' });
    await set(KEY, next);
    if (victim) await dropChunks(id, victim.chunks);
    return res.status(200).json({ ok: true });
  }
  return res.status(400).json({ error: 'Aksi tidak dikenal' });
}
