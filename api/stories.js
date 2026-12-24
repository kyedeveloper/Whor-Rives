import { get, set, kvConfigured } from '../lib/kv.js';
import { clientIp, rateLimiter, sessionUser, rid } from '../lib/social.js';

const KEY = 'sry:list';
const TTL = 24 * 60 * 60 * 1000;
const _rl = rateLimiter();

function alive(list) {
  const now = Date.now();
  return (Array.isArray(list) ? list : []).filter(s => s && s.ts && now - s.ts < TTL).slice(-80);
}
function pub(s, viewer) {
  const views = Array.isArray(s.views) ? s.views : [];
  return {
    id: s.id, user: s.user, name: s.name, text: s.text, ts: s.ts, bg: s.bg,
    views: views.length, seen: viewer ? views.includes(viewer) : false
  };
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  if (!kvConfigured()) return res.status(503).json({ error: 'KV belum terpasang' });
  const me = await sessionUser(req);

  if (req.method === 'GET') {
    const list = alive(await get(KEY));
    return res.status(200).json({ stories: list.map(s => pub(s, me && me.key)), now: Date.now(), me: me ? me.key : null });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method tidak dikenal' });
  const b = req.body || {};
  const action = String(b.action || 'add');
  const ip = clientIp(req);

  if (action === 'add') {
    if (!me) return res.status(401).json({ error: 'Masuk dulu buat bikin cerita' });
    if (_rl(ip, 8, 10 * 60 * 1000)) return res.status(429).json({ error: 'Kebanyakan cerita. Coba lagi nanti.' });
    const text = String(b.text || '').replace(/\s+/g, ' ').trim().slice(0, 280);
    if (!text) return res.status(400).json({ error: 'Tulis sesuatu buat ceritanya' });
    const bg = Math.max(0, Math.min(5, parseInt(b.bg, 10) || 0));
    const list = alive(await get(KEY));
    const item = { id: rid(6), user: me.key, name: me.user.username, text, bg, ts: Date.now(), views: [] };
    list.push(item);
    await set(KEY, list.slice(-80));
    return res.status(200).json({ story: pub(item, me.key) });
  }
  if (action === 'view') {
    if (!me) return res.status(200).json({ ok: true });
    const list = alive(await get(KEY));
    const s = list.find(x => x.id === String(b.id || ''));
    if (!s) return res.status(404).json({ error: 'Cerita sudah hilang' });
    s.views = Array.isArray(s.views) ? s.views : [];
    if (!s.views.includes(me.key)) {
      s.views.push(me.key);
      if (s.views.length > 2000) s.views = s.views.slice(-2000);
      await set(KEY, list);
    }
    return res.status(200).json({ views: s.views.length, ok: true });
  }
  if (action === 'delete') {
    if (!me) return res.status(401).json({ error: 'Belum login' });
    const list = alive(await get(KEY));
    const next = list.filter(x => !(x.id === String(b.id || '') && x.user === me.key));
    await set(KEY, next);
    return res.status(200).json({ ok: true });
  }
  return res.status(400).json({ error: 'Aksi tidak dikenal' });
}
