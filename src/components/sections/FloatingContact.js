'use client'

import { track } from '@vercel/analytics'
import { buildWhatsAppUrl } from '@/lib/siteConfig'

export default function FloatingContact() {
  const handleWhatsAppClick = () => {
    track('floating_whatsapp_click')
    const message = 'Hola, quiero información para consultar por una escapada con Miravalles Expedition.'
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  const handleReserveClick = () => {
    track('floating_reserve_click')
    window.location.hash = 'escapadas'
  }

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 grid grid-cols-2 gap-2 rounded-full border border-white/25 bg-[#111824]/92 p-2 shadow-2xl shadow-black/30 backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-auto sm:min-w-[320px] lg:hidden">
      <button
        type="button"
        onClick={handleReserveClick}
        className="rounded-full bg-sky-300 px-4 py-3 text-sm font-black text-[#10151e] transition hover:-translate-y-0.5 hover:bg-sky-200"
        aria-label="Ver escapadas disponibles"
      >
        Escapadas
      </button>
      <button
        type="button"
        onClick={handleWhatsAppClick}
        className="rounded-full bg-[#166181] px-4 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#104d68]"
        aria-label="Contactar por WhatsApp"
      >
        WhatsApp
      </button>
    </div>
  )
}
