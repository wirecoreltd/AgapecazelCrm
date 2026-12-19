/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // le service worker ne doit jamais rester en cache, sinon les mises à jour n'arrivent pas
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
    ]
  },
}

export default nextConfig
