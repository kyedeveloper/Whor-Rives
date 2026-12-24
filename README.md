# 🛒 Whor'Rives

> **Warung tool online.** Buka lapak, pesan tool apa aja, bayar pakai niat. Gak perlu install, gak perlu daftar, gak perlu API key.

```
   ╔══════════════════════════════════════════╗
   ║               WHOR'RIVES                 ║
   ║          "Serba bisa, gak ribet"         ║
   ╠══════════════════════════════════════════╣
   ║  No. 001                       MEJA 01   ║
   ║  --------------------------------------  ║
   ║  1x  Konversi & Hitung        GRATIS     ║
   ║  1x  Gambar & QR              GRATIS     ║
   ║  1x  Teks & Dokumen           GRATIS     ║
   ║  1x  Downloader               GRATIS     ║
   ║  1x  Iseng-iseng              GRATIS     ║
   ║  --------------------------------------  ║
   ║  TOTAL                         Rp 0       ║
   ║  BAYAR                         NKHLAS     ║
   ╚══════════════════════════════════════════╝
```

Bukan startup. Bukan SaaS. Ini **warung**: satu halaman, **174 tool**, 12 kategori, 104 di antaranya jalan **100% di browser** — offline pun bisa. Sisanya cuma butuh internet buat ngambil data (kurs, cuaca, Wikipedia, dll).

Live: **https://whor-rives.vercel.app**

---

## 🍜 Menu hari ini

| Kategori | Jumlah | Contoh isi |
|---|---:|---|
| 📝 Teks | 26 | Markdown → HTML, TTS, TTS→MP3, hitung kata, sandi, morse |
| 🖼️ Gambar | 26 | Kompres, resize, QR, avatar, OCR, konversi format |
| 🌐 Web | 15 | Kurs, cuaca, Wikipedia, cek IP, quote, kripto |
| 📊 Data | 26 | CSV → Excel, JSON rapi, gzip+base64, tabel |
| 🎲 Seru | 23 | Dadu, coin flip, pilih random, zodiak, tebak-tebakan |
| 🤖 AI | 5 | Prompt library, ringkas, dsb. |
| 📥 Download | 16 | TikTok, YouTube MP3, IG, X, dll. |
| 🛠️ Dev | 18 | Base64, hash, UUID, regex, JSON, diff, timestamp |
| 💼 Produktif | 12 | Tilang, pajak, waris, libur nasional, zakat |
| 🎪 Hibur | 7 | Truth or dare, random ngobrol, dll. |
| 🆕 Baru | 12 | 12 tool hasil update v5 (promptlib, qroff, bundel, …) |

Daftar lengkap ada di dalam app — tekan **Ctrl+K**, ketik namanya, Enter. Atau buka `#t=<id-tool>` langsung dari URL.

---

## 🧾 Resep rahasia (cara pakai)

1. Buka situsnya.
2. Mau tool apa? **Klik** dari grid, atau **Ctrl+K** buat cari cepat (angka **1–9** buat lompat ke hasil teratas).
3. Isi form di drawer bawah, tekan **Jalankan** (atau **Ctrl+Enter**).
4. Hasil muncul di situ juga: salin, unduh, **Bagikan** (share sheet / WA / TG), atau QR.
5. Mau lebih fokus? Tekan **f** (mode fokus), **/** buat cari, **Esc** buat tutup.

### Yang bikin warung ini rame
- **Feed ala sosmed** — kartu tool, statistik, level, streak, lencana, "tool paling rame".
- **Profil + XP** — makin sering pakai makin naik level, accent warna kebuka pelan-pelan.
- **Riwayat hasil** — hasil terakhir per tool nempel di drawer, gak perlu ngulang dari nol.
- **PWA** — bisa di-install jadi app. Tool lokal tetap jalan offline.
- **Drag & drop** — tarik file gambar ke halaman mana aja, langsung dibuka tool-nya.
- **Bundel WA + QR** — isi nama, nomor, pesan, harga → jadi link `wa.me` + QR siap scan.
- **Prompt Library** — 10 prompt siap pakai buat AI, tinggal salin.
- **TTS 2 rasa** — baca di speaker (pilih suara & kecepatan) atau jadikan MP3 yang bisa diunduh (`/api/tts`).
- **Sync profil** — login sekali, XP & profil ikut ke perangkat lain (via `/api/profile`).
- **Alias pintar** — salah ketik nama tool tetap ketemu; pencarian toleran typo.

---

## 🧱 Dapurnya (arsitektur singkat)

```
index.html  ── shell UI (drawer, palette, view, PWA)
styles.css  ── design system dark + accent lime
app.js      ── bundle hasil build dari src/  (JANGAN edit manual)
src/
  core.js         ── registry tool, render, routing, settings, profil
  extra-tools.js  ── 13 tool v5 (md2html, jsonfmt, csv2xls, ttsmp3, …)
  features_a.js   ── share, riwayat, ripple, palette angka, statistik
  features_b.js   ── focus mode, drag&drop, leaderboard lokal, sync profil
  features_c.js   ── gabung tool v5 + swatch berlevel
  features_d.js   ── init v5, service worker
  build.mjs       ── gabungin src/* → app.js
api/
  auth.js         ── register/login + rate limit IP
  profile.js      ── GET/PATCH profil (KV)
  feedback.js     ── kirim/baca feedback (KV list)
  tts.js          ── proxy teks → MP3 (tanpa API key)
  health.js       ── cek status
lib/
  kv.js           ── REST KV ala Upstash (get/set/lpush/lrange)
  auth.js         ── hash password, token
sw.js             ── service worker network-first (wr-v5-4)
vendor/qrcode.js  ── QR generator offline, gak perlu CDN
tests/
  smoke.mjs       ── Playwright: semua tool dibuka
  live.mjs        ── cek promptlib, bundel
  prod.mjs        ── smoke khusus production (174 tool, PWA, TTS, share)
```

Tanpa framework, tanpa bundler berat — cuma Node buat build:

```bash
node src/build.mjs      # gabung src/* → app.js
```

### Backend (opsional)
Warung tetap buka walau backend mati; tool lokal tetap jalan. Kalau mau profil, feedback, dan auth aktif:
- Butuh penyimpanan KV kompatibel REST (Upstash/Vercel KV): isi env `KV_REST_API_URL` + `KV_REST_API_TOKEN` (atau varian `UPSTASH_*`).
- `ADMIN_KEY` buat akses `admin.html` (lihat feedback).
- Tanpa env itu, endpoint jawab `503` dengan pesan jelas — bukan error misterius.

---

## 🧪 Papan skor

Hasil `tests/smoke.mjs` terakhir:

```
registry: 174 tool, 12 kategori, 24 kartu di grid
buka semua tool: 174/174 lolos
jalankan 12 tool sampling: 12 ngeluarin output
palette Ctrl+K: kebuka (40 item)
kategori Baru: 12 kartu
profil: 7 tombol aksi, avatar ada
tool lolos: 174/174 — gagal: 0
```

Cara jajan ulang:

```bash
npm i
npx playwright@1.49.1 install chromium
python3 -m http.server 8099 &      # atau: vercel dev
node tests/smoke.mjs
node tests/live.mjs
node tests/prod.mjs                    # opsional: cek yang live
```

---

## 🚀 Nyalain & nyebar

```bash
# lokal
python3 -m http.server 8099     # buka http://127.0.0.1:8099

# production (Vercel)
vercel --prod
```

---

## 🧠 Catatan orang warung

- **Offline dulu, online kalau perlu.** Tool lokal gak sentuh jaringan — aman buat data pribadi.
- **Gak ada yang dikirim diam-diam.** Feedback cuma terkirim kalau kamu tekan tombolnya.
- **Deep link aman dibagikan.** `#t=id` buat tool, `#c=kategori` buat kategori.
- **Warung buka 24 jam.** Kalau ada resep yang kurang, kirim lewat feedback — atau tambahin sendiri di `src/`, lalu `node src/build.mjs`.

---

<p align="center">
  <b>Whor'Rives</b> — dibikin pakai HTML, CSS, JS, dan keinginan biar gak buka 174 tab.<br>
  <sub>Bintang lima kalau warungnya rame. Kritik saran: kolom feedback.</sub>
</p>
