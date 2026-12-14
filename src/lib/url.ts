/** Link internal yang tetap benar saat web ada di subfolder (username.github.io/repo). */
export const href = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
