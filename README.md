# HandyMany – Landing Page

Situs statis multi-halaman untuk pendaftaran uji coba HandyMany:

- `index.html` — landing page (pelanggan & teknisi)
- `kebijakan-privasi.html` — kebijakan privasi
- `terima-kasih.html` — halaman terima kasih + tombol unduh APK
- `404.html` — halaman statis "Halaman tidak ditemukan" (`noindex`)

Dibangun dengan **React 19 (JavaScript/JSX) + Vite 8 (multi-page)**. Tidak ada router, tidak ada skrip pihak ketiga yang dimuat otomatis, tidak ada cookie, dan tidak ada penyimpanan data pengunjung (`localStorage`/`sessionStorage` tidak dipakai).

## Prasyarat & menjalankan

- Node.js `>= 22.12` (Vite 8 / Vitest 5)
- npm

```bash
npm i          # atau: npm ci
npm run dev    # server pengembangan
npm run test   # Vitest + Testing Library
npm run lint   # ESLint (react, hooks, jsx-a11y)
npm run build  # hasil produksi ke folder dist/
npm run preview
```

`npm run build` menghasilkan `dist/index.html`, `dist/kebijakan-privasi.html`, `dist/terima-kasih.html`, `dist/404.html`, aset ber-hash di `dist/assets/`, serta berkas dari `public/` (`favicon.svg`, `robots.txt`, `sitemap.xml`, `assets/`).

## Konfigurasi – `src/config.js`

Semua yang diganti pemilik ada di satu berkas ini:

| Variabel | Keterangan |
| --- | --- |
| `CTA_URL` | Tujuan semua tombol **Daftar Sekarang** (formulir pelanggan). |
| `CTA_TEKNISI_URL` | Tujuan tautan **Saya teknisi, ingin bergabung** dan **Gabung sebagai Teknisi**. Boleh sama dengan `CTA_URL`. |
| `UNDUH_URL` | Hanya dipakai tombol unduh di `terima-kasih.html`. |
| `FORM_ENTRY_SUMBER` | ID kolom prefill Google Form untuk "Sumber", mis. `entry.1234567890`. `null` = kirim sebagai parameter polos `utm_*`. |
| `FORM_ENTRY_PERAN` | ID kolom prefill untuk "Peran", mis. `entry.0987654321`. `null` = kirim sebagai parameter polos `peran`. |
| `PERAN_PELANGGAN` | Nilai peran pelanggan (`Pelanggan`). Saat ini tidak ditambahkan ke tautan "Daftar Sekarang" (tautan pelanggan tetap `CTA_URL`); tersedia bila pemilik ingin menandai jalur pelanggan. |
| `PERAN_TEKNISI` | Nilai peran teknisi (`Teknisi`); ditambahkan ke tautan teknisi. |
| `ANALYTICS` | `'none'` (default) / `'plausible'` / `'ga4'`. Lihat bagian Analitik. |
| `SITE_URL` | Domain akhir, dipakai sebagai acuan meta statis. |
| `KONTAK_WHATSAPP` | Opsional. Nomor WhatsApp, mis. `"6281234567890"`. Karakter selain angka dibuang, lalu footer menautkan ke `https://wa.me/<digit>`. `null`/kosong = blok kontak disembunyikan. |
| `KONTAK_EMAIL` | Opsional. Alamat email, mis. `"halo@handymany.id"`. Bila diisi, footer menampilkan tautan `mailto:`. `null`/kosong = tidak ditampilkan. |

Saat `npm run dev`, konsol menampilkan peringatan bila masih ada nilai `GANTI_INI`/`GANTI-DOMAIN`. Peringatan ini tidak muncul di build produksi. Blok **Kontak** di footer hanya muncul bila minimal salah satu dari `KONTAK_WHATSAPP`/`KONTAK_EMAIL` berisi.

### Nilai yang juga tertulis statis di luar `config.js`

Karena meta dan berkas statis tidak melewati React, ganti juga nilai berikut saat menerbitkan:

- `index.html`: `<link rel="canonical">`, `og:url`, tautan `noscript` (ke `CTA_URL`), serta `og:title`/`og:description` bila teks berubah. `CTA_URL` tidak di-inject ke HTML statis.
- `kebijakan-privasi.html`: `<link rel="canonical">`, `og:url`, `og:title`, `og:description`, dan tautan `noscript` ke `index.html`.
- `404.html`: tautan **Kembali ke beranda** (`/`), judul, dan teks; halaman ini statis tanpa JavaScript dan memakai `noindex`.
- `public/robots.txt`: baris `Sitemap`.
- `public/sitemap.xml`: `<loc>` untuk `index.html` dan `kebijakan-privasi.html`.
- Judul/deskripsi di `index.html`, `kebijakan-privasi.html`, dan `terima-kasih.html` bila diubah.

## Struktur halaman & perilaku

Urutan bagian di landing: Hero → Layanan (`#layanan`) → Cara kerja (`#cara-kerja`) → Tampilan (`#tampilan`) → Untuk siapa (`#untuk-teknisi`) → Pertanyaan umum (`#faq`) → Penutup (`#siap-mencoba`) → Footer. Navigasi utama tetap tiga tautan; footer menambahkan `Tampilan` dan `Pertanyaan Umum`.

- **Tampilan aplikasi**: di mobile/tablet (`< 900px`) berupa carousel geser horizontal dengan `scroll-snap` dan sebagian kartu berikutnya terlihat. Tombol panah 48px dapat dioperasikan dengan klik, Enter/Spasi, panah kiri/kanan, Home, dan End. Di desktop (`>= 900px`) tampil sebagai grid 3 kolom dan tombol disembunyikan.
- **Pertanyaan umum**: enam `<details>/<summary>` (lima pertanyaan + satu pertanyaan data) tertutup secara default. Klik serta Enter/Spasi berfungsi; handler keyboard pada `summary` mencegah toggle ganda. Ikon plus/minus dibuat dengan CSS.
- **Kebijakan privasi**: teks dan daftar bagian ada di `CONTENT.privacy` (`src/content.js`). Isi `updated` dengan tanggal pembaruan (saat ini `null`) dan isi bagian bertanda `owner: true`. Saat `npm run dev`, halaman menampilkan peringatan kuning "Perlu diisi pemilik sebelum halaman diterbitkan" dan placeholder `[ISI PEMILIK…]`. Pada build produksi peringatan tidak tampil dan bagian kosong memakai fallback netral "Informasi ini akan segera tersedia."; jangan terbitkan halaman sebelum data pemilik diisi.
- **Header/footer lintas halaman**: di `kebijakan-privasi.html`, wordmark mengarah ke `index.html` dan tautan anchor menjadi `index.html#…`; tombol CTA tetap memakai perilaku yang sama.
- **404**: `404.html` berdiri sendiri (tanpa bundel JavaScript), `noindex`, dan memakai tautan `/` ke beranda.

## Aset (`public/`)

- **Mockup ponsel (hero)**: `public/assets/app-screenshot.svg` (`viewBox="0 0 323 506"`). Berkas ini adalah ilustrasi mockup ponsel lengkap dari pemilik (sudah memuat bingkai, notch, layar, dan bayangan), sehingga saat menjadi fallback ditampilkan langsung tanpa bingkai CSS tambahan. Bila gambar hero dari folder screenshot tersedia, komponen memakai gambar tersebut dengan bingkai ponsel CSS. Bila gambar gagal dimuat, komponen turun ke SVG lama lalu ke placeholder berlabel "Tangkapan layar aplikasi". Teks di dalam aset sebaiknya di-outline agar tampil konsisten.
- **Tangkapan layar aplikasi**: letakkan berkas di `public/assets/screens/`:
  - `hero.webp` atau `hero.png` — gambar hero (belum tersedia; hero memakai SVG lama);
  - `cari.webp|png|svg`, `profil.webp|png|svg`, `kunjungan.webp|png|svg` — tiga gambar galeri Tampilan. Saat ini terisi `cari.svg` (390×844), `profil.png` (720×1491), dan `kunjungan.svg` (390×844).
  - `vite.config.js` memeriksa keberadaan berkas saat konfigurasi dimuat dan menulis `src/screenshot-manifest.js` secara otomatis (jangan diedit manual; jalankan ulang dev/build setelah menambah/menghapus gambar). Ekstensi `webp` diprioritaskan di atas `png`, lalu `svg`.
  - Bila gambar tidak ada, hero memakai SVG lama dan galeri menampilkan placeholder "Tangkapan layar" (tetap berlabel/aria-label). Dimensi default di `SCREENSHOTS` (`src/content.js`) adalah 540×1170; sesuaikan `width`/`height` bila rasio gambar berbeda. Teks alternatif diatur di `SCREENSHOTS`.
  - Ilustrasi SVG hero saat ini memuat klaim "Tukang terpercaya" di dalam gambar; pemilik perlu mengganti/menyesuaikannya sebelum rilis.
- **og-image**: belum disertakan. Tambahkan `public/assets/og-image.png` berukuran 1200×630, lalu tambahkan di `index.html`:
  `<meta property="og:image" content="https://DOMAIN/assets/og-image.png" />`,
  `<meta property="og:image:width" content="1200" />`,
  `<meta property="og:image:height" content="630" />`, dan
  `<meta name="twitter:card" content="summary_large_image" />` + `<meta name="twitter:image" ... />`.
- **Favicon**: `public/favicon.svg` (mark "H" sederhana buatan sendiri; desain memakai wordmark teks).
- **Font**: Inter Variable di-host sendiri lewat `@fontsource-variable/inter`; build menambahkan `preload` untuk subset latin.

## Analitik

Default `ANALYTICS: 'none'`: **tidak ada skrip analitik yang dimuat dan `trackEvent()` tidak melakukan apa pun**. Tidak ada cookie/pelacakan.

Event yang dikirim (props hanya `lokasi`, tanpa data pribadi):

| Event | `lokasi` |
| --- | --- |
| `klik_daftar` | `nav`, `hero`, `kartu_pelanggan`, `penutup` |
| `klik_teknisi` | `hero`, `kartu_teknisi` |
| `klik_unduh` | (tanpa props) |

Cara memilih:

1. **Plausible** — set `ANALYTICS: 'plausible'`, lalu tempel snippet resmi Plausible di `<head>` halaman `index.html`, `kebijakan-privasi.html` (untuk CTA header), dan `terima-kasih.html` (agar `klik_unduh` juga terkirim). Kode memanggil `window.plausible(nama, { props })` bila fungsi tersedia.
2. **GA4** — set `ANALYTICS: 'ga4'`, lalu tempel snippet resmi Google tag (gtag.js) di ketiga halaman tersebut. Kode memanggil `window.gtag('event', nama, props)`.
3. **Tanpa analitik** — biarkan `'none'`.

Skrip pihak ketiga hanya ada bila pemilik menambahkannya sendiri untuk pilihan di atas. `404.html` statis tidak memuat skrip.

## Google Form & alur pendaftaran

- Formulir Google tidak bisa mengalihkan otomatis ke halaman terima kasih setelah dikirim. **Cara yang dipakai:** letakkan tautan ke `https://DOMAIN/terima-kasih.html` di **pesan konfirmasi** formulir.
- Untuk menulis "Sumber" dan "Peran" ke kolom tersembunyi, isi `FORM_ENTRY_SUMBER` / `FORM_ENTRY_PERAN` dengan ID `entry.xxxx` dari formulir. Bila dibiarkan `null`, nilai dikirim sebagai parameter polos (`utm_*`, `peran`) yang aman diabaikan Google Form.
- UTM yang diteruskan hanya `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` (maks. 100 karakter, dibersihkan). Parameter lain di URL halaman diabaikan; parameter yang sudah ada di `CTA_URL` dipertahankan.
- Bila memakai satu formulir untuk pelanggan dan teknisi: pasang `FORM_ENTRY_PERAN` (tautan teknisi mengirim `peran=Teknisi`; tautan pelanggan saat ini tidak mengirim `peran`), atau buat formulir terpisah dan isi `CTA_TEKNISI_URL` dengan URL formulir teknisi.
- Nilai `utm_source` yang kosong dipetakan menjadi `langsung` bila `FORM_ENTRY_SUMBER` diisi.

## Menerbitkan (static hosting)

Build produksi ada di `dist/` dan tidak memerlukan aturan rewrite SPA. Pastikan hosting menyajikan `404.html` untuk alamat yang tidak ditemukan.

```bash
npm ci
npm run build
```

- **Netlify**: hubungkan repositori, build command `npm run build`, publish directory `landing/dist`, atau tarik folder `dist/` ke Netlify Drop. Netlify otomatis memakai `404.html` untuk rute tak dikenal. Untuk domain kustom, tambahkan domain di pengaturan Netlify lalu ikuti DNS: `CNAME www -> <site>.netlify.app` dan/atau `A @ -> <IP Netlify>` (nilai persis tampil di panel DNS Netlify).
- **GitHub Pages**: terbitkan isi `landing/dist` (mis. workflow Pages atau branch `gh-pages`). Untuk **domain akar** seperti `https://handymany.my.id`, `base: '/'` di `vite.config.js` sudah benar dan tambahkan berkas `CNAME` berisi domain di root hasil build. Untuk URL proyek `https://<user>.github.io/<repo>/`, ubah `base` menjadi `'/<repo>/'` (preload font mengikuti `base`; tautan antarhalaman memakai path relatif) dan sesuaikan tautan `/` di `404.html`; `404.html` di root hasil build akan dipakai GitHub Pages untuk rute tak dikenal. Arahkan DNS: `A @ -> 185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (atau `AAAA` setara) dan `CNAME www -> <user>.github.io`.
- Selalu ganti placeholder `GANTI_INI` / `GANTI-DOMAIN` (termasuk di `index.html`, `kebijakan-privasi.html`, `robots.txt`, `sitemap.xml`) sebelum rilis, aktifkan HTTPS di hosting, dan isi data pemilik pada `CONTENT.privacy` di `src/content.js`.

## Aksesibilitas & kontras

- Skip link jadi fokus pertama, fokus keyboard terlihat (outline 3px; putih di pita biru), target sentuh tombol/tautan navigasi utama ≥ 48px, ikon dekoratif `aria-hidden="true"`, `prefers-reduced-motion` dihormati (tanpa animasi Reveal/scroll halus/float), `prefers-contrast: more` memperkuat border dan teks abu.
- FAQ memakai `<details>/<summary>` dengan dukungan Enter/Spasi; carousel memiliki nama region, kontrol `aria-controls`, status `aria-live`, dan placeholder gambar berlabel; halaman 404 dan kebijakan privasi memiliki heading serta landmark.
- Catatan token dari spesifikasi: `--color-gray: #6B7A90` memiliki rasio **4.36:1 di putih** dan **4.02:1 di `--color-bg`** — di bawah 4.5:1 untuk teks normal (Lighthouse menandai `color-contrast`). Token asli tetap dipertahankan sesuai spesifikasi; usulan pengganti: `--color-gray: #5B6A80` (5.50:1 di putih, 5.06:1 di `--color-bg`) atau `#5F6E84` (5.19:1 / 4.77:1). Teks baru yang memerlukan kontras AA memakai `#4E5D73`; placeholder pemilik memakai `#713F12` di atas `#FEF3C7`.

## Batasan yang diketahui

- Konten dirender di klien (React) untuk `index.html`, `kebijakan-privasi.html`, dan `terima-kasih.html`. Meta statis (judul, deskripsi, canonical, OG/Twitter) dibaca crawler/pratinjau sosial, tetapi isi halaman membutuhkan JavaScript. Opsi peningkatan di masa depan: pra-render saat build. `404.html` sepenuhnya statis tanpa JavaScript.
- Halaman `terima-kasih.html` dan `404.html` memakai `meta robots noindex`; `kebijakan-privasi.html` memakai `index, follow` dan tercantum di sitemap.
- Mockup ponsel memakai aset SVG pemilik; `og-image` belum disertakan dan perlu disiapkan pemilik (lihat bagian Aset). Galeri Tampilan sudah memakai `cari.svg`, `profil.png`, dan `kunjungan.svg`; gambar hero (`hero.*`) belum ada sehingga hero masih memakai SVG lama.
- Teks di dalam ilustrasi mockup (mis. "Rumah beres, hati tenang.", "Tukang terpercaya") adalah konten aset pemilik; pastikan sudah sesuai sebelum rilis.
- Bagian `owner: true` pada kebijakan privasi dan tanggal `updated` masih kosong; build produksi menampilkan fallback netral tanpa peringatan kuning. Jangan menerbitkan halaman privasi sebelum pemilik mengisi bagian tersebut.
