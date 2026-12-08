export const formatPostDate = (ms: number) =>
  new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const postImageUrl = (id: string) => `/api/img/postImages/${encodeURIComponent(id)}/data`;

export const toExternalUrl = (url?: string) => {
  const u = (url ?? '').trim();
  if (!u) return '';
  return /^(https?:|mailto:|tel:)/i.test(u) ? u : `https://${u}`;
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://devendra-gangurde.vercel.app';
export const RESUME_URL = '/Devendra_Gangurde_Resume.pdf';
export const OWNER = { first: 'Devendra', last: 'Gangurde', full: 'Devendra Gangurde', initials: 'DG' };

export const CONTACT = {
  email: 'devgangurdevvvv@gmail.com',
  phone: '+918975159127',
  phoneDisplay: '+91 89751 59127',
  linkedin: 'https://www.linkedin.com/in/devendra-gangurde-43620a262/',
  linkedinHandle: 'devendra-gangurde',
  github: 'https://github.com/Devenzz',
  githubHandle: 'Devenzz',
  whatsapp: 'https://wa.me/918975159127',
  location: 'Rajkot, India',
  // Contact form: create a free form at formspree.io and set NEXT_PUBLIC_FORMSPREE_ID. Without it the form opens the visitor's email app.
  formspree: process.env.NEXT_PUBLIC_FORMSPREE_ID ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}` : '',
};

/** Brand colours like #150458 vanish on a dark page; lift very dark ones so icons stay visible. */
export const readableColor = (hex: string) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex ?? '');
  if (!m) return '#5eead4';
  const n = parseInt(m[1], 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255];
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  if (lum >= 0.35) return `#${m[1]}`;
  const mix = (c: number) => Math.round(c + (255 - c) * 0.55);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
};
