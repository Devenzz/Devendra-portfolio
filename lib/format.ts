export const formatPostDate = (ms: number) =>
  new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const postImageUrl = (id: string) => `/api/img/postImages/${encodeURIComponent(id)}/data`;

export const toExternalUrl = (url?: string) => {
  const u = (url ?? '').trim();
  if (!u) return '';
  return /^(https?:|mailto:|tel:)/i.test(u) ? u : `https://${u}`;
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://devenzportfolio.vercel.app';
export const RESUME_URL = '/Devendra_Gangurde_Resume.pdf';
export const OWNER = { first: 'Devendra', last: 'Gangurde', full: 'Devendra Gangurde', initials: 'DG' };

export const CONTACT = {
  email: 'devgangurdevvvv@gmail.com',
  phone: '+918975159127',
  phoneDisplay: '+91 89751 59127',
  phone2: '+917397946200',
  phone2Display: '+91 73979 46200',
  linkedin: 'https://www.linkedin.com/in/devendra-gangurde-43620a262/',
  linkedinHandle: 'devendra-gangurde',
  github: 'https://github.com/Devenzz',
  instagram: 'https://www.instagram.com/x_devenz',
  instagramHandle: '@x_devenz',
  githubHandle: 'Devenzz',
  whatsapp: 'https://wa.me/918975159127',
  location: 'Pune · Remote / On-site', // fallback when no experience has a location
  // Contact form: messages are emailed through FormSubmit (free, no account). The very first message
  // sends an "Activate" email to the address above; click it once and every later message arrives.
  // Setting NEXT_PUBLIC_FORMSPREE_ID switches to Formspree instead.
  formspree: process.env.NEXT_PUBLIC_FORMSPREE_ID ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}` : '',
  formsubmit: 'https://formsubmit.co/ajax/devgangurdevvvv@gmail.com',
  // Web3Forms access key (web3forms.com, free). It is meant to be public, so it can live here.
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '62286478-b1e3-407d-a06f-390bc0f65218',
};

/** Location shown on the site: the top (first) experience's city, else the fallback above. */
export function currentLocation(experiences: { company?: string; location?: string }[]): string {
  const top = experiences[0];
  if (!top) return CONTACT.location;
  if (top.location?.trim()) return top.location.trim();
  // Older entries keep the city inside the company name, like "RGK Group of Industries - Rajkot · ..."
  const m = top.company?.match(/\s[-–]\s*([^·|,]+)/);
  return m ? m[1].trim() : CONTACT.location;
}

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
