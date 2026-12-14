---
title: Document Management System
summary: "Sistem manajemen dokumen KCIC untuk menyimpan, mencari, dan mengatur akses dokumen."
order: 10
featured: true
cover: ./cover.png
coverAlt: Dashboard sistem manajemen dokumen dengan ringkasan dokumen dan grafik aktivitas
tech: [React, TypeScript, NestJS, PostgreSQL, Redis, Elasticsearch, Docker]
gallery:
  - image: ./folders.png
    alt: Isi folder arsip yang dikelompokkan per bidang
  - image: ./search.png
    alt: Hasil pencarian dokumen dengan kata kunci yang disorot
  - image: ./document.png
    alt: Halaman detail dokumen dengan nomor, unit kerja, dan ringkasan
  - image: ./folder.png
    alt: Daftar dokumen di dalam sebuah folder
---

Sistem manajemen dokumen yang digunakan KCIC (Kereta Cepat Indonesia China). Saat ini sistem mengelola lebih dari 10.000 dokumen dan dipakai oleh lebih dari 100 pengguna.

## Yang saya kerjakan

Saya mengerjakan frontend dan backend dalam tim bersama analis, project manager, dan DevOps. Fitur utamanya meliputi:

- Pencarian berdasarkan judul dan isi dokumen
- Hak akses berbasis role
- Impor dokumen dalam jumlah banyak
- Pengelolaan dokumen audit dan catatan aktivitas pengguna

## Tantangan: mencari isi dari berkas besar

**Masalah.** Pengguna perlu mencari dokumen dari isinya, bukan hanya dari judulnya. Namun, membaca teks dari berkas besar butuh waktu dan bisa membebani server.

**Solusi.** Ekstraksi teks saya pindahkan ke antrean di latar belakang dengan BullMQ. Apache Tika membaca teksnya, lalu hasilnya diproses sedikit demi sedikit dan diindeks ke Elasticsearch. Jika gagal, prosesnya dicoba ulang secara otomatis.

**Hasil.** Pengguna bisa langsung melanjutkan pekerjaan setelah mengunggah berkas, dan isi dokumen bisa dicari setelah selesai diproses.

Semua data pada gambar di halaman ini adalah data contoh.
