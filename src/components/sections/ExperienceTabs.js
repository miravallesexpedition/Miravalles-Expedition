'use client'

import { useEffect, useState } from 'react'

const experiences = [
  { id: 'santa-maria', name: 'Santa María', type: 'Caminata de naturaleza · Un día', detail: 'Bosque y manantiales volcánicos en el Parque Nacional Rincón de la Vieja. Aproximadamente 6 km ida y vuelta desde la Casona, con cruces de río. No se permite bañarse en los manantiales.', access: 'Entrá por el sector Santa María, no por Las Pailas. La ruta que describe el ACG pasa por barrio La Victoria, Liberia; el tramo final es de lastre.', source: 'https://www.acguanacaste.ac.cr/turismo/sector-santa-maria', link: 'Mapa e indicaciones del ACG' },
  { id: 'aviturismo-palo-verde', name: 'Aviturismo en Palo Verde', type: 'Avistamiento guiado de aves · A pie', detail: 'Recorrido propuesto por la laguna y el sendero La Jacana, según las condiciones del día. Duración estimada de 2 a 3 horas, para grupos de 4 a 6. Incluye guiado y entrada al parque.', access: 'Llegá por el acceso terrestre desde Bagaces, por el camino de lastre al sur. El punto de encuentro con el guía se confirmará antes de la salida. No vayas a Ortega para esta actividad.', source: 'https://www.sinac.go.cr/ES/ac/acat/pnpv/Paginas/comollegar.aspx', link: 'Acceso terrestre según SINAC' },
  { id: 'palo-verde-en-bote', name: 'Palo Verde en bote', type: 'Paseo en bote · Río Tempisque', detail: 'Paseo para observar aves y fauna de los humedales del Tempisque. Recorrido final e inclusiones por confirmar.', access: 'El operador indica su oficina en Ortega como punto de reunión. No es el acceso terrestre al parque por Bagaces; el punto final de salida está por confirmar.', source: 'https://paloverdeboattours.com/tour/palo-verde-boat-tours/', link: 'Ver el punto de reunión del operador' },
  { id: 'cuilpilapan', name: 'Cuilpilapán', type: 'Caminata con puente colgante y catarata', detail: 'Aventura Esencial en las faldas del volcán Miravalles. Podés planearla como actividad de día o con una noche en Pochotes Lodge.', access: 'La caminata empieza en las instalaciones de Cuilpilapan, en Fortuna de Bagaces. No es el acceso a Pochotes Lodge; el punto de llegada de la actividad se confirma por separado.', source: 'https://cuilpilapan.com/es/contact/', link: 'Ubicación y contacto del operador' },
  { id: 'llanos-del-cortes', name: 'Llanos del Cortés', type: 'Visita autoguiada · Un día', detail: 'Catarata en Bagaces. Visitá por tu cuenta o combiná la actividad con una noche en Pochotes Lodge.', access: 'Usá el acceso al proyecto de la Municipalidad de Bagaces y su ubicación oficial.', source: 'https://linktr.ee/CatarataLlanosdelCortes', link: 'Ubicación oficial de la catarata', guide: '/blog/llanos-del-cortes' },
  { id: 'rio-celeste', name: 'Río Celeste', type: 'Caminata autoguiada · Un día', detail: 'Visita propuesta al Parque Nacional Volcán Tenorio por tu cuenta, sin guía. Gestionamos la entrada y te enviamos el comprobante oficial por correo una vez emitido; la solicitud de Miravalles no sirve para entrar.', access: 'Dirigite a la entrada oficial en El Pilón, donde está la administración del Parque Nacional Volcán Tenorio. No uses como destino una poza ni la catarata.', source: 'https://es.visitcostarica.com/where-to-go/protected-areas/tenorio-volcano-national-park', link: 'Indicaciones del ICT para El Pilón' }
]

export default function ExperienceTabs() {
  const [id, select] = useState(experiences[0].id)
  useEffect(() => {
    function fromHash() {
      const hash = window.location.hash.slice(1)
      if (experiences.some((item) => item.id === hash)) {
        select(hash)
        requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
      }
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])
  const current = experiences.find((item) => item.id === id)
  return (
    <section id="experiencias" aria-labelledby="experiencias-titulo" className="mt-12 max-w-4xl scroll-mt-24">
      <p className="text-xs font-bold tracking-wider text-[#385a6e]">Experiencias de un día</p>
      <h3 id="experiencias-titulo" className="mt-2 text-3xl font-extrabold tracking-tight">Elegí cómo querés explorar</h3>
      <p className="mt-3 max-w-2xl text-[#354958]">Entrá a cada experiencia para ver de qué se trata y cómo llegar. No incluye transporte ni comidas.</p>
      <nav aria-label="Elegir experiencia" className="mt-5 flex flex-wrap gap-2">
        {experiences.map((item) => (
          <button type="button" key={item.id} aria-controls="detalle-experiencia" aria-pressed={id === item.id}
            onClick={() => select(item.id)}
            className={`min-h-11 rounded-full border px-4 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14506a] ${id === item.id ? 'border-[#14506a] bg-[#14506a] text-white' : 'border-[#d6e0ea] bg-white text-[#14506a]'}`}>
            {item.name}
          </button>
        ))}
      </nav>
      <div id="detalle-experiencia" className="mt-4">
        <article id={current.id} aria-labelledby="titulo-ficha" className="scroll-mt-24 rounded-3xl border border-[#d6e0ea] bg-white p-5 sm:p-8">
          <p className="text-sm font-semibold text-[#385a6e]">{current.type}</p>
          <h4 id="titulo-ficha" className="mt-2 text-2xl font-bold tracking-tight">{current.name}</h4>
          <p className="mt-3 max-w-2xl leading-7 text-[#354958]">{current.detail}</p>
          <div className="mt-5 rounded-2xl bg-[#eff4f9] p-4 text-sm leading-6 text-[#354958]">
            <h5 className="font-bold text-[#111a27]">Cómo llegar</h5>
            <p className="mt-2">{current.access}</p>
            <a className="mt-2 inline-block font-semibold text-[#14506a] underline underline-offset-2" href={current.source}>{current.link}</a>
            <p className="mt-2">Waze y Google Maps: pendientes de validar el punto exacto.</p>
          </div>
          {current.guide && <a href={current.guide} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#14506a] px-4 text-sm font-semibold text-white">Leer la guía de la visita</a>}
          <p className="mt-5 text-sm font-semibold text-[#385a6e]">En preparación · Precio final y cupo por confirmar</p>
        </article>
      </div>
    </section>
  )
}
