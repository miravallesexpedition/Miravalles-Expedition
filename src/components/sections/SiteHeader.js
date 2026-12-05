'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { track } from '@vercel/analytics'
import { buildWhatsAppUrl, tourImages } from '@/lib/siteConfig'

const navItems = [
  { label: 'Escapadas', href: '/#escapadas' },
  { label: 'Galería', href: '/galeria' },
  { label: 'Preguntas', href: '/#preguntas' }
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  const handleWhatsApp = () => {
    track('header_whatsapp_click')
    window.open(buildWhatsAppUrl('Hola, quiero reservar una experiencia con Miravalles Expedition.'), '_blank', 'noopener,noreferrer')
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#111824]/80 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Inicio Miravalles Expedition">
          <Image
            src={tourImages.logo}
            alt="Miravalles Expedition"
            width={48}
            height={48}
            className="h-12 w-12 rounded bg-white object-contain p-1"
            priority
          />
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight">Miravalles</p>
            <p className="text-xs tracking-[0.09em] text-sky-200">Expedition</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-white/80 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-sky-200">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={handleWhatsApp}
            className="rounded-full border border-white/20 px-5 py-2 text-sm font-bold text-white transition hover:bg-white/10"
          >
            WhatsApp
          </button>
          <button
            onClick={() => { window.location.hash = 'escapadas' }}
            className="rounded-full bg-sky-300 px-5 py-2 text-sm font-bold text-[#10151e] transition hover:bg-sky-200"
          >
            Ver escapadas
          </button>
        </div>

        <button
          onClick={() => setOpen((value) => !value)}
          className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          Menú
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-[#111824] px-4 py-4 lg:hidden">
          <div className="grid gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg bg-white/5 px-4 py-3 font-semibold text-white"
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setOpen(false)
                window.location.hash = 'escapadas'
              }}
              className="rounded-lg bg-sky-300 px-4 py-3 font-bold text-[#10151e]"
            >
              Ver escapadas
            </button>
            <button
              onClick={handleWhatsApp}
              className="rounded-lg border border-white/20 px-4 py-3 font-bold text-white"
            >
              WhatsApp
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
