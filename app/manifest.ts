import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Devendra Gangurde – Portfolio',
    short_name: 'Devendra G.',
    description: 'Portfolio of Devendra Gangurde – Business Analyst, AI & Process Automation. Includes BLOO, an AI assistant.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#05070a',
    theme_color: '#05070a',
    categories: ['business', 'productivity'],
    icons: [
      { src: '/icon.png', sizes: '500x500', type: 'image/png', purpose: 'any' },
      { src: '/icon.png', sizes: '500x500', type: 'image/png', purpose: 'maskable' },
      { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    shortcuts: [
      { name: 'Ask BLOO (AI)', url: '/?jack=1', description: 'Chat with the AI assistant' },
      { name: 'My Corner', url: '/corner' },
      { name: 'Admin', url: '/admin' },
    ],
  };
}
