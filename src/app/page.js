import EscapesSection from '@/components/sections/EscapesSection'
import FloatingContact from '@/components/sections/FloatingContact'
import HeroSection from '@/components/sections/HeroSection'
import SiteHeader from '@/components/sections/SiteHeader'
import { buildWhatsAppUrl, contact, socialLinks } from '@/lib/siteConfig'

const questions = [
  ['¿Cómo consulto fechas y tarifas?', 'Elegí una escapada y escribinos con tus fechas y cantidad de personas. Te indicamos disponibilidad y tarifas antes de que reservés.'],
  ['¿Cómo confirmo mi reserva?', 'La solicitud se coordina por WhatsApp. Te confirmamos disponibilidad, precio final y condiciones antes de reservar. La web no cobra ni confirma reservas.'],
  ['¿Se incluye transporte o alimentación?', 'No. Llegás por tu cuenta a Pochotes Lodge y al lugar de la actividad. La alimentación no está incluida.'],
  ['¿Dónde queda Pochotes Lodge?', 'En Fortuna de Bagaces, Guanacaste. Confirmá el punto de llegada y las indicaciones con el hospedaje antes del viaje.']
]

const message = 'Hola, quiero consultar por una escapada de Miravalles Expedition.'

export default function Home() {
  return (
    <main id="contenido-principal" className="bg-[#f5f8fc]">
      <SiteHeader />
      <HeroSection />
      <EscapesSection />
      <section id="preguntas" aria-labelledby="faq-title" className="scroll-mt-20 bg-white py-16 text-[#121824] sm:py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#385a6e]">Antes de viajar</p>
            <h2 id="faq-title" className="mt-3 text-4xl font-extrabold tracking-tight">Preguntas frecuentes</h2>
          </div>
          <div className="divide-y divide-[#d6e0ea] border-y border-[#d6e0ea]">
            {questions.map(([title, answer]) => (
              <details key={title} className="py-4">
                <summary className="cursor-pointer font-bold">{title}</summary>
                <p className="mt-3 leading-7 text-[#354958]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <footer id="contacto" className="scroll-mt-20 bg-[#10151e] px-4 pb-24 pt-16 text-center text-white sm:px-6 lg:pb-16">
        <h2 className="text-3xl font-bold tracking-tight">Hablemos de tu escapada</h2>
        <p className="mx-auto mt-3 max-w-md leading-7 text-white/80">Contanos cuándo querés venir y cuántas personas viajan.</p>
        <a href={buildWhatsAppUrl(message)} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-sky-300 px-6 py-3 font-bold text-[#10151e] hover:bg-sky-200">WhatsApp {contact.phoneDisplay}</a>
        <a className="mx-auto mt-4 block w-fit break-all text-sm text-white/90 underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a>
        <nav aria-label="Redes de Miravalles Expedition" className="mt-6 flex flex-wrap justify-center gap-3">{socialLinks.map(({ id, label, url }) => <a key={id} href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold hover:bg-white/10">{label}</a>)}</nav>
        <p className="mt-10 text-xs text-white/60">© {new Date().getFullYear()} Miravalles Expedition</p>
      </footer>
      <FloatingContact />
    </main>
  )
}
