// Manifest PWA : servi sur /manifest.webmanifest et lié automatiquement par Next.js
export default function manifest() {
  return {
    id: '/',
    name: 'CRM Agapecazel',
    short_name: 'Agapecazel',
    description: 'CRM Agapecazel',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#0f2a5e',
    theme_color: '#0f2a5e',
    lang: 'fr',
    categories: ['business', 'productivity'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
