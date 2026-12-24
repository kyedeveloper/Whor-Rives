import fs from 'node:fs';
import { clientIp, rateLimiter } from '../lib/social.js';

export const config = { maxDuration: 30 };
const _rl = rateLimiter();
function loadTools() {
  try { return JSON.parse(fs.readFileSync(new URL('../tools.json', import.meta.url), 'utf8')); }
  catch (e) { return { tools: [], cats: [] }; }
}

function localAnswer(q, db) {
  const s = q.toLowerCase();
  const tools = db.tools || [];
  if (/script\s*bot|scriptbot|script telegram|script wa|script discord/.test(s)) {
    return 'Tab Script Bot ada di menu samping (dan navigasi bawah di HP). Isinya kumpulan script bot Telegram, WhatsApp, dan Discord yang bisa diunduh gratis. Pengelolaannya cuma bisa lewat akun khusus zunscript yang login lewat tombol di halaman Script Bot.';
  }
  if (/\bdm\b|pesan langsung|chat sama orang|kirim pesan/.test(s)) {
    return 'DM ada di ikon surat pojok kanan atas. Masuk dulu ke akun Whor\'Rives, klik ikon surat, cari username tujuan, lalu mulai chat. Semua pesan tersimpan di akun lu.';
  }
  if (/story|cerita/.test(s)) {
    return 'Story ada di bagian atas halaman Jelajah. Semua pengunjung bisa lihat story selama 24 jam. Kalau mau posting story, masuk dulu ke akun, lalu tekan tombol Bikin cerita di barisan story.';
  }
  if (/akun|daftar|login|masuk|profil/.test(s)) {
    return 'Buat akun atau masuk lewat halaman Profil. Di situ juga bisa ganti bio, foto profil, cover, dan lihat postingan. Kalau lupa password, belum ada fitur reset otomatis, jadi simpan baik-baik ya.';
  }
  if (/tools|alat|download|unduh/.test(s)) {
    const m = tools.slice(0, 3).map(t => t.name).join(', ');
    return 'Whor\'Rives punya ' + tools.length + ' tool online gratis, mulai dari downloader, AI, gambar, dokumen, sampai DEVELOPER tools. Coba ketik nama tool atau platformnya, misalnya ' + (m || 'YouTube MP4') + '.';
  }
  return 'Aku asisten Whor\'Rives. Aku bisa bantu jelasin cara pakai tool, downloader, Script Bot, DM, Story, dan akun. Coba tanya lebih spesifik, misalnya "cara download video YouTube" atau "di mana Script Bot?".';
}

export default async function handler(req, res) {
  res.setHeader('content-type', 'application/json; charset=utf-8');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Pakai POST' });
  const ip = clientIp(req);
  if (_rl(ip, 10, 60 * 1000)) return res.status(429).json({ error: 'Pelan-pelan ya, asistennya istirahat sebentar.' });

  const db = loadTools();
  const b = req.body || {};
  const raw = Array.isArray(b.messages) ? b.messages : [];
  const msgs = raw.filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-8).map(m => ({ role: m.role, content: m.content.slice(0, 1200).trim() })).filter(m => m.content);
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return res.status(400).json({ error: 'Pesan kosong' });
  const last = msgs[msgs.length - 1].content;

  const cats = (db.cats || []).map(c => (c.name || c.id)).filter(Boolean).join(', ');
  const sys = {
    role: 'system',
    content: 'Kamu adalah Whor CS, asisten customer service resmi website Whor\'Rives (whor-rives.vercel.app), kumpulan ' + (db.tools || []).length + ' tool online gratis berbahasa Indonesia. ' +
      'Kategori tool: ' + (cats || 'banyak') + '. Fitur situs: jelajah tool + pencarian, favorit, riwayat, tema terang/gelap, akun pengguna dengan profil & postingan, Story 24 jam yang dilihat semua orang, DM antar pengguna (ikon surat di kanan atas), tab Script Bot berisi script bot Telegram/WhatsApp/Discord yang bisa diunduh publik dan dikelola akun khusus zunscript, panel admin di /admin, serta REST API di /api-docs. ' +
      'Jawab dengan bahasa Indonesia santai, ramah, jelas, dan singkat (maksimal 4 kalimat atau 3 poin). Langsung ke inti. Jangan mengarang fitur yang tidak ada. Jangan pernah meminta password, API key, atau token. Kalau tidak tahu, arahkan ke menu yang relevan atau sarankan pengguna menghubungi admin lewat panel feedback.'
  };
  const ask = async (url, payload, headers) => {
    const r = await fetch(url, {
      method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': 'WhorRives-CS/1.0', ...headers },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(12000)
    });
    if (!r.ok) return '';
    const d = await r.json().catch(() => null);
    const t = d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
    return (t && typeof t === 'string') ? t.trim().slice(0, 1600) : '';
  };
  const brief = sys.content + '\n\n' + msgs.map(m => (m.role === 'user' ? 'Pengguna: ' : 'CS: ') + m.content).join('\n') + '\nCS:';
  const nget = async (url, ms = 12000) => {
    const r = await fetch(url, { headers: { 'user-agent': 'WhorRives-CS/1.0' }, signal: AbortSignal.timeout(ms) });
    if (!r.ok) return '';
    const d = await r.json().catch(() => null);
    if (!d || d.status === false) return '';
    const t = (d.data && (d.data.message || d.data.result)) || d.result || d.message || (typeof d.data === 'string' ? d.data : '');
    return (t && typeof t === 'string') ? t.trim().slice(0, 1600) : '';
  };
  let reply = '', source = 'lokal';
  const NXA = 'https://api.nexadev.my.id';
  const PROV = [
    () => nget(NXA + '/ai/gpt4?q=' + encodeURIComponent(brief)),
    () => ask('https://text.pollinations.ai/openai', { model: 'openai', messages: [sys, ...msgs], max_tokens: 320, temperature: 0.45 }, {}),
    () => ask('https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions', { model: 'Meta-Llama-3_3-70B-Instruct', messages: [sys, ...msgs], max_tokens: 320, temperature: 0.45 }, {}),
    () => nget(NXA + '/ai/chatgptpro?q=' + encodeURIComponent(brief)),
    () => ask('https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions', { model: 'Mistral-Small-3.2-24B-Instruct-2506', messages: [sys, ...msgs], max_tokens: 320, temperature: 0.45 }, {})
  ];
  for (const p of PROV) {
    try { const t = await p(); if (t) { reply = t; source = 'ai'; break; } } catch (e) {}
  }
  if (!reply) reply = localAnswer(last, db);
  return res.status(200).json({ reply, source });
}
