import type { Lang } from '@/i18n';

/** Link internal yang tetap benar saat web ada di subfolder (username.github.io/repo). */
export const href = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

/** Link ke halaman dalam bahasa tertentu. Untuk file di public/ pakai href. */
export const page = (lang: Lang, path = '') => href(lang === 'en' ? `en/${path}` : path);
