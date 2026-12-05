import Image from 'next/image'

const pictures = [
  {
    file: 'cabana-frente.webp',
    title: 'La cabaña',
    alt: 'Fachada de madera de la cabaña triangular de Pochotes Lodge, con sillas en el jardín',
    framing: 'object-top'
  },
  {
    file: 'cabana-luz-de-tarde.webp',
    title: 'Luz de tarde',
    alt: 'Cabaña de Pochotes Lodge bajo los árboles, iluminada por el sol de la tarde',
    framing: 'object-[center_56%]'
  },
  {
    file: 'cabana-y-jardin-desde-el-aire.webp',
    title: 'El jardín desde el aire',
    alt: 'Vista aérea del jardín y la cabaña de Pochotes Lodge, rodeados de árboles',
    framing: 'object-[center_54%]'
  }
]

export default function PochotesGallery() {
  return (
    <div className="mt-8 sm:mt-10">
      <div className="mb-5 rounded-3xl border border-[#d6e0ea] bg-white p-5 sm:mb-6 sm:p-7">
        <h3 className="text-xl font-bold tracking-tight text-[#111a27] sm:text-2xl">Tu cabaña en Fortuna de Bagaces</h3>
        <p className="mt-2 max-w-2xl leading-7 text-[#354958]">Pochotes Lodge es una cabaña bien equipada para descansar después de explorar Miravalles.</p>
        <dl className="mt-5 grid gap-x-6 gap-y-4 border-t border-[#d6e0ea] pt-4 sm:grid-cols-2 lg:grid-cols-4">
          <div><dt className="text-sm font-bold text-[#14506a]">Capacidad</dt><dd className="mt-1 text-sm text-[#354958]">Hasta 4 personas</dd></div>
          <div><dt className="text-sm font-bold text-[#14506a]">Para dormir</dt><dd className="mt-1 text-sm text-[#354958]">Una cama matrimonial y un sofá cama</dd></div>
          <div><dt className="text-sm font-bold text-[#14506a]">Comodidades</dt><dd className="mt-1 text-sm text-[#354958]">Aire acondicionado y parqueo</dd></div>
          <div><dt className="text-sm font-bold text-[#14506a]">Mascotas</dt><dd className="mt-1 text-sm text-[#354958]">Se admiten mascotas (pet-friendly)</dd></div>
        </dl>
      </div>
      <h3 className="sr-only">Fotos de Pochotes Lodge</h3>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[235px_235px]">
        {pictures.map((picture, index) => (
          <figure
            key={picture.file}
            className={`group relative isolate overflow-hidden rounded-2xl bg-[#172c3d] ${index === 0
              ? 'col-span-2 aspect-square sm:aspect-[16/10] lg:col-span-1 lg:row-span-2 lg:aspect-auto'
              : 'aspect-[5/4] lg:aspect-auto'}`}
          >
            <Image
              src={`/images/pochotes/${picture.file}`}
              alt={picture.alt}
              fill
              loading="lazy"
              sizes={index === 0 ? '(min-width: 1200px) 600px, (min-width: 1024px) 51vw, 100vw' : '(min-width: 1200px) 530px, 47vw'}
              className={`object-cover ${picture.framing} motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]`}
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080d16]/90 via-[#080d16]/45 to-transparent px-3 pb-3 pt-8 text-xs font-bold leading-4 text-white sm:px-5 sm:pb-4 sm:text-sm">
              {picture.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
