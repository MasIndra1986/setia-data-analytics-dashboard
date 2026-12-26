# Setia Data Analytics Dashboard — Portfolio Sample

Sample jual dashboard analitik penjualan lokal nol modal oleh Setia Digital.

## Disclosure data fiktif

Seluruh dataset, order, produk, kota, dan angka dalam proyek ini **fiktif** untuk sample portofolio. Ini bukan data pelanggan, bukan pendapatan Setia Digital, tidak terhubung ke pembayaran, database live, API key, atau data pribadi.

Dibangun dengan bantuan AI dan diverifikasi dengan test otomatis.

## Yang ditunjukkan

- Cleaning dataset penjualan: deduplikasi ID, validasi tanggal, produk kosong ditolak, quantity dan amount nol ditolak, normalisasi spasi dan kapitalisasi kota.
- Agregasi revenue, order, dan quantity per produk, kota, dan bulan.
- KPI revenue, order valid, unit terjual, average order value, baris ditolak, produk teratas, kota teratas.
- Halaman statis satu berkas dengan grafik batang CSS, tanpa request eksternal, tanpa CDN, tanpa build step.

## Hasil contoh terverifikasi

- Input 23 baris, bersih 19 baris, ditolak 4 baris.
- Revenue contoh US$2,224, order 19, unit 26, average order value US$117.05.
- Produk teratas WhatsApp Automation US$745.
- Kota teratas Jakarta US$999.
- Revenue bulanan Okt 2026 US$474, Nov 2026 US$750, Des 2026 US$1,000.

## Cara menjalankan

```bash
npm test
npm run demo
```

Buka `public/index.html` langsung di browser, atau host folder `public/` ke GitHub Pages, Netlify, Cloudflare Pages, atau static host lain.

## Struktur

- `data/sales.json` dataset penjualan contoh fiktif termasuk baris kotor untuk cleaning.
- `src/analytics.js` logika cleaning, agregasi, dan KPI.
- `test/analytics.test.js` test hitung dan rekonsiliasi.
- `demo.js` ringkasan KPI dari dataset.
- `public/index.html` dashboard statis siap host.

## Batas demo

Belum terhubung spreadsheet atau database pelanggan, belum autentikasi, belum filter interaktif, belum ekspor laporan. Versi pelanggan dapat memakai CSV, Google Sheets, PostgreSQL, atau API sesuai kebutuhan dan persetujuan data.
---
Built AI-assisted, then reviewed and tested by Indra Setiawan, Setia Digital, Banyuwangi, Indonesia. Portfolio sample with fictional data only, not client work. 6 of 6 tests passed.
