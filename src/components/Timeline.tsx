'use client'
import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'

// Hauteur fixe de la zone carousel (years + circles)
const CAROUSEL_H = 110  // px
const CIRCLE_SIZE = 32  // px (w-8 h-8)
// La ligne est au centre du cercle, donc à CIRCLE_SIZE/2 du bas
const LINE_BOTTOM = CIRCLE_SIZE / 2  // 16px

interface TimelineItem { year: string; title: string; description: string }

const items: TimelineItem[] = [
  {
    year: '2024',
    title: '1ère Édition',
    description:
      'Décembre 2024 – Mai 2025. La première édition a posé les bases du projet avec plusieurs graphistes bénévoles et quelques structures sociales accompagnées. Des leçons précieuses tirées pour renforcer la suite.',
  },
  {
    year: '2025',
    title: '2ème Édition',
    description:
      "Octobre – Décembre 2025. Une édition plus ambitieuse : + 20 orphelinats soutenus, + 30 graphistes bénévoles mobilisés, + 50 000 personnes touchées et des entreprises partenaires associées à l'initiative.",
  },
  {
    year: '2026',
    title: "L'Horizon",
    description:
      "Internationalisation du mouvement Houty Solid'art. Création d'un label de certification pour les agences créatives solidaires et déploiement dans plusieurs pays d'Afrique de l'Ouest.",
  },
]

/** x en pixels pour centrer l'item i dans le viewport */
const getX = (i: number) => ((1 - i) / items.length) * window.innerWidth

export function Timeline() {
  const [active, setActive]       = useState(0)
  const [prevActive, setPrevActive] = useState(0)
  const contentRef  = useRef<HTMLDivElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)
  const blockingRef = useRef(false)

  // Position initiale sans animation (évite le flash)
  useLayoutEffect(() => {
    gsap.set(trackRef.current, { x: getX(0) })
  }, [])

  // Recalcule la position si la fenêtre est redimensionnée
  useEffect(() => {
    const onResize = () => gsap.set(trackRef.current, { x: getX(active) })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [active])

  // Glisse le track ET anime le contenu
  const goTo = (nextIndex: number) => {
    if (nextIndex === active || blockingRef.current || nextIndex < 0 || nextIndex >= items.length) return
    blockingRef.current = true
    const dir = nextIndex > active ? 1 : -1

    // Slide du carousel
    gsap.to(trackRef.current, {
      x: getX(nextIndex),
      duration: 0.72,
      ease: 'power3.inOut',
    })

    // Fade-out du contenu
    gsap.to(contentRef.current, {
      opacity: 0,
      y: dir * -16,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        setPrevActive(active)
        setActive(nextIndex)
      },
    })
  }

  // Fade-in du contenu après changement d'active
  useEffect(() => {
    const dir = active > prevActive ? 1 : -1
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: dir * 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.42,
        ease: 'power3.out',
        delay: 0.03,
        onComplete: () => { blockingRef.current = false },
      }
    )
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  return (
    <section className='py-20 relative'>

      {/* ── Zone carousel : line + track ─────────────────────────── */}
      <div className='relative mb-14' style={{ height: CAROUSEL_H }}>

        {/*
          Ligne pleine largeur — positionnée en dehors du overflow:hidden.
          Technique breakout : w-screen + left-1/2 -translate-x-1/2
          Alignée au centre des cercles (bottom: LINE_BOTTOM)
        */}
        <div
          className='absolute w-screen left-1/2 -translate-x-1/2 h-px bg-gray-200'
          style={{ bottom: LINE_BOTTOM }}
          aria-hidden
        />

        {/*
          Conteneur qui clippe le track qui déborde.
          La ligne est en dehors (sibling), donc pas clippée.
        */}
        <div className='absolute inset-0 overflow-hidden'>
          {/*
            Track : 3 items × 33.33vw = 100vw total.
            GSAP le translate pour centrer l'item actif.
          */}
          <div
            ref={trackRef}
            className='absolute top-0 left-0 h-full flex'
            style={{ width: '100%' }}
          >
            {items.map((item, i) => (
              <button
                key={item.year}
                onClick={() => goTo(i)}
                aria-label={`Aller à ${item.year}`}
                className='flex flex-col items-center justify-between cursor-pointer group'
                style={{ minWidth: `${100 / items.length}%` }}
              >
                {/* Année */}
                <span
                  className={`font-moment text-3xl pt-3 select-none transition-colors duration-400 ${
                    active === i ? 'text-[#de6fae]' : 'text-gray-300 group-hover:text-gray-400'
                  }`}
                >
                  {item.year}
                </span>

                {/* Cercle — bg-white pour "couvrir" la ligne sous lui */}
                <div
                  className={`w-8 h-8 rounded-full border-2 bg-white flex items-center justify-center relative z-10 transition-all duration-300 ${
                    active === i ? 'border-[#de6fae]' : 'border-gray-300'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-[#de6fae] transition-all duration-300 ${
                      active === i ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Card contenu ─────────────────────────────────────────── */}
      <div className='max-w-lg mx-auto px-5'>
        <div className='bg-white rounded-3xl px-10 pt-10 pb-8 shadow-[0_4px_40px_rgba(0,0,0,0.07)]'>

          <div ref={contentRef}>
            <h3 className='font-moment text-2xl mb-4 text-[#de6fae] text-center'>
              {items[active].title}
            </h3>
            <p className='text-gray-500 text-center leading-relaxed text-sm'>
              {items[active].description}
            </p>
          </div>

          {/* Navigation */}
          <div className='flex items-center justify-center gap-6 mt-8'>
            <button
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label='Précédent'
              className='w-10 h-10 rounded-full bg-gray-100 text-gray-500 hover:bg-[#de6fae] hover:text-white
                         transition-colors duration-300 flex items-center justify-center
                         disabled:opacity-25 disabled:cursor-not-allowed'
            >
              <svg width='18' height='14' viewBox='0 0 21 16' fill='none'>
                <path d='M19.4531 8.82324C20.0054 8.82324 20.4531 8.37553 20.4531 7.82324C20.4531 7.27096 20.0054 6.82324 19.4531 6.82324L19.4531 8.82324ZM0.706845 7.11614C0.316321 7.50666 0.316321 8.13982 0.706845 8.53035L7.07081 14.8943C7.46133 15.2848 8.0945 15.2848 8.48502 14.8943C8.87554 14.5038 8.87554 13.8706 8.48502 13.4801L2.82817 7.82324L8.48502 2.16639C8.87554 1.77586 8.87554 1.1427 8.48502 0.752174C8.0945 0.36165 7.46133 0.36165 7.07081 0.752174L0.706845 7.11614ZM19.4531 7.82324L19.4531 6.82324L1.41395 6.82324L1.41395 7.82324L1.41395 8.82324L19.4531 8.82324L19.4531 7.82324Z' fill='currentColor' />
              </svg>
            </button>

            <button
              onClick={() => goTo(active + 1)}
              disabled={active === items.length - 1}
              aria-label='Suivant'
              className='w-10 h-10 rounded-full bg-gray-100 text-gray-500 hover:bg-[#de6fae] hover:text-white
                         transition-colors duration-300 flex items-center justify-center scale-x-[-1]
                         disabled:opacity-25 disabled:cursor-not-allowed'
            >
              <svg width='18' height='14' viewBox='0 0 21 16' fill='none'>
                <path d='M19.4531 8.82324C20.0054 8.82324 20.4531 8.37553 20.4531 7.82324C20.4531 7.27096 20.0054 6.82324 19.4531 6.82324L19.4531 8.82324ZM0.706845 7.11614C0.316321 7.50666 0.316321 8.13982 0.706845 8.53035L7.07081 14.8943C7.46133 15.2848 8.0945 15.2848 8.48502 14.8943C8.87554 14.5038 8.87554 13.8706 8.48502 13.4801L2.82817 7.82324L8.48502 2.16639C8.87554 1.77586 8.87554 1.1427 8.48502 0.752174C8.0945 0.36165 7.46133 0.36165 7.07081 0.752174L0.706845 7.11614ZM19.4531 7.82324L19.4531 6.82324L1.41395 6.82324L1.41395 7.82324L1.41395 8.82324L19.4531 8.82324L19.4531 7.82324Z' fill='currentColor' />
              </svg>
            </button>
          </div>

        </div>
      </div>

    </section>
  )
}
