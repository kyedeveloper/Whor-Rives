# Whor'Rives

Toolbox + profil gamifikasi dalam satu halaman. **161 tool**, katalog anime/musik untuk fav, sistem akun/level/streak, dan tampilan gaya media. Semua berjalan di browser; tidak ada API key.

**Live:** https://whor-rives.vercel.app/

## Fitur

- **161 tool** di 10 kategori: teks, gambar, web, data, seru, AI, unduhan, dev, hiburan, produktif. Banyak yang jalan penuh di browser (kata, JSON, gambar, timer, dst.), sisanya memanggil API publik keyless.
- **Profil sosial-lite**: bio, profil picture (upload dari HP, dipotong 256×256), follower/teman/like, tambah teman lewat username, status + like/hapus.
- **XP, level, dan tier**: tiap tool berhasil memberi XP (media/file 12, lain 6). Level naik otomatis, maksimal **9.999.999**, dengan tier dan border/nameplate bergerak. Streak harian memberi bonus di hari ke-3/7/30.
- **Fav anime & musik**: cari via AniList/anime dan iTunes/musik, simpan di profil, hapus kapan saja.
- **Downloader**: pratinjau besar (video bisa diputar, audio bisa diputar, gambar besar) sebelum menyimpan.
- **Tampilan**: splash screen, tema terang/gelap, aksen violet/cyan, animasi halaman/kartu, tab responsif (tidak menutupi tombol di HP).
- **Akun dev**: `zundev` / `zunsensei23` → level maksimal 9.999.999, badge akun dev.

## Struktur repo

```
index.html      markup halaman (header, hero, tabs, view Tentang/Pengaturan/Profil)
styles.css      seluruh CSS (tema, komponen, animasi, responsif)
app.js          seluruh logika: 161 tool, render, akun lokal, XP/level/streak, fav, profil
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

- Daftar/masuk akun disimpan di browser ini; password di-hash SHA-256(salt + password) dengan WebCrypto. Tidak ada plaintext password di repo.
- **Akun bersifat lokal per browser**, bukan sinkron lintas device, dan bukan auth server-side. Browser yang dibersihkan akan kehilangan data. Dev account hanya demo.
- Fitur sosial (teman/like) juga lokal per browser: menambah teman hanya bekerja untuk username yang ada di browser yang sama.
- Kalau mau akun lintas device, teman/like yang nyata, dan riwayat server, perlu **backend + database**. Rancangan: Vercel Functions (auth, profile, friends, likes) + Upstash Redis/Vercel KV atau Postgres. Butuh env (`KV_REST_API_URL`, `KV_REST_API_TOKEN` atau `POSTGRES_URL`) dan sesi server-side; itu belum disambung di live karena belum ada kredensial database. Frontend akan tetap jalan di mode lokal.

## API publik yang dipakai

AniList (`graphql.anilist.co`) untuk katalog anime, iTunes Search API untuk lagu, plus berbagai API publik lain untuk tool (QR, cuaca, kurs, wiki, dsb.). Semua keyless.

## Catatan konten

Proyek ini bukan layanan stream/baca konten berhak cipta. Fav anime/musik hanya metadata/katalog untuk disimpan dan dipamerkan; video/gambar unduhan lewat tool downloader mengikuti situs asal dan hak pakai miliknya.
