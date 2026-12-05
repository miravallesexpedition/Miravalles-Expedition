import Link from 'next/link'
import { buildContactUrl } from '@/lib/siteConfig'

export const metadata = {
  title: 'Página no encontrada',
  robots: {
    index: false,
    follow: false
  }
}

export default function NotFoundPage() {
  return (
    <main id="contenido-principal" className="min-h-screen bg-[#10151e] px-4 py-16 text-white">
      <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center text-center">
        <p className="text-sm font-black tracking-[0.22em] text-sky-200">
          Miravalles Expedition
        </p>
        <h1 className="mt-5 text-balance text-5xl font-black leading-tight sm:text-6xl">
          Esta ruta no está disponible.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">
          Puede que el enlace haya cambiado. Podés volver a ver las escapadas disponibles o escribirnos si necesitás ayuda.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/#escapadas"
            className="rounded-full bg-sky-300 px-7 py-4 font-black text-[#10151e] hover:bg-sky-200"
          >
            Ver escapadas
          </Link>
          <a
            href={buildContactUrl('Hola, necesito ayuda para encontrar una escapada en Miravalles Expedition.')}
            className="rounded-full border border-white/25 px-7 py-4 font-black text-white hover:bg-white/10"
          >
            Correo
          </a>
        </div>
      </section>
    </main>
  )
}
