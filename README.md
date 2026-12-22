# Whor'Rives — Toolbox

58 tool keyless dalam satu halaman: teks, gambar, web, hitung, seru, dan AI. Tanpa login, tanpa iklan, tanpa API key. Sebagian besar jalan langsung di browser; sisanya pakai API publik gratis yang CORS-nya terbuka.

## Jalankan lokal

```bash
cd Whor-Rives
python3 -m http.server 8099
# buka http://localhost:8099/
```

## Deploy

Proyek ini satu file (`index.html`). Di Vercel: import repo → Framework Preset `Other` → Output Directory `.` → Deploy.

## Kategori & tool

| Kategori | Jumlah | Contoh |
|---|---|---|
| Teks | 13 | Base64, URL encode, JSON formatter, hash SHA, password, UUID, diff, regex, TTS, Wikipedia |
| Gambar | 8 | QR code, PNG→JPG, resize, kompres, gambar→PDF, ASCII art, Base64, screenshot web |
| Web | 9 | Info IP, cuaca (Open-Meteo), kurs, kripto, profil GitHub, rute & jarak, cari tempat, Stack Overflow, info negara |
| Hitung | 8 | Konversi satuan, BMI, umur, cicilan, zakat, selisih tanggal, diskon, angka ke terbilang |
| Seru | 18 | Quote, dad joke, trivia, foto anjing/kucing/rubah, meme, wallpaper, Al-Quran, jadwal sholat, ISS, dll. |
| AI | 2 | Bikin gambar AI & wallpaper AI (Pollinations, keyless) |

## API keyless yang dipakai

`api.qrserver.com` · `image.thum.io` · `ipwho.is` · `geocoding-api.open-meteo.com` · `api.open-meteo.com` · `api.frankfurter.app` · `open.er-api.com` · `api.coingecko.com` · `api.github.com` · `nominatim.openstreetmap.org` · `router.project-osrm.org` · `api.stackexchange.com` · `countriesnow.space` · `id.wikipedia.org` (REST v1) · `quotesnewtab.com` · `api.kanye.rest` · `api.adviceslip.com` · `icanhazdadjoke.com` · `api.chucknorris.io` · `uselessfacts.jsph.pl` · `opentdb.com` · `dog.ceo` · `cataas.com` · `randomfox.ca` · `meme-api.com` · `picsum.photos` · `randomuser.me` · `api.agify.io` · `api.wheretheiss.at` · `api.alquran.cloud` · `api.aladhan.com` · `catfact.ninja` · `image.pollinations.ai`

## Fitur UI

- Pencarian global + command palette (`Ctrl K` atau `/`)
- Kategori sticky, kartu tool dengan label offline/online
- Drawer tool (kanan di desktop, bottom-sheet di HP)
- Tombol melayang: cari, tool acak, ganti tema, ke atas
- Riwayat "terakhir dipakai", tema gelap/terang, hash link (`#t=kurs`)

## Catatan

- **Downloader (YouTube/IG/TikTok/FB) tidak disertakan.** Tanpa server backend, download itu tidak bisa jalan cuma dari browser + API keyless.
- **AI teks (chat) tidak disertakan.** Pollinations memblokir request dari browser (403) dan layanan gratis lain sudah minta API key. AI gambar masih jalan.
- **Preview link (microlink) dihapus** karena kena rate limit 429.
- Tool yang butuh jaringan menampilkan pesan error yang jelas kalau API-nya lagi down; tool "offline" tetap jalan tanpa internet.
