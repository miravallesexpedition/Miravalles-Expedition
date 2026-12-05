'use client'

import { useEffect, useRef } from 'react'
import { track } from '@vercel/analytics'
import { buildMailtoUrl, buildWhatsAppUrl, contact } from '@/lib/siteConfig'
import PochotesGallery from './PochotesGallery'


const packages = [{ inquiryCode: 'LLANOS', bestFor: 'Visita autoguiada · Llegás por tu cuenta', name: 'Pochotes Lodge + Llanos del Cortés', detail: 'Una noche en Fortuna de Bagaces y una visita a la catarata. Te confirmamos las fechas, el precio final y las condiciones por WhatsApp.' }]
const dayPlans = { LLANOS: ['Visita autoguiada a Llanos del Cortés y llegada a Pochotes Lodge', 'Mañana libre y salida del alojamiento según el horario confirmado'] }

export default function EscapesSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('escape-card-enter')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.12 })
    section.querySelectorAll('[data-escape-card]').forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="escapadas" aria-labelledby="escapes-title" className="scroll-mt-20 bg-[#eff4f9] py-14 text-[#111a27] sm:py-20">
      <div className="section-shell">
        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.08em] text-[#385a6e]">Hospedaje + actividad</p>
            <h2 id="escapes-title" className="mt-3 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">Escapadas con{' '}<em className="editorial-accent text-[#14506a]">Pochotes Lodge</em></h2>
          </div>
          <p className="max-w-lg pb-1 text-base leading-7 text-[#354958]">Una noche en Fortuna de Bagaces y una visita autoguiada a Llanos del Cortés, sujetas a disponibilidad.</p>
        </div>

        <PochotesGallery />

        <div className="mt-8 max-w-3xl">
          {packages.filter(({ inquiryCode }) => dayPlans[inquiryCode]).map((plan, index) => (
            <article key={plan.inquiryCode} data-escape-card className="escape-card flex flex-col rounded-3xl border border-[#d6e0ea] bg-[#ffffff] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-[#d6e0ea] pb-4">
                <p className="text-xs font-bold tracking-[0.06em] text-[#385a6e]">{plan.bestFor}</p>
                <span className="text-sm font-semibold text-[#385a6e]" aria-hidden="true">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">{plan.name}</h3>
              <p className="mt-3 leading-7 text-[#354958]">{plan.detail}</p>
              <ol className="my-6 space-y-2 rounded-2xl bg-[#e9f3f9] p-4 text-sm leading-6 text-[#25475b]">
                {dayPlans[plan.inquiryCode].map((step, day) => (
                  <li key={step} className="flex gap-3"><span className="shrink-0 font-bold">Día {day + 1}</span><span>{step}</span></li>
                ))}
              </ol>
              <a
                className="mt-auto inline-flex min-h-11 w-fit items-center gap-3 rounded-full bg-[#14506a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#123847] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14506a]"
                href={buildWhatsAppUrl(`Hola, me interesa ${plan.name} (${plan.inquiryCode}).\n\nFechas de viaje:\nCantidad de personas:\n\n¿Me pueden confirmar disponibilidad y tarifas?`)}
                target="_blank" rel="noreferrer"
                aria-label={`Consultar por WhatsApp: ${plan.name}`}
                onClick={() => track('package_whatsapp_click', { package: plan.name })}
              >
                Consultar por WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
        <p className="mt-6 border-l-2 border-[#397b9c] pl-4 text-sm leading-6 text-[#354958]">
          No incluye transporte ni alimentación. Confirmamos disponibilidad, precio final y condiciones por WhatsApp. No se reciben pagos ni se confirman reservas en esta web.
        </p>
        <p className="mt-3 text-sm text-[#354958]">
          ¿Preferís correo? <a className="font-semibold underline underline-offset-2" href={buildMailtoUrl('Consulta sobre escapadas', 'Hola, quiero consultar fechas y tarifas de las escapadas.')}>{contact.email}</a>
        </p>
        <a id="llanos-del-cortes" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#14506a] underline" href="/blog/llanos-del-cortes">Ver la guía de Llanos del Cortés</a>
      </div>
    </section>
  )
}
