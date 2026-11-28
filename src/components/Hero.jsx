import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { gsap, SplitText, useGSAP, scrollToTarget, finePointer } from '../lib/motion'
import { site } from '../data/site'
import Magnetic from './Magnetic'
import useFitText from '../hooks/useFitText'

export default function Hero({ ready }) {
  const root = useRef(null)
  const glow = useRef(null)
  const title = useRef(null)

  // Fit each name line exactly to the title width (works for any name length)
  useFitText(title, '.hero__line > span')

  // Intro: runs once the preloader has finished
  useGSAP(
    () => {
      if (!ready) return
      const split = SplitText.create('.hero__line > span', { type: 'chars', mask: 'chars' })
      const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.4 } })
      tl.from(split.chars, { yPercent: 120, rotate: 6, stagger: 0.035 })
        .from('.hero__photo', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 24px 24px)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
        .from('.hero__photo img', { scale: 1.5, duration: 2 }, 0.1)
        .from('.hero__meta > *, .hero__role, .hero__intro, .hero__cta', { y: 30, opacity: 0, stagger: 0.07, duration: 1 }, 0.5)
        .from('.hero__badge', { scale: 0, rotate: -180, duration: 1.4 }, 0.6)
        .from('.hero__tag', { scale: 0, duration: 0.8, ease: 'back.out(2)' }, 1.1)
      return () => split.revert()
    },
    { scope: root, dependencies: [ready] }
  )

  // Scroll-driven parallax
  useGSAP(
    () => {
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero__line--1', { xPercent: -12, scrollTrigger: st, ease: 'none' })
      gsap.to('.hero__line--2', { xPercent: 8, scrollTrigger: st, ease: 'none' })
      gsap.to('.hero__photo', { yPercent: -18, scrollTrigger: st, ease: 'none' })
      gsap.to('.hero__photo img', { scale: 1.15, scrollTrigger: st, ease: 'none' })
      gsap.to('.hero__inner', { opacity: 0.15, scrollTrigger: { ...st, start: '40% top' }, ease: 'none' })
    },
    { scope: root }
  )

  // Rotating role words
  useGSAP(
    () => {
      const words = gsap.utils.toArray('.rotator__word')
      if (words.length < 2) return
      gsap.set(words, { yPercent: 110 })
      gsap.set(words[0], { yPercent: 0 })
      const tl = gsap.timeline({ repeat: -1 })
      words.forEach((w, i) => {
        const next = words[(i + 1) % words.length]
        tl.to(w, { yPercent: -110, duration: 0.8, ease: 'expo.inOut' }, '+=1.6')
          .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: 'expo.inOut' }, '<')
      })
    },
    { scope: root }
  )

  // Soft accent glow following the pointer
  useEffect(() => {
    if (!finePointer) return
    const xTo = gsap.quickTo(glow.current, 'x', { duration: 1.6, ease: 'power3' })
    const yTo = gsap.quickTo(glow.current, 'y', { duration: 1.6, ease: 'power3' })
    const sec = root.current
    const move = (e) => {
      const r = sec.getBoundingClientRect()
      xTo(e.clientX - r.left)
      yTo(e.clientY - r.top)
    }
    sec.addEventListener('pointermove', move)
    return () => sec.removeEventListener('pointermove', move)
  }, [])

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__glow" ref={glow} aria-hidden="true" />
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__meta">
          <span>(Portfolio &copy;{new Date().getFullYear()})</span>
          <span>Graphic Artist &amp; Visual Designer</span>
          {site.available && (
            <span className="pill">
              <i className="dot-live" /> Available for work
            </span>
          )}
        </div>

        <div className="hero__main">
          <div className="hero__left">
            <h1 className="hero__title" ref={title} aria-label={`${site.firstName} ${site.lastName}`}>
              <span className="hero__line hero__line--1" aria-hidden="true">
                <span>{site.firstName}</span>
              </span>
              <span className="hero__line hero__line--2" aria-hidden="true">
                <span>{site.lastName}</span>
              </span>
            </h1>

            <div className="hero__role">
              <span className="serif">a creative who is</span>
              <span className="rotator">
                {site.roles.map((r) => (
                  <span key={r} className="rotator__word">{r}</span>
                ))}
              </span>
            </div>
          </div>

          <figure className="hero__photo" data-cursor="Hi there">
            <img src="/img/sahan.jpeg" alt={`Portrait of ${site.firstName} ${site.lastName}`} />
            <span className="hero__tag">Ps · Ai · Ae · Pr</span>
          </figure>
        </div>

        <div className="hero__bottom">
          <p className="hero__intro">{site.intro}</p>

          <div className="hero__cta">
            <Magnetic>
              <a href="#work" className="btn btn--accent" onClick={(e) => { e.preventDefault(); scrollToTarget('#work') }}>
                View my work <ArrowUpRight size={18} strokeWidth={2.2} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn btn--ghost" onClick={(e) => { e.preventDefault(); scrollToTarget('#contact') }}>
                Let&rsquo;s talk
              </a>
            </Magnetic>
          </div>

          <button className="hero__badge" onClick={() => scrollToTarget('#about')} aria-label="Scroll down" data-cursor="Scroll">
            <svg viewBox="0 0 200 200" className="hero__badge-text" aria-hidden="true">
              <defs>
                <path id="circlePath" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#circlePath" textLength="486" lengthAdjust="spacing">
                  Logo &#8226; Brand &#8226; Web &#8226; Motion &#8226; Video &#8226;&#160;
                </textPath>
              </text>
            </svg>
            <ArrowDown className="hero__badge-arrow" size={26} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </section>
  )
}
