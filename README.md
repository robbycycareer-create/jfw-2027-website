# Jakarta Film Week 2027 — website (prototipe)

Prototipe redesign jakartafilmweek.com untuk JFW 2027. Website statis: HTML, CSS, dan JavaScript biasa, **tanpa proses build**, siap di-deploy ke Vercel.

## Isi

| URL | File | Keterangan |
|---|---|---|
| `/` | `index.html` | Beranda: hero, *Sebentar lagi*, film pilihan, program, Jakarta 500 |
| `/films` | `films.html` | **Langkah 1** Jadwalku: pilih film dengan tombol **+** (`?filter=<program>`) |
| `/film/:slug` | `film.html` | Detail film, jadwal pemutaran, Tiket ↗ (TIX.id), Letterboxd ↗ |
| `/films/jadwalku` | `jadwalku.html` | **Langkah 2**: jadwal per hari, deteksi bentrok, pilih jam (`?ids=` untuk link bagikan) |
| `/films/jadwalku/bagikan` | `bagikan.html` | **Langkah 3**: kartu story 1080 × 1920 → **JPG**, Ke Instagram, salin link, .ics |
| `/jadwal` | `jadwal.html` | Jadwal & Tiket (`?hari=2027-10-24&venue=tim`) |
| `/program`, `/program/:slug` | `program.html`, `program-detail.html` | Program dan detail program |
| `/jakarta-500`, `/jakarta-500/arsip` | `jakarta-500.html` | Lini masa film Jakarta dan arsip film |
| `/venue-location-map` | `peta.html` | Peta (Leaflet + OpenStreetMap), rute Google Maps dari lokasi pengguna |
| `/about`, `/jfw-net`, `/festival-film-guest/judges`, `/article` | | Halaman sederhana untuk menu lain |

Aturan URL ada di `vercel.json` (`cleanUrls`, rewrites, dan redirect 301 `/audience/ticketing` → `/jadwal`).

## Jadwalku

- Tanpa login. Disimpan di `localStorage` browser (`jfw2027-jadwalku`).
- Hasil akhir berupa **JPG**, digambar di `<canvas>` (`assets/js/jadwalku.js`).
- "Ke Instagram" memakai Web Share API kalau HP mendukung; kalau tidak, JPG diunduh lalu diunggah manual.

## Data

Semua data ada di `assets/js/data.js`.

- Judul, gambar, dan program film diambil dari film **JFW 2026** sebagai contoh.
- **Jadwal, venue per sesi, status kursi, dan link tiket adalah data contoh.** Ganti dengan data resmi.
- Arsip film Jakarta adalah daftar awal yang perlu dicek tim program.
- Gambar masih memakai URL dari jakartafilmweek.com. Untuk produksi, sebaiknya disalin ke folder `assets/` atau CDN sendiri.

## Coba di laptop

```bash
python dev_server.py
```

Lalu buka http://localhost:8080. Server ini meniru aturan `vercel.json`.

## Deploy ke Vercel

1. Push repo ini ke GitHub.
2. Di vercel.com: **Add New → Project → Import** repo ini.
3. Framework Preset: **Other**. Build Command: kosong. Output Directory: `.` (root).
4. Deploy. Website publik di `https://<nama-project>.vercel.app`.

## Catatan produksi

- Tile peta OpenStreetMap hanya untuk trafik kecil. Untuk trafik festival, pakai penyedia peta berlisensi (Mapbox, MapTiler, atau Google Maps).
- Versi bahasa Inggris (`/en/…`) belum dibuat.
