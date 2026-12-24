import { OPS } from './run.js';

const BASE = 'https://whor-rives.vercel.app';

export const ENDPOINTS = [
  { method: 'GET', path: '/api/health', desc: 'Status server, runtime, region, memori, versi, jumlah tool.', auth: false, example: '/api/health' },
  { method: 'GET', path: '/api/tools', desc: 'Katalog 174 tool. Filter dengan cat, q, limit, offset.', auth: false, params: ['cat', 'q', 'limit', 'offset'], example: '/api/tools?cat=teks&limit=5' },
  { method: 'GET', path: '/api/docs', desc: 'Dokumentasi API ini (JSON).', auth: false, example: '/api/docs' },
  { method: 'GET', path: '/api/run', desc: 'Jalankan operasi teks/data. Query: op, input, options.', auth: false, params: ['op', 'input', 'length', 'count'], example: '/api/run?op=base64&input=halo' },
  { method: 'POST', path: '/api/run', desc: 'Sama seperti GET, body JSON { op, input, options }.', auth: false, body: { op: 'sha256', input: 'halo' }, example: '/api/run' },
  { method: 'POST', path: '/api/auth?action=register', desc: 'Daftar akun (username 3–20, password ≥ 6), set cookie sesi.', auth: false, body: { username: 'nama_kamu', password: 'rahasia123' } },
  { method: 'POST', path: '/api/auth?action=login', desc: 'Masuk akun.', auth: false, body: { username: 'nama_kamu', password: 'rahasia123' } },
  { method: 'POST', path: '/api/auth?action=logout', desc: 'Keluar, hapus sesi.', auth: 'cookie' },
  { method: 'GET', path: '/api/auth?action=me', desc: 'Profil user dari cookie sesi.', auth: 'cookie' },
  { method: 'GET', path: '/api/profile', desc: 'Profil lokal/akun (username via query).', auth: false },
  { method: 'POST', path: '/api/profile', desc: 'Simpan progres profil (xp, streak, favs, dll).', auth: 'cookie opsional' },
  { method: 'POST', path: '/api/feedback', desc: 'Kirim feedback { type, msg, page }. Rate limit 6/menit.', auth: false },
  { method: 'GET', path: '/api/feedback?key=…', desc: 'Daftar feedback masuk.', auth: 'x-admin-key atau ?key=' },
  { method: 'POST', path: '/api/tts', desc: 'Proxy teks ke suara (MP3). Body { text, lang }.', auth: false },
  { method: 'GET', path: '/api/admin', desc: 'Status admin: configured, source, kv.', auth: false },
  { method: 'POST', path: '/api/admin', desc: 'Admin: { action: setup | login | verify | rotate, key }', auth: 'key admin' }
];

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('access-control-allow-origin', '*');
  res.setHeader('access-control-allow-headers', 'content-type');
  res.setHeader('access-control-allow-methods', 'GET,OPTIONS');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'GET') return res.status(405).json({ error: 'Pakai GET' });

  if (req.query && req.query.format === 'openapi') {
    const paths = {};
    for (const e of ENDPOINTS) {
      const p = e.path.split('?')[0];
      paths[p] = paths[p] || {};
      paths[p][e.method.toLowerCase()] = { summary: e.desc, responses: { 200: { description: 'OK' } } };
    }
    return res.status(200).json({
      openapi: '3.0.3',
      info: { title: 'Whor-Rives API', version: '1.3.0', description: 'REST API publik Whor-Rives.' },
      servers: [{ url: BASE }],
      paths
    });
  }

  return res.status(200).json({
    name: 'Whor-Rives API',
    version: '1.3.0',
    description: 'REST API publik untuk tool, utilitas teks, akun, feedback, dan info runtime.',
    baseUrl: BASE,
    docs: BASE + '/api-docs.html',
    formats: { json: '/api/docs', openapi: '/api/docs?format=openapi' },
    cors: '*',
    rateLimit: { feedback: '6/menit per IP', admin: '12/menit per IP' },
    auth: {
      user: 'Cookie wr_session (HttpOnly) dari /api/auth',
      admin: 'Header x-admin-key: <ADMIN_KEY> atau ?key=<ADMIN_KEY>'
    },
    constraints: { runInputMax: 60000 },
    endpoints: ENDPOINTS,
    ops: OPS
  });
}
