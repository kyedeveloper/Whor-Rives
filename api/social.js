import stories from '../lib/h-stories.js';
import dm from '../lib/h-dm.js';
import scripts from '../lib/h-scripts.js';

const MAP = { stories, dm, scripts };

export const config = { maxDuration: 30 };

export default async function handler(req, res) {
  const k = String((req.query && req.query.k) || '').toLowerCase();
  const fn = MAP[k];
  if (!fn) return res.status(404).json({ error: 'Endpoint tidak dikenal', pilihan: Object.keys(MAP) });
  return fn(req, res);
}
