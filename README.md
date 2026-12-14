# Portfolio

Astro + React + Tailwind + shadcn/ui. Isi web ada di file Markdown.

Butuh Node 22.23.4 atau lebih baru.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # cek tipe
npm run build    # hasil di dist/
```

## Data diri

Nama, peran, deskripsi, email, dan link ada di `src/site.ts`. Kartu lanyard digambar otomatis dari data yang sama.

- **CV dan portfolio**: ganti `public/cv.pdf` dan `public/portfolio.pdf`.
- **Foto di kartu lanyard**: taruh foto tanpa latar (PNG atau WebP transparan) di `public/`, lalu isi `photo` di `src/site.ts`. Foto dibuat selebar kartu dan menempel di sisi bawah.
- **Sosial media**: isi `links` di `src/site.ts`. Link yang kosong tidak ditampilkan.
- **Pendidikan dan sertifikasi**: daftar `credentials` di `src/site.ts`.
- **Warna**: bagian atas `src/styles/global.css`. `:root` untuk mode terang, `.dark` untuk mode gelap. Warna gradasi biru-hijau ada di `src/lib/neon.ts` dan `--brand-from`/`--brand-to`. Web tampil gelap kecuali pengunjung memilih mode terang.

## Cara menulis di file .md

File `.md` punya dua bagian. Bagian di antara dua garis `---` adalah **data** (judul, gambar, teknologi). Di bawahnya adalah **isi tulisan**, yang memakai tanda-tanda ini:

| Yang ditulis | Hasilnya |
| --- | --- |
| `## Judul bagian` | Judul bagian |
| `### Subjudul` | Judul yang lebih kecil, di dalam bagian |
| `**tebal**` | **tebal** |
| `*miring*` | *miring* |
| `- poin` | Daftar berpoin, satu baris satu poin |
| `1. langkah` | Daftar bernomor |
| `[teks](https://contoh.com)` | Link |
| `![penjelasan](./gambar.png)` | Gambar |
| `` `kode` `` | Nama file atau potongan kode |

Contoh:

```md
Paragraf pertama.

Paragraf kedua, dengan kata **penting** dan [link](https://contoh.com).

## Yang saya kerjakan

- Membuat halaman login
- Menghubungkan API
```

Yang sering bikin bingung:

- **Paragraf baru** butuh satu baris kosong. Kalau hanya pindah baris, tulisannya tetap menyambung.
- **Beri spasi** setelah `##`, `-`, dan `1.`. `##Judul` tidak terbaca sebagai judul.
- **Mulai dari `##`**, jangan `#`. Judul terbesar sudah diisi otomatis dari `title`.
- **Di bagian data**, beri tanda kutip kalau teksnya mengandung titik dua dan spasi: `title: 'Codify: Belajar Koding'`.
- **Di bagian data**, `#` berarti catatan yang diabaikan, bukan judul.

Untuk melihat hasilnya di VS Code, buka file `.md` lalu tekan `Ctrl+Shift+V`.

## Menambah project

Buat satu folder di `src/content/projects/`. Nama folder menjadi alamat halamannya.

```
src/content/projects/nama-project/
├── index.md
├── cover.png
└── halaman-lain.png
```

```md
---
title: Nama project
summary: Satu kalimat tentang project ini.
order: 11
tech: [Laravel, MySQL]
# Di bawah ini opsional
featured: true
cover: ./cover.png
coverAlt: Penjelasan singkat isi gambar
gallery:
  - image: ./halaman-lain.png
    alt: Penjelasan singkat isi gambar
demo: https://contoh.com
repo: https://github.com/username/nama-project
---

Cerita project-nya.

![Penjelasan gambar](./halaman-lain.png)
```

`featured: true` menampilkan project dengan gambar besar; tanpa itu project masuk ke daftar "Project lainnya". Sebaiknya project itu punya cover dan jumlahnya sekitar 4. `order` menentukan urutan: angka terbesar tampil paling atas. Cover paling pas dengan rasio 16:10, lebar sekitar 1600px.

## Tech stack dan ikon

Daftar tech stack dan ikonnya ada di `src/lib/tech.ts`. Nama di `tech:` harus sama persis dengan nama di file itu supaya ikonnya muncul (misalnya `Tailwind CSS`). Teknologi yang belum terdaftar tetap tampil, hanya tanpa ikon.

## Menambah pengalaman kerja

Buat satu file di `src/content/experience/`, misalnya `nama-perusahaan.md`.

```md
---
role: Web developer
company: Nama perusahaan
start: 2026-01-01
end: 2026-12-01 # hapus baris ini kalau masih bekerja di sini
---

- Hasil kerja Anda
```

## Menambah komponen React

```sh
npx shadcn@latest add dialog
```

Komponen React Bits ada di `src/components/reactbits/`, komponen shadcn di `src/components/ui/`. Di file `.astro`, komponen interaktif perlu `client:visible` atau `client:load`:

```astro
<NamaKomponen client:visible />
```

Kalau komponen memakai `next/image` atau `next/link`, ganti dengan `<img>` dan `<a>`. Baris `"use client"` boleh dihapus.

## Deploy ke GitHub Pages

1. Buat repo public di GitHub. Nama `username.github.io` memberi alamat tanpa subfolder.
2. Di repo, buka Settings > Pages, lalu pilih **GitHub Actions** sebagai Source.
3. Push ke branch `master`. Setiap push berikutnya memperbarui web secara otomatis.
