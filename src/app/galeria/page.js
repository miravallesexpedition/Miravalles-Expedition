import Link from 'next/link'
import PochotesGallery from '@/components/sections/PochotesGallery'

export const metadata = {
  title: 'Galería de Pochotes Lodge',
  description: 'Fotos reales de la cabaña y el jardín de Pochotes Lodge en Fortuna de Bagaces.',
  alternates: { canonical: '/galeria' }
}

export default function Gallery() {
  return (
    <main id="contenido-principal" className="min-h-screen bg-[#eff4f9] py-16 text-[#121824]">
      <div className="section-shell">
        <Link href="/#escapadas" className="text-sm font-bold text-[#14506a] underline underline-offset-4">Volver a las escapadas</Link>
        <h1 className="mt-6 text-5xl font-extrabold tracking-tight">Galería de <em className="editorial-accent text-[#14506a]">Pochotes Lodge</em></h1>
        <p className="mt-4 text-[#354958]">Fortuna de Bagaces, Guanacaste</p>
        <PochotesGallery />
      </div>
    </main>
  )
}
