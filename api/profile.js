import { get, set } from '../lib/kv.js';
import { publicUser } from '../lib/auth.js';
import { kvConfigured } from '../lib/kv.js';

const COOKIE = 'wr_session';

function readCookie(req) {
  const raw = req.headers.cookie || '';
  const part = raw.split(';').map(s => s.trim()).find(v => v.startsWith(COOKIE + '='));
  return part ? decodeURIComponent(part.slice(COOKIE.length + 1)) : null;
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  if (!kvConfigured()) return res.status(503).json({ error: 'KV belum terpasang' });
  if (req.method !== 'GET' && req.method !== 'PATCH') return res.status(405).json({ error: 'Method tidak dikenal' });

  const t = readCookie(req);
  if (!t) return res.status(401).json({ error: 'Belum login' });
  const k = await get('s:' + t);
  const user = k ? await get('u:' + k) : null;
  if (!user) return res.status(401).json({ error: 'Akun tidak ditemukan' });

  if (req.method === 'GET') return res.status(200).json({ user: publicUser(user) });

  const b = req.body || {};
  const out = { ...user };
  if (typeof b.bio === 'string') out.bio = b.bio.slice(0, 240);
  if (typeof b.pp === 'string') out.pp = b.pp.slice(0, 400000);
  if (Array.isArray(b.friends)) {
    const friends = [...new Set(b.friends.filter(u => typeof u === 'string' && u.length <= 20))].slice(0, 50);
    for (const f of friends) {
      if (f === k) return res.status(400).json({ error: 'Teman self tidak valid' });
      if (!(await get('u:' + f))) return res.status(400).json({ error: 'Teman tidak ditemukan: ' + f });
    }
    out.friends = friends;
  }
  if (Array.isArray(b.posts)) {
    out.posts = b.posts.filter(p => p && typeof p.text === 'string').slice(0, 20).map(p => ({
      id: String(p.id || Date.now()),
      text: p.text.slice(0, 500),
      likes: Math.max(0, Math.floor(Number(p.likes) || 0)),
      liked: !!p.liked,
      ts: Number(p.ts) || Date.now()
    }));
  }
  if (typeof b.likes === 'number') out.likes = Math.max(0, Math.floor(b.likes));
  if (typeof b.xp === 'number') out.xp = Math.max(0, Math.floor(b.xp));
  if (typeof b.streak === 'number') out.streak = Math.max(0, Math.floor(b.streak));
  if (typeof b.runs === 'number') out.runs = Math.max(0, Math.floor(b.runs));
  if (Array.isArray(b.favs)) out.favs = b.favs.slice(0, 60);

  await set('u:' + k, out);
  return res.status(200).json({ user: publicUser(out) });
}
