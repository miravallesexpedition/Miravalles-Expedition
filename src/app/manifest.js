export default function manifest() {
  return {
    name: 'Miravalles Expedition',
    short_name: 'Miravalles',
    description: 'Escapadas con hospedaje en Pochotes Lodge y actividades en Fortuna de Bagaces.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#10151e',
    theme_color: '#10151e',
    icons: [
      {
        src: '/icon-48.png',
        sizes: '48x48',
        type: 'image/png'
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable'
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable'
      }
    ]
  }
}
