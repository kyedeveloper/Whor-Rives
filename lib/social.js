import crypto from 'crypto';
import { get } from './kv.js';

export function readCookie(req) {
  const raw = req.headers.cookie || '';
  const part = raw.split(';').map(s => s.trim()).find(v => v.startsWith('wr_session='));
  return part ? decodeURIComponent(part.slice('wr_session='.length)) : null;
}

export async function sessionUser(req) {
  const t = readCookie(req);
  if (!t) return null;
  const k = await get('s:' + t);
  if (!k) return null;
  const u = await get('u:' + k);
  return u ? { key: String(k).toLowerCase(), user: u } : null;
}

export function clientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || (req.socket && req.socket.remoteAddress) || 'unknown';
}

export function rateLimiter() {
  const map = new Map();
  return function limited(ip, max = 10, winMs = 60 * 1000) {
    const now = Date.now();
    const e = map.get(ip) || { n: 0, t: now };
    if (now - e.t > winMs) { e.n = 0; e.t = now; }
    e.n++;
    map.set(ip, e);
    if (map.size > 5000) { for (const [k, v] of map) if (now - v.t > winMs) map.delete(k); }
    return e.n > max;
  };
}

export const rid = (n = 10) => crypto.randomBytes(n).toString('hex');
