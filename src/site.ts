// Data diri yang tampil di seluruh web.
export const site = {
  name: 'Rafi Ahmad Khairan',
  role: 'Full-stack Web Developer',
  intro:
    'Saya mengembangkan aplikasi web dari perancangan sampai implementasi: antarmuka, REST API, database, dan peta GIS. Bersertifikat Web Developer dari BNSP.',
  email: 'rafikhairan2632@gmail.com',
  // Nama akun di pojok kartu lanyard
  handle: '@rafikhairan',
  // Tampil sebagai ikon di hero. Link yang url-nya kosong tidak ditampilkan.
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rafi-ahmad-khairan' },
    { label: 'GitHub', url: 'https://github.com/rafikhairan' },
  ].filter((link) => link.url),
  // File di folder public/. Ganti filenya, nama file boleh tetap.
  cv: 'cv.pdf',
  portfolio: 'portfolio.pdf',
  // Foto tanpa latar (PNG atau WebP transparan) untuk kartu lanyard, di folder public/. Kosong = pakai inisial.
  photo: 'foto-kartu.webp',
  credentials: [
    { icon: 'award' as const, year: '2024 – 2027', title: 'Certified Web Developer', detail: 'Badan Nasional Sertifikasi Profesi (BNSP)' },
    {
      icon: 'paper' as const,
      year: '2024',
      title: 'Codify: A Programming Learning Tool Prototyping Using Design Thinking Method',
      detail: 'Publikasi di IEEE International Conference on Computational Intelligence and Communication Networks (CICN) ke-16',
    },
    { icon: 'degree' as const, year: '2020 – 2024', title: 'Sarjana Sistem Informasi', detail: 'Universitas Telkom, IPK 3,80 dari 4,00' },
  ],
};
