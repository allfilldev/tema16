# Gerak, Tema Toko Pakaian Olahraga

Showcase tema e-commerce Bratamedia: toko apparel harian ala Uniqlo dan 3Second (kaos, kemeja, outer, celana, sepatu, aksesoris) dengan lini olahraga sebagai salah satu koleksi. Untuk brand lokal yang belum dikenal, jadi beranda panjang memperkenalkan brand sebelum katalog. Checkout via WhatsApp. Statis penuh, tanpa backend dan CMS.

## Stack
Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, font Archivo variable (sumbu lebar dan tebal) self-host di `src/fonts`.

## Jalankan
```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # cek build production
```

## Halaman
- `/` Beranda: hero teks, dua foto wanita dan pria, pita keunggulan, kategori geser, editorial Koleksi Linen, baru rilis (wanita/pria), cerita brand, teknologi kain lini olahraga, set akhir pekan (tambah tiga produk sekaligus), paling laris, tile gaya (kerja, akhir pekan, olahraga, santai), #GerakBareng, cara pesan, FAQ, daftar diskon
- `/koleksi` dan `/koleksi/[slug]` (wanita, pria, sepatu, aksesoris, linen, olahraga, sale): chip jenis, filter jenis, ukuran, warna, harga, gaya, urutan, tampilan 3 atau 4 kolom, tile cerita dan promo, muat lebih banyak
  - Tautan filter: `?kategori=kemeja`, `?gaya=kerja`, `?urut=terbaru`, `?q=kaos` (pencarian), `?favorit=1` (wishlist)
- `/produk/[slug]` Detail: galeri, warna, ukuran (stok habis dicoret), jumlah, tambah ke keranjang, pesan langsung via WhatsApp, wishlist, panduan ukuran, panduan ukuran atasan, celana, atau sepatu sesuai produk, ulasan dengan filter, lengkapi setnya
- `/keranjang` Keranjang: ubah jumlah, hapus, kode promo GERAK10, progres gratis ongkir
- `/checkout` Form kontak dan alamat, pilihan kirim dan bayar, pratinjau pesan, kirim pesanan ke WhatsApp

Keranjang, kode promo, dan wishlist disimpan di localStorage browser.

## Ubah konten
Semua konten ada di `src/content/`:
- `site.ts`: nama toko, kontak, pengumuman, batas gratis ongkir, kode promo, menu, FAQ, cerita brand, poin kain, tile gaya, foto #GerakBareng, opsi kirim dan bayar
- `products.ts`: produk, harga, harga coret, warna (dengan foto per warna), ukuran, ukuran habis, galeri tambahan
- `catalog.ts`: daftar koleksi, kategori beranda, urutan, tabel panduan ukuran (atasan, celana, sepatu), ulasan contoh
- Logo All Fill Dev: satu warna, ganti warnanya lewat token `--color-logo` (dan `--color-logo-light` untuk latar gelap) di `src/app/globals.css`
- Warna dan font: `src/app/globals.css` (blok `@theme`)

## Gambar
Gambar di `public/images/` hasil generate dari dokumen "Prompt Generate Gambar: Gerak". File asli (jpg) disimpan di luar repo, di `E-Commerce/_assets/gerak/raw/`, lalu dipotong dan dikonversi ke webp. Untuk mengganti, pakai nama dan ukuran yang sama:

| Folder | File | Ukuran |
|---|---|---|
| `images/produk/` | kaos-lari-dryfit-oranye, -hitam, -indigo, -putih; kaos-katun-hitam, -putih, -indigo; kemeja-oxford-putih; kemeja-linen-zaitun; blus-rayon-hitam | 1000x1250, latar #EFEFEF |
| `images/produk/` | hoodie-oversized-abu, -hitam; cardigan-rajut-hitam; jaket-denim-indigo; jaket-coach-hitam; jaket-windbreaker-oranye; sports-bra-impact-hitam; legging-seamless-hitam; jogger-abu | 1000x1250, latar #EFEFEF |
| `images/produk/` | jeans-straight-indigo; chino-abu-arang; kulot-hitam; sneakers-kanvas-putih; sneakers-lari-hitam; sandal-slide-hitam; topi-baseball-hitam; tas-tote-hitam; tas-ransel-hitam | 1000x1250, latar #EFEFEF |
| `images/produk/` | kaos-lari-dryfit-oranye-model, -punggung, -lari | 1000x1250 |
| `images/` | kain-dryfit (kaos oranye tanpa latar, transparan) | 1000x1000 |
| `images/` | editorial-koleksi | 1000x1250 |
| `images/gaya/` | kerja, akhir-pekan, olahraga, santai | 900x1200 |
| `images/` | hero-wanita, hero-pria | 1200x1150 |
| `images/` | set-akhir-pekan | 1340x1280 |
| `images/ulasan/` | ulasan-1, ulasan-2 | 400x400 |
| `images/` | koleksi-banner | 1320x960 |
| `images/ugc/` | ugc-1 | 1280x940 |
| `images/ugc/` | ugc-2, ugc-3 | 640x470 |

Titik di foto Set akhir pekan diatur di `LOOK_PINS` (`src/sections/HomeInteractive.tsx`). Setelah mengganti gambar, hapus folder `.next` supaya cache gambar lama tidak terpakai.

## Deploy
URL di `src/content/site.ts` (`site.url`) diisi `https://tema16.allfilldev.com`. Ganti kalau subdomainnya berbeda.
