import crypto from 'node:crypto';

export const OPS = [
  { op: 'base64', desc: 'Teks → Base64', group: 'encode' },
  { op: 'unbase64', desc: 'Base64 → teks', group: 'encode' },
  { op: 'base64url', desc: 'Teks → Base64 URL-safe', group: 'encode' },
  { op: 'unbase64url', desc: 'Base64 URL-safe → teks', group: 'encode' },
  { op: 'url', desc: 'Teks → URL encoded', group: 'encode' },
  { op: 'unurl', desc: 'URL encoded → teks', group: 'encode' },
  { op: 'hex', desc: 'Teks → hex', group: 'encode' },
  { op: 'unhex', desc: 'Hex → teks', group: 'encode' },
  { op: 'md5', desc: 'Hash MD5', group: 'hash' },
  { op: 'sha1', desc: 'Hash SHA-1', group: 'hash' },
  { op: 'sha256', desc: 'Hash SHA-256', group: 'hash' },
  { op: 'sha512', desc: 'Hash SHA-512', group: 'hash' },
  { op: 'uuid', desc: 'UUID v4 acak', group: 'generate' },
  { op: 'password', desc: 'Password acak (opsi length)', group: 'generate' },
  { op: 'lorem', desc: 'Teks lorem ipsum (opsi count)', group: 'generate' },
  { op: 'timestamp', desc: 'Waktu sekarang (ISO + unix)', group: 'generate' },
  { op: 'rot13', desc: 'ROT13', group: 'teks' },
  { op: 'upper', desc: 'KAPITAL', group: 'teks' },
  { op: 'lower', desc: 'huruf kecil', group: 'teks' },
  { op: 'title', desc: 'Title Case', group: 'teks' },
  { op: 'camel', desc: 'camelCase', group: 'teks' },
  { op: 'snake', desc: 'snake_case', group: 'teks' },
  { op: 'kebab', desc: 'kebab-case', group: 'teks' },
  { op: 'constant', desc: 'CONSTANT_CASE', group: 'teks' },
  { op: 'slug', desc: 'Slug URL', group: 'teks' },
  { op: 'reverse', desc: 'Balik teks', group: 'teks' },
  { op: 'trim', desc: 'Rapikan spasi', group: 'teks' },
  { op: 'wordcount', desc: 'Hitung kata/karakter/baris', group: 'teks' },
  { op: 'json-pretty', desc: 'Format JSON', group: 'data' },
  { op: 'json-minify', desc: 'Minify JSON', group: 'data' },
  { op: 'json-validate', desc: 'Cek JSON valid', group: 'data' },
  { op: 'jwt-decode', desc: 'Baca payload JWT (tanpa verifikasi)', group: 'data' }
];

const words = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur'.split(' ');
const titleCase = s => s.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
const toWords = s => String(s).replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_\-\s]+/g, ' ').trim().split(/\s+/).filter(Boolean);
const b64url = s => Buffer.from(s, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64url = s => Buffer.from(String(s).replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');

function runOp(op, input, opt) {
  const s = String(input ?? '');
  const o = opt && typeof opt === 'object' ? opt : {};
  switch (op) {
    case 'base64': return Buffer.from(s, 'utf8').toString('base64');
    case 'unbase64': return Buffer.from(s.replace(/\s+/g, ''), 'base64').toString('utf8');
    case 'base64url': return b64url(s);
    case 'unbase64url': return fromB64url(s);
    case 'url': return encodeURIComponent(s);
    case 'unurl': return decodeURIComponent(s);
    case 'hex': return Buffer.from(s, 'utf8').toString('hex');
    case 'unhex': return Buffer.from(s.replace(/\s+/g, ''), 'hex').toString('utf8');
    case 'md5': return crypto.createHash('md5').update(s).digest('hex');
    case 'sha1': return crypto.createHash('sha1').update(s).digest('hex');
    case 'sha256': return crypto.createHash('sha256').update(s).digest('hex');
    case 'sha512': return crypto.createHash('sha512').update(s).digest('hex');
    case 'uuid': return crypto.randomUUID();
    case 'password': {
      const len = Math.min(128, Math.max(6, Number(o.length) || 20));
      const chars = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*';
      return Array.from(crypto.randomBytes(len), b => chars[b % chars.length]).join('');
    }
    case 'lorem': {
      const count = Math.min(8, Math.max(1, Number(o.count) || 2));
      const out = [];
      for (let p = 0; p < count; p++) {
        const n = 18 + Math.floor(Math.random() * 16);
        const arr = Array.from({ length: n }, () => words[Math.floor(Math.random() * words.length)]);
        let t = arr.join(' ');
        t = t.charAt(0).toUpperCase() + t.slice(1) + '.';
        out.push(t);
      }
      return out.join('\n\n');
    }
    case 'timestamp': { const d = new Date(); return d.toISOString() + ' | unix ' + Math.floor(d.getTime() / 1000) + ' | lokal ' + d.toString(); }
    case 'rot13': return s.replace(/[a-z]/gi, c => String.fromCharCode((c <= 'Z' ? 90 : 122) >= c.charCodeAt(0) + 13 ? c.charCodeAt(0) + 13 : c.charCodeAt(0) - 13));
    case 'upper': return s.toUpperCase();
    case 'lower': return s.toLowerCase();
    case 'title': return titleCase(s);
    case 'camel': { const w = toWords(s); return w.map((x, i) => i ? titleCase(x) : x.toLowerCase()).join(''); }
    case 'snake': return toWords(s).map(x => x.toLowerCase()).join('_');
    case 'kebab': return toWords(s).map(x => x.toLowerCase()).join('-');
    case 'constant': return toWords(s).map(x => x.toUpperCase()).join('_');
    case 'slug': return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    case 'reverse': return Array.from(s).reverse().join('');
    case 'trim': return s.replace(/\s+/g, ' ').trim();
    case 'wordcount': {
      const w = s.trim() ? s.trim().split(/\s+/).length : 0;
      return { words: w, chars: [...s].length, charsNoSpace: s.replace(/\s/g, '').length, lines: s ? s.split(/\r?\n/).length : 0 };
    }
    case 'json-pretty': return JSON.stringify(JSON.parse(s), null, 2);
    case 'json-minify': return JSON.stringify(JSON.parse(s));
    case 'json-validate': return { valid: true, type: Array.isArray(JSON.parse(s)) ? 'array' : typeof JSON.parse(s) };
    case 'jwt-decode': {
      const parts = s.split('.');
      if (parts.length < 2) throw new Error('Format JWT harus header.payload.signature');
      const dec = p => JSON.parse(Buffer.from(p.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'));
      return { header: dec(parts[0]), payload: dec(parts[1]), note: 'Signature tidak diverifikasi' };
    }
    default: throw new Error('op tidak dikenal: ' + op);
  }
}

export function execute(op, input, opt) {
  return runOp(String(op || ''), input, opt);
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('access-control-allow-origin', '*');
  res.setHeader('access-control-allow-headers', 'content-type');
  res.setHeader('access-control-allow-methods', 'GET,POST,OPTIONS');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).json({ error: 'Method tidak dikenal' });

  let op, input, opt;
  if (req.method === 'GET') {
    op = req.query.op; input = req.query.input || req.query.q || ''; opt = {};
    if (req.query.length) opt.length = req.query.length;
    if (req.query.count) opt.count = req.query.count;
  } else {
    let b = req.body;
    if (typeof b === 'string') { try { b = JSON.parse(b || '{}'); } catch (e) { return res.status(400).json({ error: 'Body harus JSON valid' }); } }
    b = b || {};
    op = b.op; input = b.input ?? ''; opt = b.options || {};
  }
  if (!op) return res.status(400).json({ error: 'Parameter op wajib diisi', ops: OPS.map(x => x.op) });
  if (String(input).length > 60000) return res.status(413).json({ error: 'Input maksimal 60.000 karakter' });
  const t0 = Date.now();
  try {
    const result = runOp(String(op), input, opt);
    return res.status(200).json({ ok: true, op, result, meta: { ms: Date.now() - t0, chars: String(typeof result === 'string' ? result : JSON.stringify(result)).length } });
  } catch (e) {
    return res.status(400).json({ ok: false, op, error: e.message || 'Gagal memproses' });
  }
}
