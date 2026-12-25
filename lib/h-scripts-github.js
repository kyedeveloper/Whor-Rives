// Backup script bot ke GitHub.
// Repo public/read by website tanpa token; tulis butuh GITHUB_TOKEN (atau gh auth di lokal).
import { execFileSync } from 'node:child_process';

const API = process.env.GITHUB_API_URL || 'https://api.github.com';
const REPO = process.env.GITHUB_REPO || 'kyedeveloper/Whor-Rives';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
const DIR = process.env.GITHUB_SCRIPT_DIR || 'scripts-backup';
const MANIFEST = `${DIR}/index.json`;
const KEEP_VERSIONS = 3;

export function ghConfig() {
  return {
    repo: REPO,
    branch: BRANCH,
    dir: DIR,
    manifest: MANIFEST,
    token: process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '',
    source: process.env.GITHUB_TOKEN || process.env.GH_TOKEN ? 'env' : ''
  };
}

export function ghToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN;
  if (process.env.VERCEL) return '';
  try {
    const t = execFileSync('gh', ['auth', 'token'], {
      encoding: 'utf8',
      timeout: 2000,
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
    return t || '';
  } catch {
    return '';
  }
}

function headers(token, accept = 'application/vnd.github+json') {
  const h = {
    Accept: accept,
    'User-Agent': 'whor-rives-script-backup',
    'X-GitHub-Api-Version': '2022-11-28'
  };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

function contentsUrl(path) {
  const p = String(path).split('/').map(encodeURIComponent).join('/');
  return `${API}/repos/${REPO}/contents/${p}?ref=${encodeURIComponent(BRANCH)}`;
}

async function ghRequest(path, opts = {}, token = '') {
  const res = await fetch(contentsUrl(path), {
    ...opts,
    headers: { ...headers(token), ...(opts.headers || {}) }
  });
  if (res.status === 404) return null;
  const text = await res.text();
  if (!res.ok) throw new Error(`GitHub ${res.status}: ${text.slice(0, 240)}`);
  return text ? JSON.parse(text) : null;
}

async function getRaw(path, token = '') {
  const data = await ghRequest(path, {}, token);
  if (!data) return null;
  if (typeof data === 'string') return { buffer: Buffer.from(data, 'utf8'), sha: '', size: data.length };
  const buf = Buffer.from(data.content || '', 'base64');
  return { buffer: buf, sha: data.sha || '', size: data.size || buf.length };
}

async function putFile(path, buffer, message, token = '') {
  const existing = await ghRequest(path, {}, token);
  const body = {
    message,
    content: Buffer.from(buffer).toString('base64'),
    branch: BRANCH
  };
  if (existing && existing.sha) body.sha = existing.sha;
  const res = await fetch(`${API}/repos/${REPO}/contents/${String(path).split('/').map(encodeURIComponent).join('/')}`, {
    method: 'PUT',
    headers: headers(token, 'application/json'),
    body: JSON.stringify(body)
  });
  if (res.ok) return true;
  const text = await res.text();
  // Kalau file berubah di antara read & write, ambil sha baru sekali lagi.
  if (res.status === 422 && existing && existing.sha) {
    const again = await ghRequest(path, {}, token);
    if (again && again.sha) {
      body.sha = again.sha;
      const retry = await fetch(`${API}/repos/${REPO}/contents/${String(path).split('/').map(encodeURIComponent).join('/')}`, {
        method: 'PUT',
        headers: headers(token, 'application/json'),
        body: JSON.stringify(body)
      });
      if (retry.ok) return true;
      throw new Error(`GitHub upload ${retry.status}: ${(await retry.text()).slice(0, 200)}`);
    }
  }
  throw new Error(`GitHub upload ${res.status}: ${text.slice(0, 200)}`);
}

async function getManifest(token = '') {
  const raw = await getRaw(MANIFEST, token);
  if (!raw) return { updated: 0, scripts: [] };
  try {
    const m = JSON.parse(raw.buffer.toString('utf8'));
    if (!m || !Array.isArray(m.scripts)) return { updated: 0, scripts: [] };
    return m;
  } catch {
    return { updated: 0, scripts: [] };
  }
}

async function writeManifest(manifest, token = '') {
  manifest.updated = Date.now();
  manifest.scripts = Array.isArray(manifest.scripts) ? manifest.scripts : [];
  await putFile(MANIFEST, Buffer.from(JSON.stringify(manifest, null, 2) + '\n'), 'Update manifest backup script', token);
}

function normalizeVersions(entry) {
  if (!entry || typeof entry !== 'object') return [];
  if (Array.isArray(entry.versions) && entry.versions.length) return entry.versions;
  if (entry.file) {
    return [{
      ver: Number(entry.ver) || 0,
      file: entry.file,
      chunks: Number(entry.chunks) || 0,
      size: Number(entry.size) || 0,
      updated: entry.updated || 0
    }];
  }
  return [];
}

function chunkPath(entry, i) {
  const meta = String(entry.file || '');
  const dir = meta.replace(/\/meta\.json$/, '');
  return `${dir}/chunk-${String(i).padStart(4, '0')}.bin`;
}

export async function getScriptGitHub(id, token = '') {
  const manifest = await getManifest(token);
  const entry = manifest.scripts.find(x => x.id === String(id));
  if (!entry) return null;
  const versions = normalizeVersions(entry);
  const latest = versions[0] || entry;
  const meta = await getRaw(latest.file, token);
  if (!meta) {
    return {
      id: entry.id,
      name: entry.name,
      desc: entry.desc,
      cat: entry.cat,
      filename: entry.filename,
      mime: entry.mime,
      size: Number(entry.size) || 0,
      chunks: Number(entry.chunks) || 0,
      author: entry.author,
      ts: entry.ts,
      updated: entry.updated,
      ver: Number(entry.ver) || 0,
      file: latest.file,
      source: 'github'
    };
  }
  const m = JSON.parse(meta.buffer.toString('utf8'));
  return Object.assign({}, m, { file: latest.file, source: 'github', ver: Number(m.ver) || Number(latest.ver) || 0 });
}

export async function listScriptsGitHub(token = '') {
  const manifest = await getManifest(token);
  return manifest.scripts.map(s => Object.assign({}, s, { source: 'github' }));
}

export async function getScriptGitHubVersions(id, token = '') {
  const manifest = await getManifest(token);
  const entry = manifest.scripts.find(x => x.id === String(id));
  if (!entry) return [];
  return normalizeVersions(entry).slice().sort((a, b) => Number(b.ver || 0) - Number(a.ver || 0));
}

export async function getChunkGitHub(id, ver, i, token = '') {
  const versions = await getScriptGitHubVersions(id, token);
  const want = Number(ver);
  const idx = versions.findIndex(v => Number(v.ver) === want);
  // Coba versi yang diminta dulu, lalu versi lama. Jangan ambil versi baru
  // kalau metadata di KV sudah lebih baru: potongan bisa beda isi.
  const ordered = [];
  if (idx >= 0) ordered.push(versions[idx], ...versions.filter((_, j) => j !== idx));
  else ordered.push(...versions.filter(v => Number(v.ver) < want));
  if (!ordered.length) ordered.push(...versions);
  for (const v of ordered) {
    if (!v || !v.file) continue;
    try {
      const raw = await getRaw(chunkPath(v, Number(i)), token);
      if (raw) return { data: raw.buffer.toString('base64'), ver: Number(v.ver) || 0, file: v.file };
    } catch (e) {
      if (!/GitHub 404/.test(e.message)) throw e;
    }
  }
  return null;
}

export async function backupScript(s, readChunk, token = '') {
  const id = String(s.id || '');
  if (!id) return { ok: false, error: 'ID script kosong' };
  const ver = Number(s.ver) || 0;
  const chunks = Number(s.chunks) || 0;
  if (!chunks) return { ok: false, error: 'Script tidak punya potongan' };
  if (!Number.isFinite(ver)) return { ok: false, error: 'Versi script tidak valid' };

  const base = `${DIR}/${id}/${ver}`;
  const meta = {
    id,
    name: s.name,
    desc: s.desc,
    cat: s.cat,
    filename: s.filename,
    mime: s.mime,
    size: Number(s.size) || 0,
    chunks,
    ver,
    author: s.author,
    ts: s.ts,
    updated: Date.now(),
    file: `${base}/meta.json`
  };

  try {
    // 1) meta dulu, 2) chunks, 3) manifest. Kalau gagal sebelum manifest,
    // backup lama tetap jadi panduan; file baru tidak ikut diunduh otomatis.
    await putFile(`${base}/meta.json`, Buffer.from(JSON.stringify(meta, null, 2) + '\n'), `Backup script ${id} v${ver}`, token);
    for (let i = 0; i < chunks; i++) {
      const part = await readChunk(id, ver, i);
      if (part == null || part === '') throw new Error(`Potongan ${i + 1}/${chunks} hilang di KV`);
      await putFile(`${base}/chunk-${String(i).padStart(4, '0')}.bin`, Buffer.from(String(part), 'base64'), `Backup chunk ${i + 1}/${chunks} ${id} v${ver}`, token);
      if (i % 8 === 7) await new Promise(r => setTimeout(r, 40));
    }

    const manifest = await getManifest(token);
    const oldEntry = manifest.scripts.find(x => x.id === id);
    const oldVersions = normalizeVersions(oldEntry).filter(v => Number(v.ver) !== ver);
    const versions = [
      {
        ver,
        file: `${base}/meta.json`,
        chunks,
        size: Number(s.size) || 0,
        updated: Date.now(),
        name: s.name,
        filename: s.filename,
        mime: s.mime,
        desc: s.desc,
        cat: s.cat,
        author: s.author,
        ts: s.ts
      },
      ...oldVersions.sort((a, b) => Number(b.ver || 0) - Number(a.ver || 0)).slice(0, KEEP_VERSIONS - 1)
    ];
    const entry = {
      id,
      name: s.name,
      desc: s.desc,
      cat: s.cat,
      filename: s.filename,
      mime: s.mime,
      size: Number(s.size) || 0,
      chunks,
      ver,
      author: s.author,
      ts: s.ts,
      updated: Date.now(),
      file: `${base}/meta.json`,
      versions
    };
    manifest.scripts = manifest.scripts.filter(x => x.id !== id);
    manifest.scripts.push(entry);
    manifest.scripts.sort((a, b) => Number(b.updated || 0) - Number(a.updated || 0));
    await writeManifest(manifest, token);
    return { ok: true, file: `${base}/meta.json`, chunks };
  } catch (e) {
    return { ok: false, error: e.message || String(e) };
  }
}

export async function removeScriptGitHub(id, token = '') {
  try {
    const manifest = await getManifest(token);
    const next = manifest.scripts.filter(x => x.id !== String(id));
    if (next.length === manifest.scripts.length) return { ok: true, removed: false };
    manifest.scripts = next;
    await writeManifest(manifest, token);
    return { ok: true, removed: true };
  } catch (e) {
    return { ok: false, error: e.message || String(e) };
  }
}

export async function backupAllScripts(list, readChunk, token = '') {
  const results = [];
  for (const s of list || []) {
    const r = await backupScript(s, readChunk, token);
    results.push({ id: s.id, ok: r.ok, error: r.error || null });
  }
  return {
    ok: results.every(r => r.ok),
    total: results.length,
    succeeded: results.filter(r => r.ok).length,
    failed: results.filter(r => !r.ok).length,
    results
  };
}