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

Sistara membantu toko eceran dan grosir mencatat pembelian, penjualan, dan piutang dalam satu aplikasi. Stok otomatis berubah di setiap transaksi.

## Yang saya kerjakan

Sistara saya bangun bersama seorang teman. Saya yang mengembangkan seluruh kodenya: API, aplikasi toko, aplikasi pengelola, dan landing page. Fitur utamanya meliputi:

- Kasir yang tetap bisa dipakai saat internet terputus, lalu menyinkronkan data setelah tersambung lagi
- Stok, pembelian, dan stok opname
- Harga khusus per kelompok pelanggan, nota tempo, dan pemantauan piutang
- Persetujuan pemilik untuk pembatalan nota dan notifikasi realtime
- Pembayaran langganan melalui Midtrans
