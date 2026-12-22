import { kvConfigured } from '../lib/kv.js';

export default function handler(req, res) {
  res.setHeader('content-type', 'application/json');
  res.status(200).json({ kv: kvConfigured(), uptime: Math.round(process.uptime() * 100) / 100 });
}
