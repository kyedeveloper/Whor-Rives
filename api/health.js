import fs from 'node:fs';
import os from 'node:os';

function readJson(name, fallback) {
  try { return JSON.parse(fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8')); }
  catch (e) { return fallback; }
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.setHeader('access-control-allow-origin', '*');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'GET') return res.status(405).json({ error: 'Pakai GET' });
  const pkg = readJson('package.json', {});
  const db = readJson('tools.json', { tools: [], cats: [] });
  const mem = process.memoryUsage();
  const mb = n => Math.round((n / 1048576) * 10) / 10;
  return res.status(200).json({
    ok: true,
    service: 'whor-rives',
    version: pkg.version || '1.3.0',
    node: process.version,
    runtime: 'Node ' + process.version + ' · ' + process.platform + '/' + process.arch,
    serverless: !!process.env.VERCEL,
    env: process.env.VERCEL_ENV || 'local',
    region: process.env.VERCEL_REGION || 'local',
    commit: (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7) || null,
    branch: process.env.VERCEL_GIT_REF || null,
    uptimeSec: Math.round(process.uptime()),
    memory: { rssMb: mb(mem.rss), heapUsedMb: mb(mem.heapUsed), heapTotalMb: mb(mem.heapTotal), systemTotalMb: Math.round(os.totalmem() / 1048576) },
    kv: !!(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env.REST_API_URL),
    tools: { total: db.tools.length, local: db.tools.filter(t => t.local).length, categories: db.cats.filter(c => c.id !== 'baru' && c.id !== 'all').length },
    ts: Date.now()
  });
}
