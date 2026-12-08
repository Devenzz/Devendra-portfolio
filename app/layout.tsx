import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@fontsource/mukta/devanagari-400.css';
import '@fontsource/mukta/devanagari-600.css';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { SITE_URL } from '@/lib/format';

const poppins = localFont({
  src: [
    { path: '../public/fonts/poppins-latin-400-normal.woff2', weight: '400' },
    { path: '../public/fonts/poppins-latin-500-normal.woff2', weight: '500' },
    { path: '../public/fonts/poppins-latin-600-normal.woff2', weight: '600' },
    { path: '../public/fonts/poppins-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});
const vibes = localFont({ src: '../public/fonts/great-vibes-latin-400-normal.woff2', variable: '--font-vibes', display: 'swap' });

const DESCRIPTION =
  'Portfolio of Devendra Gangurde – Business Analyst specialising in AI automation and process automation at RGK Group of Industries. Python, SQL, Power BI, Generative AI, projects, experience, and an AI assistant that answers anything about him.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Devendra Gangurde | Business Analyst – AI & Process Automation', template: '%s | Devendra Gangurde' },
  description: DESCRIPTION,
  applicationName: 'Devendra Gangurde',
  authors: [{ name: 'Devendra Gangurde', url: SITE_URL }],
  keywords: [
    'Devendra Gangurde', 'Devendra Gangurde portfolio', 'Devendra Gangurde Business Analyst', 'Devendra Gangurde Data Analyst',
    'Devendra Gangurde RGK Group', 'Devendra Gangurde Nashik', 'AI process automation', 'NL2SQL', 'Devenzz',
  ],
  alternates: { canonical: '/' },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'BhqZmXhWfMvs7S6QfPHiu5gdq-dhD2ma8eAbqQ9OVBo' },
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  manifest: '/manifest.webmanifest',
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/icon.png' }], apple: '/icon.png' },
  appleWebApp: { capable: true, title: 'Devendra G.', statusBarStyle: 'black-translucent' },
  openGraph: {
    type: 'profile', siteName: 'Devendra Gangurde', url: SITE_URL, locale: 'en_IN',
    title: 'Devendra Gangurde | Business Analyst – AI & Process Automation',
    description: 'Business Analyst automating manual work with AI. Ask my AI assistant anything about me.',
    firstName: 'Devendra', lastName: 'Gangurde',
  },
  twitter: { card: 'summary_large_image', title: 'Devendra Gangurde | Business Analyst – AI & Process Automation', description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: '#05070a', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Devendra Gangurde',
      url: SITE_URL,
      jobTitle: 'Business Analyst – AI & Process Automation',
      worksFor: { '@type': 'Organization', name: 'RGK Group of Industries' },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'Matoshri College of Engineering & Research Centre, Nashik' },
        { '@type': 'CollegeOrUniversity', name: 'K.K. Wagh College, Nashik' },
      ],
      address: { '@type': 'PostalAddress', addressLocality: 'Rajkot', addressCountry: 'IN' },
      email: 'mailto:devgangurdevvvv@gmail.com',
      knowsAbout: ['Business Analysis', 'AI Automation', 'Process Automation', 'Python', 'SQL', 'Power BI', 'Generative AI', 'Machine Learning', 'NL2SQL'],
      sameAs: ['https://www.linkedin.com/in/devendra-gangurde-43620a262/', 'https://github.com/Devenzz', 'https://www.instagram.com/x_devenz'],
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: 'Devendra Gangurde', publisher: { '@id': `${SITE_URL}/#person` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${vibes.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
