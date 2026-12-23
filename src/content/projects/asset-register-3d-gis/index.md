---
title: Asset Register & 3D GIS Mapping
summary: "Sistem pengelolaan aset KCIC dengan peta interaktif 2D dan 3D."
order: 9
featured: true
cover: ./cover.jpg
coverAlt: Peta 3D dengan model bangunan Stasiun Tegalluar dan jalur kereta di sekitarnya
tech: [React, TypeScript, Go, PostgreSQL, Redis, ArcGIS]
gallery:
  - image: ./map-2d.png
    alt: Peta 2D dengan titik aset, jalur kabel, dan bidang tanah
  - image: ./dashboard.png
    alt: Dashboard aset dengan jumlah aset per kelas dan per status
  - image: ./assets.png
    alt: Daftar aset dengan pohon kelas di sisi kiri
  - image: ./approvals.png
    alt: Daftar pengajuan perubahan aset yang menunggu persetujuan
---

Sistem pengelolaan aset untuk KCIC (Kereta Cepat Indonesia China). Saat ini sistem mencatat lebih dari 12.000 aset, baik aset perkeretaapian maupun lahan, dan menampilkannya dalam peta interaktif.

## Yang saya kerjakan

Saya mengembangkan frontend dan backend bersama programmer lain. Fitur utamanya meliputi:

- Pencatatan aset beserta lokasi dan klasifikasinya
- Alur persetujuan untuk perubahan data aset
- Peta 2D dan 3D untuk melihat aset berdasarkan lokasi
- Impor dan ekspor data

Data pada gambar di halaman ini adalah data contoh, kecuali peta 3D yang menampilkan model Stasiun Tegalluar.
