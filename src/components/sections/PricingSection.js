'use client'

import { track } from '@vercel/analytics'
import { buildMailtoUrl, packages, pricingGuidelines } from '@/lib/siteConfig'

export default function PricingSection() {
  const primaryPrices = pricingGuidelines.slice(0, 6)
  const consultationPrices = pricingGuidelines.slice(6)

  const packageInquiryUrl = (item) => buildMailtoUrl(
    item.inquiryCode ? `${item.inquiryCode}: ${item.name}` : `Consulta: ${item.name}`,
    [
      `Hola, me interesa ${item.name}.`,
      '',
      'Fecha o rango de fechas:',
      'Cantidad de personas:',
      '',
      '¿Me pueden indicar la disponibilidad y las tarifas?'
    ].join('\n')
  )

  return (
    <section id="tarifas" className="scroll-mt-20 bg-[#10151e] px-4 py-20 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_420px] lg:items-end">
          <div>
            <p className="text-sm font-black tracking-[0.22em] text-sky-200">
              Precios y paquetes
            </p>
            <h2 className="mt-4 text-balance text-4xl font-black leading-tight sm:text-5xl">
              Valor premium, precios claros y sin sorpresas.
            </h2>
          </div>
          <p className="text-lg leading-8 text-white/70">
            La experiencia se presenta como aventura local guiada: grupos pequeños, preparación, seguridad y acceso a lugares que no se sienten como una parada masiva.
          </p>
        </div>

        <div className="mb-12 grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {primaryPrices.map((item) => (
              <div key={item.label} className="rounded-[1.25rem] border border-white/10 bg-white/10 p-6">
                <p className="text-xs font-black tracking-[0.18em] text-white/50">{item.label}</p>
                <p className="mt-3 text-4xl font-black text-sky-200">{item.value}</p>
                <p className="mt-3 text-sm leading-6 text-white/70">{item.detail}</p>
              </div>
            ))}
          </div>

          <aside className="rounded-[1.25rem] border border-sky-200/20 bg-sky-200 p-6 text-[#10151e]">
            <p className="text-xs font-black tracking-[0.18em] text-slate-900/70">
              Se confirma por correo
            </p>
            <h3 className="mt-3 text-2xl font-black">Opciones especiales sin confusión.</h3>
            <div className="mt-6 space-y-4">
              {consultationPrices.map((item) => (
                <div key={item.label} className="border-t border-slate-950/15 pt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-black">{item.label}</p>
                    <p className="font-black text-slate-900">{item.value}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-950/70">{item.detail}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="mb-6">
          <p className="text-sm font-black tracking-[0.22em] text-sky-200">
            Experiencias combinadas
          </p>
          <h3 className="mt-3 text-3xl font-black">Más opciones en Miravalles.</h3>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {packages.filter((item) => !item.inquiryCode).map((item) => (
            <article key={item.name} className="rounded-[1.25rem] bg-[#f5f8fc] p-6 text-[#121824] shadow-2xl flex flex-col">
              <p className="text-xs font-black tracking-[0.18em] text-sky-700">{item.bestFor}</p>
              <h4 className="mt-3 text-2xl font-black">{item.name}</h4>
              <p className="mt-3 text-2xl font-black text-slate-800">{item.availability || item.price}</p>
              <p className="mt-4 text-sm leading-7 text-gray-700">{item.detail}</p>
              {item.note && <p className="mt-3 text-sm leading-6 text-gray-700">{item.note}</p>}
              <div className="mt-auto pt-6">
                <a
                  href={packageInquiryUrl(item)}
                  onClick={() => track('package_email_click', { package: item.name })}
                  className="block w-full rounded-full bg-[#10151e] px-4 py-3 text-center font-black text-white transition hover:bg-slate-900"
                >
                  Consultar disponibilidad por correo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
