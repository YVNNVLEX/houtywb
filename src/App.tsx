import './App.css'
import './index.css'
import { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FollowCursor from './components/followingCursor'
import houty_intro from './assets/video/houty_intro.mp4'
import image from './assets/images/nav-logo.png'
import solidart from './assets/images/img1.jpg'
import { Teams } from './components/icons/teams'
import { Heart } from './components/icons/heart'
import { SoundOn } from './components/icons/sound_on'
import { SoundOff } from './components/icons/sound_off'
import { Navbar } from './components/navbar'
import { Button } from './components/ui/button'
import { Timeline } from './components/Timeline'
import { Preloader } from './components/Preloader'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import scrollAnim from './lib/scroll.json'


gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger)

function App() {
  const container = useRef(null)
  const [isSound, setIsSound] = useState(false)
  const [preloaderDone, setPreloaderDone] = useState(false)

  useEffect(() => {
    document.body.style.overflowX = 'hidden'
  }, [])

  useEffect(() => {
    const video = document.querySelector('video')
    if (video) video.muted = !isSound
  }, [isSound])

  // ── Animation hero : déclenchée par le preloader via onComplete ────────
  const runHeroAnimation = useCallback(() => {
    // Les spans démarrent sans fond (défini par gsap.set dans useGSAP)
    const split = SplitText.create('#herotext', {
      type: 'lines, words',
      mask: 'lines',
    })

    const tl = gsap.timeline()

    // Navbar glisse depuis le haut juste avant le texte hero
    tl.to('#main-nav', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
    })

    tl.from(split.words, {
      opacity: 0,
      y: 35,
      stagger: 0.07,
      ease: 'power4.out',
      duration: 0.8,
    })
    tl.to('#herotext span', {
      backgroundColor: '#de6fae',
      ease: 'power4.out',
      stagger: 0.15,
      duration: 0.55,
    }, '-=0.2')
    tl.from('.hero-cta', {
      opacity: 0,
      y: 18,
      stagger: 0.12,
      ease: 'power3.out',
      duration: 0.5,
    }, '-=0.2')
    tl.from('.scroll-hint', {
      opacity: 0,
      y: -10,
      duration: 0.4,
      ease: 'power2.out',
    }, '-=0.1')
  }, [])

  // Callback transmis au Preloader
  const handlePreloaderDone = useCallback(() => {
    setPreloaderDone(true)
    runHeroAnimation()
  }, [runHeroAnimation])

  // ── Animations ScrollTrigger (lazy — configurées au montage) ──────────
  useGSAP(() => {
    // États initiaux des spans hero (couverts par le preloader au montage)
    gsap.set('#herotext span', { backgroundColor: 'transparent', color: 'white' })

    // --- Titre INITIATRICE : animation à l'entrée ---
    const splitTitle = SplitText.create('#initiative-content-1 h1', { type: 'words' })
    gsap.from(splitTitle.words, {
      scrollTrigger: {
        trigger: '#story',
        start: 'top 80%',
      },
      x: -30,
      opacity: 0,
      duration: 0.2,
      stagger: 0.5,
    })

    // --- NOTRE HISTOIRE : mots initialement cachés ---
    const splitNotre = SplitText.create('#notre-histoire', { type: 'words' })
    gsap.set(splitNotre.words, { opacity: 0, x: -30 })

    // --- Timeline scrubée : image monte + changement de texte ---
    const storyTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#story',
        start: 'top top',
        end: '+=2000',
        pin: true,
        scrub: 1,
      },
    })

    storyTl.to('#image-wrapper',       { y: '-120vh', ease: 'none', duration: 2 })
    storyTl.to('#initiative-content-1', { opacity: 0, y: -40, duration: 0.4 }, 0.5)
    storyTl.to(splitNotre.words,        { opacity: 1, x: 0, stagger: 0.15, duration: 0.5 }, 0.9)
  })

  return (
    <>
      <FollowCursor color="#e47086" zIndex={9999} />

      {/* Preloader — retiré du DOM après onComplete */}
      {!preloaderDone && <Preloader onComplete={handlePreloaderDone} />}

      {/* Navbar fixe — rendue au niveau racine, gère sa propre position */}
      <Navbar />

      {/* ── HERO ── */}
      <div className='static h-screen w-screen' id='hero-section'>
        <video
          src={houty_intro}
          autoPlay
          loop
          muted
          className='absolute top-0 left-0 h-screen w-screen object-cover'
        />
        <div className='relative z-2 flex flex-col items-center justify-center max-h-screen h-screen text-white text-center bg-black/40 p-5'>
          <div>
            <div className='flex items-center justify-center'>
              <img src={image} alt="Hero" className='w-30' />
            </div>
            <h1
              ref={container}
              id='herotext'
              className='font-moment text-center text-6xl leading-normal font-bold mt-10'
            >
              LA <span className='p-2'>Creativité</span> AU SERVICE <br />
              DE LA <span className='p-2'>SOLIDARITE</span>
            </h1>
          </div>
          <div className='flex gap-10 mt-10'>
            <Button className='hero-cta bg-transparent text-white p-6 cursor-none'>
              <Teams color='white' />
              Rejoindre l&apos;equipe
            </Button>
            <Button className='hero-cta bg-[#de6fae] text-white p-6 cursor-none'>
              <Heart color='white' />
              Beneficier des services
            </Button>
          </div>
          <div className='absolute bottom-0 right-2 p-4'>
            {isSound ? (
              <button onClick={() => setIsSound(false)} className='p-3 border rounded-full border-white'>
                <SoundOn color='white' />
              </button>
            ) : (
              <button onClick={() => setIsSound(true)} className='p-3 border rounded-full border-white'>
                <SoundOff color='white' />
              </button>
            )}
          </div>
          <div className='flex flex-col items-center mt-10 scroll-hint'>
            <DotLottieReact
              src="./lib/scroll.json"
              loop
              autoplay
            />
            Scrollez pour decouvrir
          </div>
        </div>
      </div>

      {/* ── STORY ── */}
      <div className='overflow-hidden' id='story'>

        <div className='relative flex flex-col py-24 px-8 items-center gap-10' id='initiative'>
          <div id='initiative-content-1' className='flex flex-col items-center gap-8 max-w-3xl text-center'>
            <h1 className='font-moment text-center text-8xl leading-tight'>
              INITIATRICE <br /> DU <br /> PROJET
            </h1>
            <p className='font-romance text-lg leading-8 text-gray-700'>
              Passionnee de design graphique et engagee dans le developpement social, Miss Sahouty
              est la fondatrice de Houty Design, une agence creative qui accompagne entrepreneurs,
              marques et associations dans leur communication visuelle.
            </p>
          </div>

          <div className='absolute inset-0 flex items-center flex-col justify-center gap-8 px-8' id='notre-histoire'>
            <h1 className='font-moment text-center text-8xl leading-tight'>
              NOTRE HISTOIRE
            </h1>
            <p className='font-romance text-lg leading-8 text-center text-gray-700 max-w-2xl'>
              Houty Solid&apos;art est une initiative sociale nee au sein de Houty Design, une agence
              creative engagee. Constatant les difficultes de visibilite que rencontrent de nombreux
              orphelinats, nous avons decide de mettre notre expertise au service de la solidarite.
            </p>
          </div>
        </div>

        <div className='flex px-5 gap-8'>
          <div className='basis-1/2 text-center' id='image-wrapper'>
            <img src={solidart} alt="Miss Sahouty" className='w-full rounded-2xl aspect-video object-cover shadow-xl border-8 border-amber-400' />
            <div className='mt-4'>
              <h5 className='font-moment text-xl'>MISS SAHOUTY</h5>
              <p className='font-romance text-sm text-gray-500 tracking-widest uppercase mt-1'>Fondatrice de Houty Design</p>
            </div>
          </div>
          <div className='basis-1/2 text-center' id='image-wrapper-right'>
            <img src={solidart} alt="Houty Solid'art" className='w-full rounded-2xl aspect-video object-cover shadow-xl border-8 border-[#de6fae]' />
            <div className='mt-4'>
              <h5 className='font-moment text-xl'>HOUTY SOLID&apos;ART</h5>
              <p className='font-romance text-sm text-gray-500 tracking-widest uppercase mt-1'>Initiatrice de Houty Solid&apos;art</p>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
