import { Analytics } from '@vercel/analytics/next'
import StructuredData from '@/components/StructuredData'
import { business, tourImages } from '@/lib/siteConfig'
import './globals.css'

export const metadata = {
  metadataBase: new URL('https://miravallesexpedition.com'),
  applicationName: 'Miravalles Expedition',
  creator: 'Miravalles Expedition',
  publisher: 'Miravalles Expedition',
  category: 'travel',
  referrer: 'origin-when-cross-origin',
  manifest: '/manifest.webmanifest',
  title: {
    default: 'Miravalles Expedition | Escapadas en Fortuna de Bagaces',
    template: '%s | Miravalles Expedition'
  },
  description:
    'Escapadas con hospedaje en Pochotes Lodge y actividades cerca del volcán Miravalles. Consultá fechas para una caminata con catarata.',
  keywords: ['Miravalles', 'Pochotes Lodge', 'Fortuna de Bagaces', 'escapadas en Guanacaste'],
  openGraph: {
    title: 'Miravalles Expedition',
    description:
      'Hospedaje en Pochotes Lodge y actividades cerca de Miravalles, en Fortuna de Bagaces.',
    url: 'https://miravallesexpedition.com',
    siteName: business.name,
    locale: 'es_CR',
    type: 'website',
    images: [
      {
        url: tourImages.hero,
        width: 2200,
        height: 1467,
        alt: 'Catarata y poza natural en Miravalles, Costa Rica'
      },
      {
        url: tourImages.logo,
        width: 1254,
        height: 1254,
        alt: 'Logo de Miravalles Expedition'
      }
    ]
  },
  alternates: {
    canonical: '/'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Miravalles Expedition',
    description:
      'Escapadas con hospedaje y actividades en Fortuna de Bagaces, Guanacaste.',
    images: [tourImages.hero]
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon.png', sizes: '512x512', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="font-sans">
        <StructuredData />
        <a href="#contenido-principal" className="skip-link">
          Saltar al contenido
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
