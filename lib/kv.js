const URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env.REST_API_URL || '';
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.REST_API_TOKEN || '';

export async function cmd(args) {
  if (!URL || !TOKEN) throw new Error('KV not configured');
  const r = await fetch(URL, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(args)
  });
  const d = await r.json().catch(() => ({}));
  if (d.error) throw new Error(d.error);
  return d.result;
}

export async function get(key) {
  const v = await cmd(['GET', key]);
  if (v == null) return null;
  try { return JSON.parse(v); } catch { return v; }
}

export async function set(key, value) {
  return cmd(['SET', key, JSON.stringify(value)]);
}

export async function del(key) {
  return cmd(['DEL', key]);
}

export const kvConfigured = () => !!(URL && TOKEN);

export async function lpush(key, value, cap = 500) {
  await cmd(['LPUSH', key, JSON.stringify(value)]);
  try { await cmd(['LTRIM', key, 0, cap - 1]); } catch (e) {}
}
export async function lrange(key, start = 0, stop = 99) {
  const arr = await cmd(['LRANGE', key, start, stop]);
  if (!Array.isArray(arr)) return [];
  return arr.map(v => { try { return JSON.parse(v); } catch { return v; } });
}
