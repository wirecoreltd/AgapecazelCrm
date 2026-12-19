import { Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import RegisterSW from './RegisterSW'

const ui = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-ui', display: 'swap' })
const data = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-data', display: 'swap' })

export const metadata = {
  title: 'CRM Agapecazel',
  applicationName: 'CRM Agapecazel',
  icons: {
    icon: [{ url: '/icons/favicon-32.png', sizes: '32x32', type: 'image/png' }, { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: { capable: true, title: 'Agapecazel', statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
}
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0f2a5e' }

export default function Layout({ children }) {
  return (
    <html lang="fr" className={`${ui.variable} ${data.variable}`}>
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  )
}
