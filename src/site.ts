// Data diri yang sama di semua bahasa. Teks yang diterjemahkan (intro, file CV, pendidikan) ada di i18n.ts.
export const site = {
  name: 'Rafi Ahmad Khairan',
  role: 'Full-stack Web Developer',
  email: 'rafikhairan2632@gmail.com',
  // Nama akun di pojok kartu lanyard
  handle: '@rafikhairan',
  // Tampil sebagai ikon di hero. Link yang url-nya kosong tidak ditampilkan.
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rafi-ahmad-khairan' },
    { label: 'GitHub', url: 'https://github.com/rafikhairan' },
  ].filter((link) => link.url),
  // Foto tanpa latar (PNG atau WebP transparan) untuk kartu lanyard, di folder public/. Kosong = pakai inisial.
  photo: 'foto-kartu.webp',
};
