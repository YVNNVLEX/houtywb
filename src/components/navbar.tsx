'use client'
import { useRef, useLayoutEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { Heart } from './icons/heart'
import logo from '../assets/images/nav-logo.png'

export const Navbar = () => {
  const navRef  = useRef<HTMLElement>(null)
  const pillRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)

  // ── État initial hors contexte GSAP ─────────────────────────────────
  // useLayoutEffect avec [] : s'exécute une seule fois au montage.
  // Hors du contexte useGSAP → jamais réinitialisé lors des re-renders
  // → n'écrase pas l'animation d'entrée déclenchée par runHeroAnimation.
  useLayoutEffect(() => {
    // gsap.set(navRef.current,  { opacity: 0, y: -24 })
    gsap.set(logoRef.current, { opacity: 0, x: -10 })
  }, [])

  // ── ScrollTrigger sticky ─────────────────────────────────────────────
  // dependencies: [] → créé une seule fois, jamais recréé sur re-render
  useGSAP(() => {

    // ── Sticky ScrollTrigger ─────────────────────────────────────────────
    ScrollTrigger.create({
      trigger: '#hero-section',
      start: 'bottom 72px',   // quand le bas du hero touche le bas de la nav

      // → Entrée en mode sticky
      onEnter() {
        gsap.to(pillRef.current, {
          backgroundColor: 'rgba(8, 8, 8, 0.78)',
          backdropFilter: 'blur(22px) saturate(160%)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.28), inset 0 0 0 1px rgba(255,255,255,0.07)',
          // width:'100%',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
          duration: 0.5,
          ease: 'power3.out',
        })
        gsap.to(logoRef.current, {
          opacity: 1,
          x: 0,
          duration: 0.4,
          ease: 'power3.out',
          delay: 0.05,
        })
      },

      // ← Retour en mode hero (scroll vers le haut)
      onLeaveBack() {
        gsap.to(pillRef.current, {
          backgroundColor: 'rgba(0, 0, 0, 0)',
          backdropFilter: 'blur(0px)',
          boxShadow: 'none',
          paddingLeft: '0.5rem',
          paddingRight: '0.5rem',
          duration: 0.38,
          ease: 'power2.in',
        })
        gsap.to(logoRef.current, {
          opacity: 0,
          x: -10,
          duration: 0.28,
          ease: 'power2.in',
        })
      },
    })
  }, { dependencies: [] })

  return (
    <nav
      ref={navRef}
      id='main-nav'
      className='fixed top-0 left-0 right-0 z-200 flex items-center justify-center py-3 px-6 pointer-events-none'
    >
      <div
        ref={pillRef}
        className='flex items-center gap-6 rounded-full px-2 py-2 pointer-events-auto'
        style={{
          backgroundColor: 'rgba(0,0,0,0)',
          backdropFilter: 'blur(0px)',
        }}
      >
        {/* Logo — visible seulement en mode sticky */}
        <img
          ref={logoRef}
          className='font-moment text-white text-sm tracking-[0.25em] select-none w-[100px]'
          style={{ transform: 'translateX(-10px)' }}
          src={logo}
        />

        {/* Liens */}
        <a
          href='#story'
          className='text-white/90 text-xs tracking-widest uppercase cursor-none
                     hover:text-[#de6fae] transition-colors duration-300'
        >
          A Propos
        </a>
        <a
          href='#actions'
          className='text-white/90 text-xs tracking-widest uppercase cursor-none
                     hover:text-[#de6fae] transition-colors duration-300'
        >
          Nos Editions
        </a>

        {/* CTA */}
        <div className='flex items-stretch gap-1 bg-white/10 p-1 rounded-sm ml-2'>
          <button
            className='px-4 py-2 bg-[#de6fae] text-white text-xs tracking-widest
                       uppercase font-semibold rounded-sm cursor-none
                       hover:bg-[#c95a98] transition-colors duration-300'
          >
            Bénéficier des services
          </button>
          <div
            className='bg-[#de6fae] flex items-center justify-center p-2 rounded-sm
                       hover:bg-[#c95a98] transition-colors duration-300 cursor-none'
          >
            <Heart color='white' />
          </div>
        </div>
      </div>
    </nav>
  )
}
