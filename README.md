# Whor'Rives

Toolbox + profil gamifikasi dalam satu halaman. **161 tool**, katalog anime/musik untuk fav, sistem akun/level/streak, dan tampilan gaya media. Semua berjalan di browser; tidak ada API key.

**Live:** https://whor-rives.vercel.app/

## Fitur

- **161 tool** di 10 kategori: teks, gambar, web, data, seru, AI, unduhan, dev, hiburan, produktif. Banyak yang jalan penuh di browser (kata, JSON, gambar, timer, dst.), sisanya memanggil API publik keyless.
- **Profil sosial-lite**: bio, profil picture (upload dari HP, dipotong 256×256), follower/teman/like, tambah teman lewat username, status + like/hapus — semuanya tersimpan di database server (Vercel KV), lintas device.
- **XP, level, dan tier**: tiap tool berhasil memberi XP (media/file 12, lain 6). Level naik otomatis, maksimal **9.999.999**, dengan tier dan border/nameplate bergerak. Streak harian memberi bonus di hari ke-3/7/30.
- **Fav anime & musik**: cari via AniList/anime dan iTunes/musik, simpan di profil, hapus kapan saja.
- **Downloader**: pratinjau besar (video bisa diputar, audio bisa diputar, gambar besar) sebelum menyimpan.
- **Tampilan**: splash screen, tema terang/gelap, aksen violet/cyan, animasi halaman/kartu, tab responsif (tidak menutupi tombol di HP).
- **Akun dev (lokal)**: `zundev` / `zunsensei23` → level maksimal 9.999.999, badge akun dev. Akun dev hanya di browser, bukan di DB server.
- **Backend**: Vercel Functions (`api/`) + Vercel KV/Upstash (`lib/kv.js`) untuk auth, profil, teman, status/like, XP, fav, dan streak. Sesi pakai cookie `HttpOnly`; password di-hash scrypt di server.

## Struktur repo

```
index.html      markup halaman (header, hero, tabs, view Tentang/Pengaturan/Profil)
styles.css      seluruh CSS (tema, komponen, animasi, responsif; gaya flat editorial)
app.js          logika frontend: 161 tool, render, akun (server + fallback lokal), XP/level/streak, fav, profil
api/auth.js     register/login/logout/me (Vercel Function)
api/profile.js  GET/PATCH profil (bio, PP, teman, posts/like, XP, fav)
api/health.js   cek KV terpasang
lib/kv.js       pembungkus Upstash REST/KV
lib/auth.js     scrypt + token + sanitasi user
package.json    type module + script dev
README.md
```

Tidak ada build step. Vercel menjadikan `index.html`, `styles.css`, dan `app.js` sebagai static.

## Jalankan lokal

```bash
cd whor-rives
python3 -m http.server 8099
# buka http://localhost:8099/
```

Butuh HTTP (bukan `file://`) karena sebagian tool memakai fetch/API dan module script.

## Deploy Vercel

1. Push ke GitHub (`kyedeveloper/Whor-Rives`, branch `main`).
2. Di Vercel, import repo; framework preset **Other**; output directory root.
3. Setiap push ke `main` otomatis deploy.

Akun/dev dan data tersimpan di `localStorage` browser; tidak ada server untuk menyimpan data.

## Akun dan batasan

- Saat KV terpasang, daftar/masuk memakai server: password di-hash scrypt di server, sesi cookie `HttpOnly` (SameSite=Lax), data profil/teman/status/like/XP/fav disimpan di KV. Jadi lintas device dan login tetap sama.
- Kalau KV belum terpasang/tidak terjangkau, app otomatis fallback ke akun lokal per browser (password di-hash SHA-256 di browser). Mode lokal tidak sinkron.
- Akun dev `zundev` sengaja hanya lokal (demo) dan tidak ada di DB server.
- Data akun lama yang dibuat di mode lokal belum otomatis migrasi ke DB. Buat akun baru (username unik) untuk pakai backend; bisa manual pindah fav/teman lewat UI.
- Endpoints: `POST /api/auth?action=register|login|logout`, `GET /api/auth?action=me`, `GET|PATCH /api/profile`, `GET /api/health`. `/api/health` mengembalikan `{"kv":true}` saat DB siap.

## API publik yang dipakai

AniList (`graphql.anilist.co`) untuk katalog anime, iTunes Search API untuk lagu, plus berbagai API publik lain untuk tool (QR, cuaca, kurs, wiki, dsb.). Semua keyless.

## Catatan konten

Proyek ini bukan layanan stream/baca konten berhak cipta. Fav anime/musik hanya metadata/katalog untuk disimpan dan dipamerkan; video/gambar unduhan lewat tool downloader mengikuti situs asal dan hak pakai miliknya.
