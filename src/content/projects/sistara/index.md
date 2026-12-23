---
title: Sistara
summary: "Aplikasi SaaS untuk mengelola stok, kasir, dan piutang toko eceran dan grosir."
order: 12
featured: true
cover: ./cover.png
coverAlt: Halaman utama Sistara dengan judul tentang stok, kasir, dan utang warung serta contoh nota
tech: [Laravel, PHP, React, TypeScript, Tailwind CSS, Astro]
demo: https://sistara.cloud
gallery:
  - image: ./dashboard.png
    alt: Dashboard Sistara dengan ringkasan penjualan, nilai stok, dan piutang
  - image: ./cashier.png
    alt: Layar kasir Sistara dengan enam barang di keranjang
  - image: ./invoices.png
    alt: Daftar nota penjualan dengan status lunas dan tempo
  - image: ./receivables.png
    alt: Laporan piutang pelanggan dan nota yang jatuh tempo
---

Sistara membantu toko eceran dan grosir mencatat pembelian, penjualan, dan piutang dalam satu aplikasi. Stok diperbarui otomatis setiap kali ada transaksi.

## Yang saya kerjakan

Sistara adalah produk yang saya rintis dalam tim kecil berisi dua orang. Saya memegang seluruh sisi teknisnya, mulai dari API, aplikasi toko, aplikasi pengelola, sampai landing page. Fitur utamanya meliputi:

- Kasir yang tetap bisa dipakai saat internet terputus, lalu menyinkronkan data setelah tersambung lagi
- Stok, pembelian, dan stok opname
- Harga khusus per kelompok pelanggan, nota tempo, dan pemantauan piutang
- Pembatalan nota dengan persetujuan pemilik
- Notifikasi realtime
- Pembayaran langganan melalui Midtrans
