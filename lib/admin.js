import crypto from 'node:crypto';
import { get, set, kvConfigured } from './kv.js';

const KEY_NAME = 'admin:key';
const hash = k => crypto.createHash('sha256').update('wr-admin:' + String(k)).digest();

export const envKey = () => (process.env.ADMIN_KEY || '').trim();

export function adminSource() {
  if (envKey()) return 'env';
  return null;
}

/** Admin considered configured if ADMIN_KEY env exists OR a key was claimed in KV. */
export async function adminConfigured() {
  if (envKey()) return true;
  if (!kvConfigured()) return false;
  try {
    const doc = await get(KEY_NAME);
    return !!(doc && doc.h);
  } catch (e) {
    return false;
  }
}

export async function adminSourceInfo() {
  if (envKey()) return 'env';
  if (!kvConfigured()) return null;
  try {
    const doc = await get(KEY_NAME);
    return doc && doc.h ? 'panel' : null;
  } catch (e) {
    return null;
  }
}

function same(a, b) {
  const A = Buffer.from(a), B = Buffer.from(b);
  if (A.length !== B.length) return false;
  return crypto.timingSafeEqual(A, B);
}

export async function adminCheck(key) {
  const k = String(key || '');
  if (!k) return false;
  const e = envKey();
  if (e) return same(hash(k).toString('hex'), hash(e).toString('hex'));
  if (!kvConfigured()) return false;
  try {
    const doc = await get(KEY_NAME);
    if (!doc || !doc.h) return false;
    return same(hash(k).toString('hex'), String(doc.h));
  } catch (err) {
    return false;
  }
}

/** First-run setup: only allowed while no key is configured anywhere. */
export async function adminSetup(key) {
  const k = String(key || '');
  if (await adminConfigured()) return { ok: false, code: 409, error: 'Admin sudah punya key. Masuk pakai key itu.' };
  if (k.length < 8) return { ok: false, code: 400, error: 'Key minimal 8 karakter.' };
  if (k.length > 128) return { ok: false, code: 400, error: 'Key terlalu panjang.' };
  if (!kvConfigured()) return { ok: false, code: 503, error: 'KV belum tersambung, key tidak bisa disimpan.' };
  await set(KEY_NAME, { h: hash(k).toString('hex'), ts: Date.now() });
  return { ok: true };
}

/** Admin can rotate the panel-stored key (not env-based). */
export async function adminRotate(oldKey, newKey) {
  const k = String(newKey || '');
  if (envKey()) return { ok: false, code: 409, error: 'Key diatur lewat env ADMIN_KEY di Vercel, bukan dari panel.' };
  const doc = kvConfigured() ? await get(KEY_NAME).catch(() => null) : null;
  if (!doc || !doc.h) return { ok: false, code: 409, error: 'Belum ada key admin.' };
  if (!same(hash(String(oldKey || '')).toString('hex'), String(doc.h))) return { ok: false, code: 401, error: 'Key lama salah.' };
  if (k.length < 8) return { ok: false, code: 400, error: 'Key baru minimal 8 karakter.' };
  await set(KEY_NAME, { h: hash(k).toString('hex'), ts: Date.now() });
  return { ok: true };
}
