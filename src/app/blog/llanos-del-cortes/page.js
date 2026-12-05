import Link from 'next/link'
import { buildWhatsAppUrl, socialLinks } from '@/lib/siteConfig'

export const metadata = {
  title: 'Catarata Llanos del Cortés: cómo llegar y qué llevar',
  description: 'Guía para visitar la Catarata Llanos del Cortés en Bagaces: acceso, horarios, servicios y opciones para combinar la visita con Pochotes Lodge.',

}

const place = 'https://linktr.ee/CatarataLlanosdelCortes'
const services = ['Parqueo', 'Baños', 'Duchas', 'Vestidores', 'Seguridad', 'Guardavidas']

function DetalleFoto({ tipo }) {
  const fotos = {
    acceso: { src: '/images/llanos-parqueo.jpg', alt: 'Vista amplia del estacionamiento de Llanos del Cortés con vehículos al fondo' },
    sendero: { src: '/images/llanos-sendero.jpg', alt: 'Tramo de bajada hacia la catarata con pasamanos de madera entre los árboles' },
    banos: { src: '/images/llanos-banos.webp', alt: 'Lavamanos y entradas a los servicios sanitarios de la catarata' },
  }
  const foto = fotos[tipo]
  if (!foto) return null
  return <img src={foto.src} alt={foto.alt} width="900" height="600" loading="lazy" className="block h-auto w-full" />
}

export default function LlanosGuide() {
  return (
    <main className="min-h-screen bg-[#f2f7fa] text-[#102331]">
      <article className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
        <Link href="/#llanos-del-cortes" className="inline-block py-2 text-sm font-semibold text-[#14506a] underline">Volver a las experiencias</Link>
        <header className="mt-5 rounded-3xl bg-[#0c2b39] px-6 py-12 text-white sm:px-12">
          <p className="text-sm font-semibold tracking-wider text-[#abdeed]">Guía de viaje · Bagaces, Guanacaste</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Catarata Llanos del Cortés</h1>
          <p className="mt-5 max-w-xl text-lg leading-7 text-[#e0eef3]">Una visita por tu cuenta para disfrutar de la catarata y conocer un rincón de Bagaces. Podés planearla como paseo de un día o como parte de una escapada con hospedaje.</p>
        </header>
        <figure className="mt-6 overflow-hidden rounded-3xl bg-white">
          <img src="/images/llanos-portada.webp" alt="Cortina de agua de la catarata Llanos del Cortés sobre la poza, rodeada de bosque" width="1150" height="767" className="block h-auto w-full" />
          <figcaption className="px-5 py-3 text-sm text-[#415a67]">Foto: Proyecto Ecoturístico Catarata Llanos del Cortés, Municipalidad de Bagaces.</figcaption>
        </figure>
        <div className="mt-8 space-y-8">
          <section className="rounded-3xl bg-white p-5 sm:p-8" aria-labelledby="llegada-llanos">
            <h2 id="llegada-llanos" className="text-2xl font-bold">Cómo llegar</h2>
            <p className="mt-3 leading-7">Tomá el desvío hacia Llanos del Cortés desde la Ruta 1 y buscá el acceso del proyecto municipal en Bagaces. Usá la ubicación que comparte la catarata y seguí la señalización hasta el parqueo.</p>
            <a href={place} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#14506a] px-5 font-semibold text-white">Ver ubicación oficial y enlace a Waze</a>
          </section>
          <section id="recorrido" className="scroll-mt-8 rounded-3xl bg-[#0c2b39] p-5 text-white sm:p-8" aria-labelledby="recorrido-llanos">
            <p className="text-sm font-semibold tracking-wide text-[#abdeed]">De la entrada a la catarata</p>
            <h2 id="recorrido-llanos" className="mt-2 text-3xl font-bold">Tu visita, paso a paso</h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ['Desde la Ruta 1', 'Tomá el desvío hacia Llanos del Cortés y seguí la señalización del proyecto municipal.'],
                ['Ingreso y parqueo', 'Entrá por el acceso oficial. En recepción o control de ingreso, consultá al personal cómo validar tu entrada y dónde parquear.'],
                ['Sendero y gradas', 'Buscá el acceso peatonal señalizado. El tramo de bajada tiene gradas; al regresar toca subirlas.'],
                ['Catarata y poza', 'Disfrutá la vista desde las zonas permitidas. Consultá al personal antes de entrar al agua.'],
              ].map(([title, detail], i) => (
                <li key={title} className="flex gap-3 rounded-2xl bg-white/10 p-4">
                  <span className="shrink-0 rounded-full bg-[#abdeed] px-3 py-1 text-sm font-bold text-[#0c2b39]">{i+1}</span>
                  <div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-[#e0eef3]">{detail}</p></div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm leading-6 text-[#e0eef3]">Esquema orientativo, no a escala. No muestra distancias ni ramales. Seguí solo los tramos habilitados y consultá si necesitás un acceso sin gradas.</p>
          </section>
          <section id="fotos-del-lugar" className="scroll-mt-8 rounded-3xl bg-white p-5 sm:p-8" aria-labelledby="fotos-llanos">
            <h2 id="fotos-llanos" className="text-2xl font-bold">Lo que vas a encontrar</h2>
            <p className="mt-3 leading-7">No todo es la catarata: conocé el acceso vehicular, cómo es el tramo a pie y los servicios antes de salir.</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {[
                ['Ingreso y parqueo', 'Seguí la señalización del proyecto municipal hasta la entrada.', 'acceso'],
                ['Sendero de acceso', 'Seguí el sendero y las gradas habilitadas. Usá calzado con buena tracción.', 'sendero'],
                ['Baños y servicios', 'El proyecto cuenta con baños, duchas y vestidores.', 'banos'],
              ].map(([title, detail, key]) => (
                <figure key={key} className="overflow-hidden rounded-2xl bg-[#eff5f8]">
                  <DetalleFoto tipo={key} />
                  <figcaption className="p-4"><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-6">{detail}</p></figcaption>
                </figure>
              ))}
            </div>
          </section>
          <section className="rounded-3xl bg-white p-5 sm:p-8" aria-labelledby="horario-llanos">
            <h2 id="horario-llanos" className="text-2xl font-bold">Horario y servicios</h2>
            <p className="mt-3 leading-7"><strong>Desde las 8:00 a. m. · Último ingreso 3:30 p. m.</strong> El proyecto municipal nos indicó que el cierre es a las 4:00 p. m. Llegá con tiempo y revisá los avisos del sitio si hay mal tiempo.</p>
            <p className="mt-3 leading-7">La entrada da acceso a la catarata. El proyecto informa que ofrece:</p>
            <ul className="mt-4 flex flex-wrap gap-2">{services.map((item) => <li key={item} className="rounded-full bg-[#eff5f8] px-4 py-2">{item}</li>)}</ul>
            <p className="mt-4 text-sm leading-6">También cuenta con una póliza de responsabilidad civil, sujeta a las condiciones del operador.</p>
          </section>
          <section className="rounded-3xl bg-white p-5 sm:p-8" aria-labelledby="llevar-llanos">
            <h2 id="llevar-llanos" className="text-2xl font-bold">Qué llevar y qué dejar en casa</h2>
            <p className="mt-3 leading-7">Llevá agua, calzado con buena tracción y una toalla. Respetá las indicaciones de guardavidas y la señalización. No se permiten mascotas, envases de vidrio, parrillas de carbón, fumar ni vapear en la catarata.</p>
          </section>
          <section className="rounded-3xl bg-[#dceff4] p-5 sm:p-8" aria-labelledby="plan-llanos">
            <h2 id="plan-llanos" className="text-2xl font-bold">Un paseo de día o una noche en Pochotes Lodge</h2>
            <p className="mt-3 leading-7">Si ya tenés hospedaje, podés planear solo la visita. Si querés quedarte en la zona, combiná la catarata con una noche en Pochotes Lodge. La visita es autoguiada y llegás por tu cuenta. No incluye comidas ni transporte.</p>
            <p className="mt-4 text-sm font-semibold">La consulta no confirma una reserva. Por WhatsApp te confirmamos disponibilidad, condiciones y el precio total. No se reciben pagos en esta web.</p>
            <div className="mt-5 flex flex-wrap gap-3">{[['Visita sin hospedaje', 'visita autoguiada a Llanos del Cortés, sin hospedaje'], ['Visita + una noche en Pochotes', 'escapada de Llanos del Cortés con una noche en Pochotes Lodge']].map(([label, option]) => <a key={label} href={buildWhatsAppUrl('Hola, quisiera cotizar ' + option + '.\nFecha de visita:\nHora preferida:\nCantidad de personas:')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-[#14506a] px-5 text-sm font-bold text-white">{label} por WhatsApp</a>)}</div>
          </section>
        </div>
        <nav aria-label="Redes de Miravalles Expedition" className="mt-7 flex flex-wrap gap-4">{socialLinks.map(({ id, label, url }) => <a key={id} href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#14506a] underline">{label}</a>)}</nav>
        <footer className="mt-7 text-sm text-[#415a67]">Fuente: <a className="underline" href={place}>Proyecto Ecoturístico de la Municipalidad de Bagaces</a>.</footer>
      </article>
    </main>
  )
}
