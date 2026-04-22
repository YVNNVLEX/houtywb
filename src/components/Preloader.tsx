'use client'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'

interface PreloaderProps {
  onComplete: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const topRef      = useRef<HTMLDivElement>(null)
  const bottomRef   = useRef<HTMLDivElement>(null)
  const logoRef     = useRef<HTMLHeadingElement>(null)
  const subRef      = useRef<HTMLSpanElement>(null)
  const tagRef      = useRef<HTMLParagraphElement>(null)
  const barRef      = useRef<HTMLDivElement>(null)
  const counterRef  = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const tl = gsap.timeline()

    // ── 1. Chars du logo apparaissent du bas (masque)
    const logoSplit = SplitText.create(logoRef.current!, {
      type: 'chars',
      mask: 'chars',
    })

    tl.from(logoSplit.chars, {
      y: 90,
      opacity: 0,
      stagger: 0.055,
      duration: 0.9,
      ease: 'power4.out',
    })

    // ── 2. "Solid'art" glisse depuis la droite
    tl.from(subRef.current, {
      opacity: 0,
      x: 24,
      duration: 0.55,
      ease: 'power3.out',
    }, '-=0.4')

    // ── 3. Tagline fade-in
    tl.from(tagRef.current, {
      opacity: 0,
      y: 12,
      duration: 0.45,
      ease: 'power2.out',
    }, '-=0.25')

    // ── 4. Barre de progression + compteur synchronisés
    const obj = { val: 0 }
    tl.to(obj, {
      val: 100,
      duration: 1.7,
      ease: 'power2.inOut',
      onUpdate() {
        if (counterRef.current) counterRef.current.textContent = `${Math.round(obj.val)}`
        if (barRef.current)     barRef.current.style.transform = `scaleX(${obj.val / 100})`
      },
    }, '-=0.2')

    // ── 5. Légère pause avant la transition
    tl.to({}, { duration: 0.25 })

    // ── 6. Exit : deux panneaux s'écartent (haut & bas)
    tl.to(topRef.current, {
      yPercent: -100,
      duration: 0.88,
      ease: 'power4.inOut',
    })
    tl.to(bottomRef.current, {
      yPercent: 100,
      duration: 0.88,
      ease: 'power4.inOut',
    }, '<') // synchronisé

    // ── 7. Déclenche les animations de la page principale
    tl.call(onComplete)
  })

  return (
    <>
      {/* ── PANNEAU HAUT ──────────────────────────────────────── */}
      <div
        ref={topRef}
        className='fixed inset-x-0 top-0 z-[9500] bg-black flex items-end justify-center'
        style={{ height: '50vh' }}
      >
        <div className='flex flex-col items-center pb-2 select-none'>
          {/* Logo principal */}
          <h1
            ref={logoRef}
            className='font-moment text-white leading-none tracking-widest'
            style={{ fontSize: 'clamp(4rem, 12vw, 10rem)' }}
          >
            HOUTY
          </h1>

          {/* Sous-titre assis sur la ligne de coupure */}
          <span
            ref={subRef}
            className='font-romance text-[#de6fae] tracking-[0.45em] uppercase'
            style={{ fontSize: 'clamp(0.75rem, 1.8vw, 1.1rem)', marginTop: '-0.2em' }}
          >
            Solid&apos;art
          </span>
        </div>
      </div>

      {/* ── PANNEAU BAS ───────────────────────────────────────── */}
      <div
        ref={bottomRef}
        className='fixed inset-x-0 bottom-0 z-[9500] bg-black flex items-start justify-center'
        style={{ height: '50vh' }}
      >
        <div className='flex flex-col items-center gap-5 pt-5'>
          {/* Tagline */}
          <p
            ref={tagRef}
            className='text-white/40 tracking-[0.3em] uppercase'
            style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.75rem)', fontFamily: 'var(--font-romance, serif)' }}
          >
            La créativité au service de la solidarité
          </p>

          {/* Barre de progression + compteur */}
          <div className='flex items-center gap-4'>
            <div
              className='overflow-hidden bg-white/10 rounded-full'
              style={{ width: 'clamp(100px, 15vw, 160px)', height: '1px' }}
            >
              <div
                ref={barRef}
                className='h-full w-full bg-[#de6fae] origin-left'
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span
              ref={counterRef}
              className='text-[#de6fae] tabular-nums'
              style={{ fontSize: '0.7rem', fontFamily: 'var(--font-moment, sans-serif)', minWidth: '2.5ch' }}
            >
              0
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
