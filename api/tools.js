import fs from 'node:fs';

function load() {
  try {
    return JSON.parse(fs.readFileSync(new URL('../tools.json', import.meta.url), 'utf8'));
  } catch (e) {
    return { tools: [], cats: [] };
  }
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('access-control-allow-origin', '*');
  res.setHeader('access-control-allow-methods', 'GET,OPTIONS');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'GET') return res.status(405).json({ error: 'Pakai GET' });

  const db = load();
  let items = db.tools;
  const cat = String(req.query.cat || '').trim();
  const q = String(req.query.q || '').trim().toLowerCase();
  if (cat && cat !== 'all') items = items.filter(t => t.cat === cat);
  if (q) items = items.filter(t => (t.id + ' ' + t.name + ' ' + t.desc).toLowerCase().includes(q));
  const total = items.length;
  const limit = Math.min(200, Math.max(1, Number(req.query.limit) || 100));
  const offset = Math.max(0, Number(req.query.offset) || 0);
  const page = items.slice(offset, offset + limit);

  return res.status(200).json({
    ok: true,
    total,
    count: page.length,
    offset,
    limit,
    categories: db.cats,
    localTotal: db.tools.filter(t => t.local).length,
    tools: page
  });
}
