import { get, set, kvConfigured } from '../lib/kv.js';
import { clientIp, rateLimiter, sessionUser, rid } from '../lib/social.js';

const _rl = rateLimiter();
const pairKey = (a, b) => 'dm:p:' + [a, b].sort().join('|');
const thKey = u => 'dm:u:' + u;
const okName = s => /^[a-z0-9_]{3,20}$/.test(String(s || ''));
function pubPeer(u) { return { username: u.username, pp: u.pp || '', bio: u.bio || '' }; }
function sortThreads(list) {
  return (Array.isArray(list) ? list : []).filter(t => t && t.u).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 60);
}
function touch(list, other, msg, inc) {
  const l = sortThreads(list);
  let t = l.find(x => x.u === other);
  if (!t) { t = { u: other, last: '', ts: 0, unread: 0 }; l.push(t); }
  t.last = String(msg.text || '').slice(0, 90);
  t.ts = msg.ts || Date.now();
  if (inc) t.unread = Math.min(999, (Number(t.unread) || 0) + inc);
  return sortThreads(l);
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  if (!kvConfigured()) return res.status(503).json({ error: 'KV belum terpasang' });
  const me = await sessionUser(req);
  if (!me) return res.status(401).json({ error: 'Masuk dulu buat pakai DM' });
  const meK = me.key;
  const ip = clientIp(req);

  if (req.method === 'GET') {
    const withRaw = String(req.query.with || '').trim().toLowerCase();
    if (withRaw) {
      if (!okName(withRaw)) return res.status(400).json({ error: 'Username tidak valid' });
      if (withRaw === meK) return res.status(400).json({ error: 'Nggak bisa DM diri sendiri' });
      const other = await get('u:' + withRaw);
      if (!other) return res.status(404).json({ error: 'Akun @' + withRaw + ' nggak ketemu' });
      const k = pairKey(meK, withRaw);
      let msgs = (await get(k)) || [];
      if (!Array.isArray(msgs)) msgs = [];
      let changed = false;
      msgs.forEach(m => { if (m && m.to === meK && m.from === withRaw && !m.read) { m.read = true; changed = true; } });
      if (changed) await set(k, msgs);
      const myList = sortThreads(await get(thKey(meK)));
      const t = myList.find(x => x.u === withRaw);
      if (t && t.unread) { t.unread = 0; await set(thKey(meK), myList); }
      return res.status(200).json({ messages: msgs.slice(-200), peer: pubPeer(other), me: meK });
    }
    const findRaw = String(req.query.find || '').trim().toLowerCase();
    if (findRaw) {
      if (!okName(findRaw)) return res.status(400).json({ error: 'Username 3-20 karakter: huruf, angka, underscore' });
      if (findRaw === meK) return res.status(400).json({ error: 'Itu username lu sendiri' });
      const u = await get('u:' + findRaw);
      if (!u) return res.status(404).json({ error: 'Akun @' + findRaw + ' nggak ketemu' });
      return res.status(200).json({ user: pubPeer(u) });
    }
    const list = sortThreads(await get(thKey(meK)));
    const threads = await Promise.all(list.map(async t => {
      let peer = null;
      try { peer = await get('u:' + t.u); } catch (e) {}
      return {
        u: t.u, last: t.last || '', ts: t.ts || 0, unread: Number(t.unread) || 0,
        name: peer ? peer.username : t.u, pp: peer ? (peer.pp || '') : '', bio: peer ? (peer.bio || '') : ''
      };
    }));
    return res.status(200).json({ threads, me: meK });
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method tidak dikenal' });
  if (_rl(ip, 25, 60 * 1000)) return res.status(429).json({ error: 'Pelan-pelan, kebanyakan pesan' });
  const b = req.body || {};
  const to = String(b.to || '').trim().toLowerCase();
  const text = String(b.text || '').replace(/\r/g, '').trim().slice(0, 1000);
  if (!okName(to)) return res.status(400).json({ error: 'Username tujuan tidak valid' });
  if (to === meK) return res.status(400).json({ error: 'Nggak bisa DM diri sendiri' });
  if (!text) return res.status(400).json({ error: 'Pesan kosong' });
  const target = await get('u:' + to);
  if (!target) return res.status(404).json({ error: 'Akun @' + to + ' nggak ketemu' });
  const msg = { id: rid(7), from: meK, to, text, ts: Date.now(), read: false };
  const k = pairKey(meK, to);
  let msgs = (await get(k)) || [];
  if (!Array.isArray(msgs)) msgs = [];
  msgs.push(msg);
  if (msgs.length > 300) msgs = msgs.slice(-300);
  await set(k, msgs);
  const mine = touch(await get(thKey(meK)), to, msg, 0);
  const theirs = touch(await get(thKey(to)), meK, msg, 1);
  await set(thKey(meK), mine);
  await set(thKey(to), theirs);
  return res.status(200).json({ message: msg });
}
