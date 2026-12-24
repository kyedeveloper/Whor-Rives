// TTS proxy: teks -> MP3 (server-side biar bebas CORS, tanpa API key)
export default async function handler(req, res) {
  const q = String(req.query.q || '').trim();
  const tl = ['id', 'jv', 'su', 'en'].includes(String(req.query.tl)) ? String(req.query.tl) : 'id';
  if (!q) return res.status(400).json({ error: 'Teks kosong' });
  if (q.length > 200) return res.status(400).json({ error: 'Teks maksimal 200 karakter' });
  try {
    const r = await fetch('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=' + tl + '&q=' + encodeURIComponent(q), {
      headers: { 'User-Agent': 'Mozilla/5.0 (WhorRives TTS)' }
    });
    if (!r.ok) return res.status(502).json({ error: 'TTS gagal (' + r.status + ')' });
    const buf = Buffer.from(await r.arrayBuffer());
    if (!buf.length) return res.status(502).json({ error: 'TTS kosong' });
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Disposition', 'inline; filename="whor-rives-tts.mp3"');
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
    return res.status(200).send(buf);
  } catch (e) {
    return res.status(502).json({ error: 'TTS gagal: ' + e.message });
  }
}
