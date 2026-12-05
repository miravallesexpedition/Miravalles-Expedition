'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { track } from '@vercel/analytics'
import { tourImages } from '@/lib/siteConfig'

const scenes = [
  { id: 'agua', name: 'Agua', image: tourImages.hero, hint: 'Cataratas y ríos', index: '01' },
  { id: 'bosque', name: 'Bosque', image: tourImages.forestTrail, hint: 'Senderos y naturaleza', index: '02' },
  { id: 'volcan', name: 'Volcán', image: tourImages.volcano, hint: 'Paisajes de Miravalles', index: '03' }
]

const contours = Array.from({ length: 8 }, (_, i) => 30 + 18 * i)

export default function HeroSection() {
  const heroRef = useRef(null)
  const videoRef = useRef(null)
  const [sceneIndex, setSceneIndex] = useState(0)
  const scene = scenes[sceneIndex]
  const [motionAllowed, setMotionAllowed] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setMotionAllowed(!preference.matches && !navigator.connection?.saveData)
    updatePreference()
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (!motionAllowed) return
    const hero = heroRef.current
    if (!hero) return
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const { top, height } = hero.getBoundingClientRect()
        if (-top <= height) hero.style.setProperty('--hero-travel', `${Math.max(0, Math.min(160, -top * 0.27))}px`)
        frame = 0
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      if (frame) window.cancelAnimationFrame(frame)
      hero.style.removeProperty('--hero-travel')
    }
  }, [motionAllowed])

  const toggleMotion = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <section ref={heroRef} className="miravalles-stage relative isolate flex min-h-[86svh] items-end overflow-hidden bg-[#10151e] text-white">
      <div className="miravalles-landscape absolute inset-0 -z-20">
      <Image
        key={scene.id}
        src={scene.image}
        alt=""
        fill
        priority={sceneIndex === 0}
        sizes="100vw"
        className="miravalles-scene object-cover object-center lg:object-[center_60%]"
      />
      {motionAllowed && sceneIndex === 0 && (
        <video
          id="portada-video"
          ref={videoRef}
          src="/videos/miravalles-portada.mp4"
          muted loop autoPlay playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 lg:object-[center_56%] ${playing ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
      </div>
      <svg viewBox="0 0 380 380" aria-hidden="true" className="miravalles-contours pointer-events-none absolute -right-24 top-12 -z-10 h-[450px] w-[450px] text-sky-100 sm:right-4 lg:h-[620px] lg:w-[620px]">
        {contours.map((r, i) => (
          <ellipse key={r} cx={190 + i * 3} cy={190 - i * 4} rx={r * 1.25} ry={r * 0.86} transform="rotate(-31 190 190)" fill="none" stroke="currentColor" strokeWidth="0.55" opacity={0.8 - i * 0.065} />
        ))}
      </svg>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080d16]/95 via-[#080d16]/60 to-[#080d16]/20" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-[#080d16]/90 to-transparent" />

      <div className="section-shell relative grid w-full items-end gap-8 pb-20 pt-28 sm:pb-24 lg:grid-cols-[1fr_280px] lg:gap-12 lg:pt-36">
        <div className="reveal-soft">
        <p className="mb-5 text-sm font-semibold tracking-[0.09em] text-sky-200">
          Fortuna de Bagaces · Guanacaste
        </p>
        <h1 className="miravalles-title max-w-3xl text-[clamp(2.65rem,11vw,5rem)] font-extrabold leading-[0.99] tracking-[-0.058em] sm:text-7xl lg:text-[clamp(5rem,7.6vw,8rem)]">
          <span className="block text-balance">Elegí cómo vivir</span>{' '}<em className="block editorial-accent pt-1 text-sky-100">Miravalles.</em>
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/90 sm:text-xl">
          Quedate en una cabaña en Fortuna de Bagaces y explorá una catarata al día siguiente.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#escapadas" onClick={() => track('hero_escapadas_click')} className="rounded-full bg-sky-300 px-6 py-3 font-bold text-[#10151e] transition hover:bg-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Ver escapadas <span aria-hidden="true">↓</span>
          </a>
          <a href="#preguntas" onClick={() => track('hero_trip_questions_click')} className="rounded-full border border-white/60 bg-[#10151e]/30 px-6 py-3 font-bold text-white transition hover:bg-[#10151e]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Cómo funciona
          </a>
        </div>
        </div>
        <div className="rounded-3xl border border-white/30 bg-[#111824]/80 p-4 text-white backdrop-blur-md sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-bold tracking-[0.08em] text-sky-200">Explorá el paisaje</p>
            <span className="text-xs tabular-nums text-white/80" aria-hidden="true">{scene.index} / 03</span>
          </div>
          <div className="grid grid-cols-3 gap-1" role="group" aria-label="Cambiar el paisaje de la portada">
            {scenes.map((option, index) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={sceneIndex === index}
                className="min-h-11 rounded-full px-2 text-sm font-bold transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200 aria-pressed:bg-sky-200 aria-pressed:text-[#10151e]"
                onClick={() => { if (sceneIndex !== index) { setPlaying(false); setSceneIndex(index); track('hero_landscape_change', { landscape: option.id }) } }}
              >
                {option.name}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-white/85" aria-live="polite">{scene.hint}</p>
        </div>
      </div>
      {motionAllowed && sceneIndex === 0 && (
        <button type="button" aria-controls="portada-video" onClick={toggleMotion} className="absolute bottom-5 right-4 rounded-full border border-white/60 bg-[#10151e]/85 px-4 py-2 text-xs font-semibold text-white hover:bg-[#10151e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:right-7">
          {playing ? 'Pausar video' : 'Reproducir video'}
        </button>
      )}
    </section>
  )
}
