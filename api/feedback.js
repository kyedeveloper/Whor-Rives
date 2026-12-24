import { lpush, lrange, kvConfigured } from '../lib/kv.js';
import { adminConfigured, adminCheck } from '../lib/admin.js';

const TYPES = new Set(['umum', 'bug', 'ide', 'pujian']);
const _rl = new Map();
function limited(ip, max = 6, win = 60 * 1000) {
  const now = Date.now();
  const e = _rl.get(ip) || { n: 0, t: now };
  if (now - e.t > win) { e.n = 0; e.t = now; }
  e.n++; _rl.set(ip, e);
  return e.n > max;
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  if (!kvConfigured()) return res.status(503).json({ error: 'Belum tersambung (KV belum diset)' });

  if (req.method === 'POST') {
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
    if (limited(ip)) return res.status(429).json({ error: 'Kebanyakan kirim feedback. Istirahat sebentar ya.' });
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const msg = String(b.msg || '').trim().slice(0, 1000);
    if (msg.length < 3) return res.status(400).json({ error: 'Pesan minimal 3 karakter' });
    const item = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      type: TYPES.has(b.type) ? b.type : 'umum',
      msg,
      page: String(b.page || '').slice(0, 80),
      ua: String(b.ua || '').slice(0, 140),
      ts: Date.now()
    };
    await lpush('feedback', item, 500);
    return res.status(200).json({ ok: true, id: item.id });
  }

  if (req.method === 'GET') {
    const key = (req.query && req.query.key) || req.headers['x-admin-key'] || '';
    if (!(await adminConfigured())) return res.status(503).json({ error: 'Admin belum diatur. Buka /admin.html untuk setup.' });
    if (!(await adminCheck(key))) return res.status(401).json({ error: 'Key admin salah' });
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 50));
    const items = await lrange('feedback', 0, limit - 1);
    return res.status(200).json({ count: items.length, items });
  }

  return res.status(405).json({ error: 'Method tidak dikenal' });
}
