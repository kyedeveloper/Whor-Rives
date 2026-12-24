import { kvConfigured } from '../lib/kv.js';
import { adminConfigured, adminSourceInfo, adminCheck, adminSetup, adminRotate } from '../lib/admin.js';

const _rl = new Map();
function limited(ip, max = 12, win = 60 * 1000) {
  const now = Date.now();
  const e = _rl.get(ip) || { n: 0, t: now };
  if (now - e.t > win) { e.n = 0; e.t = now; }
  e.n++; _rl.set(ip, e);
  return e.n > max;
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
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
    if (limited(ip)) return res.status(429).json({ error: 'Kebanyakan percobaan. Coba lagi sebentar.' });
    let b = req.body;
    if (typeof b === 'string') { try { b = JSON.parse(b || '{}'); } catch (e) { b = {}; } }
    b = b || {};
    const action = String(b.action || '');
    const key = String(b.key || '');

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
    return res.status(400).json({ error: 'Action tidak dikenal. Pakai setup, login, atau rotate.' });
  }

  return res.status(405).json({ error: 'Method tidak dikenal' });
}
