# Whor'Rives — Toolbox

152 tool keyless dalam satu halaman: teks, gambar, unduh, web, hitung, seru, dev, produktif, hiburan, dan AI. Tanpa login, tanpa iklan, tanpa API key. Sebagian besar jalan langsung di browser; sisanya memakai API publik gratis yang CORS-nya terbuka.

## Jalankan lokal

```bash
cd Whor-Rives
python3 -m http.server 8099
# buka http://localhost:8099/
```

## Deploy

Satu file (`index.html`). Di Vercel: import repo → Framework Preset `Other` → Output Directory `.` → Deploy.

## Kategori & tool

| Kategori | Jumlah | Contoh |
|---|---|---|
| Teks | 24 | Base64, URL encode, JSON formatter, hash, password, UUID, diff, regex, TTS, kamus, terjemahan, Morse, biner, font keren, sandi Caesar, lorem ipsum |
| Gambar | 24 | QR code, PNG→JPG, resize, kompres, gambar→PDF, ASCII art, WebP/PNG, putar, potong rasio, foto tanpa crop, filter, pixelate, watermark, meme, foto bulat, stiker, favicon, hapus latar polos, palet warna, info gambar, cari foto CC |
| Unduh | 16 | All-in-one (deteksi platform), TikTok (video HD + audio MP3), Instagram, Facebook, YouTube MP4/MP3, thumbnail YouTube, X/Twitter, Spotify, SoundCloud, Pinterest, CapCut, MediaFire, Google Drive, GitHub ke ZIP |
| Web | 15 | Info IP, cuaca, kualitas udara, kurs, kripto, profil GitHub, rute & jarak, cari tempat, Stack Overflow, info negara, DNS, Whois, arsip Wayback, gempa BMKG, berita Hacker News |
| Hitung | 16 | Konversi satuan, BMI, umur, cicilan, zakat, selisih tanggal, diskon, terbilang, kalkulator ilmiah, persen, patungan, bensin, kalori, statistik, bunga majemuk, angka Romawi |
| Seru | 23 | Quote, dad joke, trivia, foto hewan, meme, wallpaper, Al-Quran, jadwal sholat, fakta kucing, ISS, undian, dadu, koin, angka acak, bantu pilih, dsb. |
| AI | 5 | Gambar AI, wallpaper AI, logo AI, karakter anime, stiker AI (Pollinations, keyless) |
| Dev | 14 | Decoder JWT, Unix timestamp, konversi warna, skema warna, cek kontras WCAG, CSS gradient, konversi bilangan, CSV⇄JSON, HTML escape, minify CSS, meta tag SEO, chmod, info paket npm, info perangkat |
| Produktif | 8 | Catatan, to-do, stopwatch, timer, pomodoro, jam dunia, hari libur nasional, hitung mundur tanggal |
| Hiburan | 7 | Lirik lagu, cuplikan lagu (iTunes), radio online, info serial TV, cari buku, resep masakan, Pokédex |

## Downloader: cara kerjanya

Setiap tool mendeteksi platform dari link, lalu mencoba beberapa jalur berurutan sampai satu berhasil (server gratis kadang sesaat down, jadi ada ulangan otomatis):

- TikTok → `tikwm.com` (video HD tanpa watermark + audio MP3)
- Instagram/Facebook → endpoint snapsave (foto/video)
- X/Twitter → `api.fxtwitter.com` (video/GIF/foto)
- YouTube/Spotify/SoundCloud/Pinterest/CapCut/MediaFire/Drive/GitHub → `api.nexadev.my.id` dan/atau endpoint publik lain
- Hasil muncul sebagai daftar; tombol **Simpan** mengambil file, kalau server melarang unduh paksa otomatis dibuka di tab baru.

Catatan: kualitas dan ketersediaan tergantung situs tujuan; kalau satu jalur mati, coba lagi atau pakai tool all-in-one. Tidak ada API key yang perlu diisi.

## API keyless yang dipakai

`api.qrserver.com` · `image.thum.io` · `ipwho.is` · `geocoding-api.open-meteo.com` · `api.open-meteo.com` · `air-quality-api.open-meteo.com` · `api.frankfurter.app` · `open.er-api.com` · `api.coingecko.com` · `api.github.com` · `nominatim.openstreetmap.org` · `router.project-osrm.org` · `api.stackexchange.com` · `countriesnow.space` · `id.wikipedia.org` · `quotesnewtab.com` · `api.kanye.rest` · `api.adviceslip.com` · `icanhazdadjoke.com` · `api.chucknorris.io` · `uselessfacts.jsph.pl` · `opentdb.com` · `dog.ceo` · `cataas.com` · `randomfox.ca` · `meme-api.com` · `picsum.photos` · `randomuser.me` · `api.agify.io` · `api.wheretheiss.at` · `api.alquran.cloud` · `api.aladhan.com` · `catfact.ninja` · `image.pollinations.ai` · `tikwm.com` · `api.fxtwitter.com` · `api.nexadev.my.id` · `api.openverse.org` · `lrclib.net` · `itunes.apple.com` · `de1.api.radio-browser.info` · `api.tvmaze.com` · `openlibrary.org` · `themealdb.com` · `pokeapi.co` · `dns.google` · `rdap.org` · `archive.org` · `data.bmkg.go.id` · `hn.algolia.com` · `date.nager.at` · `api.mymemory.translated.net` · `api.dictionaryapi.dev` · `registry.npmjs.org` · `graphql.anilist.co` · `itunes.apple.com`

## Fitur UI

- Tiga tab + **Profil**: **Tools**, **Tentang** (proyek, pengembang, rilis, kredit API, cara pakai), **Pengaturan**, dan **Profil**
- Pengaturan tampilan: tema (sister/terang/gelap), warna aksen (6 pilihan), kepadatan kartu, on/off animasi — semua tersimpan di browser
- Profil: akun (daftar/masuk, tamu), XP per tool yang dijalankan, level + nama tier + nameplate/border, streak harian (bonus di hari ke-3/7/30), dan koleksi fav anime (AniList) + musik (iTunes) yang bisa ditampilkan di profil
- Akun disimpan di browser (password di-hash SHA-256); dev account `zundev` sudah siap (level 99, badge dev). Ini akun lokal, bukan sinkron lintas device.
- Masukan & request fitur tersimpan lokal, bisa diekspor/impor sebagai JSON, disalin, atau dikirim lewat email ke gediken04@gmail.com (tombol email sudah aktif).
- Pencarian global + command palette (`Ctrl K` atau `/`)
- Kategori sticky (termasuk Unduh, Dev, Produktif, Hiburan), kartu tool dengan label offline/online
- Drawer tool (kanan di desktop, bottom-sheet di HP) dengan hasil teks/gambar/file/daftar warna/teks interaktif
- Tombol melayang: cari, tool acak, ganti tema, ke atas, menu
- Riwayat "terakhir dipakai", tema gelap/terang, hash link (`#t=kurs`), hasil tersimpan lokal (catatan, to-do)
- Mobile: 2 kolom di HP, tanpa horizontal scroll, target sentuh besar

## Catatan

- Tool yang butuh jaringan menampilkan pesan error yang jelas kalau API-nya lagi down; tool "offline" tetap jalan tanpa internet.
- Beberapa API gratis punya kuota terbatas (misal Openverse, Radio Browser). Kalau dapat 429/503, tunggu sebentar dan coba lagi.
- Alight Motion tidak disertakan karena butuh lisensi/akun pihak ketiga.
- Downloader menampilkan pratinjau (thumbnail, judul, daftar file) sebelum menyimpan; kalau satu jalur mati, tool coba jalur lain otomatis.
