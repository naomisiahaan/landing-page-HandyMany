# HandyMany – Landing Page

Situs statis dua halaman untuk pendaftaran uji coba HandyMany:

- `index.html` — landing page (pelanggan & teknisi)
- `terima-kasih.html` — halaman terima kasih + tombol unduh APK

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

`npm run build` menghasilkan `dist/index.html`, `dist/terima-kasih.html`, aset ber-hash di `dist/assets/`, serta berkas dari `public/` (`favicon.svg`, `robots.txt`, `sitemap.xml`, `assets/`).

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

Saat `npm run dev`, konsol menampilkan peringatan bila masih ada nilai `GANTI_INI`/`GANTI-DOMAIN`. Peringatan ini tidak muncul di build produksi.

### Nilai yang juga tertulis statis di luar `config.js`

Karena meta dan berkas statis tidak melewati React, ganti juga nilai berikut saat menerbitkan:

- `index.html`: `<link rel="canonical">`, `og:url`, tautan `noscript` (ke `CTA_URL`), serta `og:title`/`og:description` bila teks berubah. `CTA_URL` tidak di-inject ke HTML statis.
- `public/robots.txt`: baris `Sitemap`.
- `public/sitemap.xml`: `<loc>`.
- Judul/deskripsi di `index.html` dan `terima-kasih.html` bila diubah.

## Aset (`public/`)

- **Tangkapan layar aplikasi**: `public/assets/app-screenshot.png` (rasio 540×1170). **Berkas saat ini adalah placeholder berlabel "Tangkapan layar aplikasi"** — ganti dengan tangkapan layar aplikasi Android final. Bila rasio berbeda, sesuaikan `width`/`height` di `src/components/PhoneMockup/PhoneMockup.jsx`. Bila gambar gagal dimuat, komponen otomatis menampilkan blok placeholder berlabel.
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

1. **Plausible** — set `ANALYTICS: 'plausible'`, lalu tempel snippet resmi Plausible di `<head>` **kedua** halaman (`index.html` dan `terima-kasih.html`) agar `klik_unduh` juga terkirim. Kode memanggil `window.plausible(nama, { props })` bila fungsi tersedia.
2. **GA4** — set `ANALYTICS: 'ga4'`, lalu tempel snippet resmi Google tag (gtag.js) di **kedua** halaman. Kode memanggil `window.gtag('event', nama, props)`.
3. **Tanpa analitik** — biarkan `'none'`.

Skrip pihak ketiga hanya ada bila pemilik menambahkannya sendiri untuk pilihan di atas.

## Google Form & alur pendaftaran

- Formulir Google tidak bisa mengalihkan otomatis ke halaman terima kasih setelah dikirim. **Cara yang dipakai:** letakkan tautan ke `https://DOMAIN/terima-kasih.html` di **pesan konfirmasi** formulir.
- Untuk menulis "Sumber" dan "Peran" ke kolom tersembunyi, isi `FORM_ENTRY_SUMBER` / `FORM_ENTRY_PERAN` dengan ID `entry.xxxx` dari formulir. Bila dibiarkan `null`, nilai dikirim sebagai parameter polos (`utm_*`, `peran`) yang aman diabaikan Google Form.
- UTM yang diteruskan hanya `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` (maks. 100 karakter, dibersihkan). Parameter lain di URL halaman diabaikan; parameter yang sudah ada di `CTA_URL` dipertahankan.
- Bila memakai satu formulir untuk pelanggan dan teknisi: pasang `FORM_ENTRY_PERAN` (tautan teknisi mengirim `peran=Teknisi`; tautan pelanggan saat ini tidak mengirim `peran`), atau buat formulir terpisah dan isi `CTA_TEKNISI_URL` dengan URL formulir teknisi.
- Nilai `utm_source` yang kosong dipetakan menjadi `langsung` bila `FORM_ENTRY_SUMBER` diisi.

## Menerbitkan (static hosting)

Build produksi ada di `dist/` dan tidak memerlukan aturan rewrite (dua berkas HTML statis).

```bash
npm ci
npm run build
```

- **Netlify**: hubungkan repositori, build command `npm run build`, publish directory `landing/dist`, atau tarik folder `dist/` ke Netlify Drop. Untuk domain kustom, tambahkan domain di pengaturan Netlify lalu ikuti DNS: `CNAME www -> <site>.netlify.app` dan/atau `A @ -> <IP Netlify>` (nilai persis tampil di panel DNS Netlify).
- **GitHub Pages**: terbitkan isi `landing/dist` (mis. workflow Pages atau branch `gh-pages`). Untuk **domain akar** seperti `https://handymany.my.id`, `base: '/'` di `vite.config.js` sudah benar dan tambahkan berkas `CNAME` berisi domain di root hasil build. Untuk URL proyek `https://<user>.github.io/<repo>/`, ubah `base` menjadi `'/<repo>/'` (preload font mengikuti `base`; tautan antarhalaman memakai path relatif). Arahkan DNS: `A @ -> 185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (atau `AAAA` setara) dan `CNAME www -> <user>.github.io`.
- Selalu ganti placeholder `GANTI_INI` / `GANTI-DOMAIN` (termasuk di `index.html`, `robots.txt`, `sitemap.xml`) sebelum rilis, dan aktifkan HTTPS di hosting.

## Aksesibilitas & kontras

- Skip link jadi fokus pertama, fokus keyboard terlihat (outline 3px; putih di pita biru), target sentuh CTA ≥ 48px, ikon dekoratif `aria-hidden="true"`, `prefers-reduced-motion` dihormati (tanpa animasi Reveal/scroll halus/float), `prefers-contrast: more` memperkuat border dan teks abu.
- Catatan token dari spesifikasi: `--color-gray: #6B7A90` memiliki rasio **4.36:1 di putih** dan **4.02:1 di `--color-bg`** — di bawah 4.5:1 untuk teks normal (Lighthouse menandai `color-contrast`). Token asli tetap dipertahankan sesuai spesifikasi; usulan pengganti: `--color-gray: #5B6A80` (5.50:1 di putih, 5.06:1 di `--color-bg`) atau `#5F6E84` (5.19:1 / 4.77:1).

## Batasan yang diketahui

- Konten dirender di klien (React). Meta statis (judul, deskripsi, canonical, OG/Twitter) dibaca crawler/pratinjau sosial, tetapi isi halaman membutuhkan JavaScript. Opsi peningkatan di masa depan: pra-render saat build.
- Halaman `terima-kasih.html` memakai `meta robots noindex`.
- Tangkapan layar di mockup dan `og-image` masih perlu disediakan pemilik; lihat bagian Aset.
- Teks di tangkapan layar aplikasi nantinya bisa terbaca sebagai klaim — pemilik memutuskan gambar final yang dipakai.
