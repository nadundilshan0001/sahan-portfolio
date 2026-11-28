import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, lenisRef, reducedMotion } from './lib/motion'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Work from './components/Work'
import Archive from './components/Archive'
import Showreel from './components/Showreel'
import Services from './components/Services'
import Toolbox from './components/Toolbox'
import Process from './components/Process'
import Contact from './components/Contact'
import ProjectModal from './components/ProjectModal'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [active, setActive] = useState(null)

  // Smooth scrolling (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync
  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Lock scroll while the preloader or a project is open
  useEffect(() => {
    const locked = !loaded || !!active
    document.documentElement.classList.toggle('is-locked', locked)
    if (lenisRef.current) locked ? lenisRef.current.stop() : lenisRef.current.start()
  }, [loaded, active])

  // Re-measure scroll positions once fonts and the intro are settled
  useEffect(() => {
    if (!loaded) return
    ScrollTrigger.refresh()
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [loaded])

  return (
    <>
      <Cursor />
      <div className="grain" aria-hidden="true" />
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      <Nav />
      <main>
        <Hero ready={loaded} />
        <Marquee />
        <About />
        <Work onOpen={setActive} />
        <Showreel />
        <Archive onOpen={setActive} />
        <Services />
        <Toolbox />
        <Process />
      </main>
      <Contact />
      <ProjectModal project={active} onClose={() => setActive(null)} onSelect={setActive} />
    </>
  )
}
