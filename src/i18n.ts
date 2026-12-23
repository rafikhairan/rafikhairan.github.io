// Semua teks tampilan web dalam dua bahasa. Isi project dan pengalaman ada di src/content.
export type Lang = 'id' | 'en';

interface Credential {
  icon: 'award' | 'paper' | 'degree';
  year: string;
  title: string;
  detail: string;
}

const id = {
  intro:
    'Saya mengembangkan aplikasi web dari perancangan sampai implementasi: antarmuka, REST API, database, dan peta GIS. Bersertifikat Web Developer dari BNSP.',
  // File di folder public/. Ganti filenya, nama file boleh tetap.
  cv: { file: 'cv.pdf', label: 'Download CV', filename: 'CV Rafi Ahmad Khairan.pdf' },
  portfolio: { file: 'portfolio.pdf', label: 'Download portfolio', filename: 'Portfolio Rafi Ahmad Khairan.pdf' },
  credentials: <Credential[]>[
    { icon: 'award', year: '2024 – 2027', title: 'Certified Web Developer', detail: 'Badan Nasional Sertifikasi Profesi (BNSP)' },
    {
      icon: 'paper',
      year: '2024',
      title: 'Codify: A Programming Learning Tool Prototyping Using Design Thinking Method',
      detail: 'Publikasi di IEEE International Conference on Computational Intelligence and Communication Networks (CICN) ke-16',
    },
    { icon: 'degree', year: '2020 – 2024', title: 'Sarjana Sistem Informasi', detail: 'Universitas Telkom, IPK 3,80 dari 4,00' },
  ],
  nav: { project: 'Project', experience: 'Pengalaman', education: 'Pendidikan', contact: 'Kontak', main: 'Utama', theme: 'Ganti mode terang atau gelap', home: 'Beranda', menu: { open: 'Buka menu', close: 'Tutup menu' } },
  // Tombol di navbar yang membuka halaman yang sama dalam bahasa lain.
  switchTo: { label: 'EN', aria: 'Switch to English' },
  stack: {} as Record<string, string>,
  tech: 'Teknologi',
  project: {
    title: 'Project',
    description: 'Dari sistem internal perusahaan sampai website publik. Klik salah satunya untuk melihat detail.',
    others: 'Project lainnya',
    detail: 'Lihat detail',
    visit: 'Buka website',
    code: 'Lihat kode',
    about: 'Tentang project',
    gallery: 'Tampilan lainnya',
    next: 'Project berikutnya',
    back: 'Kembali ke daftar project',
    zoomIn: 'Perbesar gambar',
    zoomOut: 'Kecilkan gambar',
  },
  experience: {
    title: 'Pengalaman',
    description: 'Perjalanan saya sebagai programmer dan web developer, mulai dari yang terbaru.',
    present: 'sekarang',
  },
  education: { title: 'Pendidikan\ndan sertifikasi', description: 'Latar belakang akademik, publikasi ilmiah, dan sertifikasi kompetensi.' },
  contact: { title: 'Mari ngobrol', description: 'Ada project, lowongan, atau sekadar pertanyaan? Kirim email saja.', top: 'Ke atas' },
};

const en: typeof id = {
  intro:
    'I build web applications from design to implementation: user interfaces, REST APIs, databases, and GIS maps. Certified Web Developer by BNSP, Indonesia’s national certification agency.',
  cv: { file: 'cv-en.pdf', label: 'Download CV', filename: 'CV Rafi Ahmad Khairan (English).pdf' },
  portfolio: { file: 'portfolio-en.pdf', label: 'Download portfolio', filename: 'Portfolio Rafi Ahmad Khairan (English).pdf' },
  credentials: [
    { icon: 'award', year: '2024 – 2027', title: 'Certified Web Developer', detail: 'National Professional Certification Agency (BNSP)' },
    {
      icon: 'paper',
      year: '2024',
      title: 'Codify: A Programming Learning Tool Prototyping Using Design Thinking Method',
      detail: 'Published at the 16th IEEE International Conference on Computational Intelligence and Communication Networks (CICN)',
    },
    { icon: 'degree', year: '2020 – 2024', title: 'Bachelor of Information Systems', detail: 'Telkom University, GPA 3.80 out of 4.00' },
  ],
  nav: { project: 'Projects', experience: 'Experience', education: 'Education', contact: 'Contact', main: 'Main', theme: 'Toggle light or dark mode', home: 'Home', menu: { open: 'Open menu', close: 'Close menu' } },
  switchTo: { label: 'ID', aria: 'Ganti ke bahasa Indonesia' },
  stack: { Bahasa: 'Languages', Peta: 'Maps' },
  tech: 'Technologies',
  project: {
    title: 'Projects',
    description: 'From internal company systems to public websites. Click any of them to see the details.',
    others: 'Other projects',
    detail: 'View details',
    visit: 'Visit website',
    code: 'View code',
    about: 'About the project',
    gallery: 'More screens',
    next: 'Next project',
    back: 'Back to all projects',
    zoomIn: 'Enlarge image',
    zoomOut: 'Shrink image',
  },
  experience: {
    title: 'Experience',
    description: 'My work as a programmer and web developer, starting with the most recent.',
    present: 'Present',
  },
  education: { title: 'Education\nand certification', description: 'Academic background, a research publication, and professional certification.' },
  contact: { title: 'Let’s talk', description: 'Have a project, a job opening, or just a question? Send me an email.', top: 'Back to top' },
};

const texts = { id, en };
export const useTexts = (lang: Lang) => texts[lang];
/** Dipakai getStaticPaths: bahasa Indonesia di alamat utama, Inggris di /en/. */
export const langPaths: { param: string | undefined; lang: Lang }[] = [
  { param: undefined, lang: 'id' },
  { param: 'en', lang: 'en' },
];
