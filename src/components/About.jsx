import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../lib/motion'
import { site } from '../data/site'

export default function About() {
  const root = useRef(null)

  useGSAP(
    () => {
      // Words brighten one by one as you scroll through the paragraph
      const split = SplitText.create('.about__text', { type: 'words' })
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '.about__text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        }
      )

      // Count-up stats
      gsap.utils.toArray('.stat__num').forEach((el) => {
        const end = Number(el.dataset.value)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v)),
        })
      })

      gsap.from('.stat', {
        y: 60, opacity: 0, stagger: 0.1,
        scrollTrigger: { trigger: '.about__stats', start: 'top 85%' },
      })

      gsap.from('.about__portrait', {
        clipPath: 'inset(0 0 100% 0)', duration: 1.6, ease: 'expo.inOut',
        scrollTrigger: { trigger: '.about__portrait', start: 'top 85%' },
      })
      gsap.to('.about__portrait img', {
        yPercent: -12, ease: 'none',
        scrollTrigger: { trigger: '.about__portrait', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      return () => split.revert()
    },
    { scope: root }
  )

  return (
    <section className="about section" id="about" ref={root}>
      <div className="section__label">
        <span>(01)</span>
        <span>About</span>
      </div>

      <div className="about__grid">
        <figure className="about__portrait" data-cursor="That's me">
          <img src="/img/sahan.jpeg" alt="" loading="lazy" />
          <figcaption>
            <span>{site.firstName} {site.lastName}</span>
            <span>{site.location}</span>
          </figcaption>
        </figure>

        <div>
          <p className="about__text">{site.about}</p>
          <p className="about__sub">
            Designing with <span className="serif accent">Photoshop, Illustrator, After Effects</span> and
            <span className="serif accent"> Premiere Pro</span>, from the first sketch to the final render.
          </p>
        </div>
      </div>

      <div className="about__stats">
        {site.stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat__value">
              <span className="stat__num" data-value={s.value}>{s.value}</span>
              <span className="stat__suffix">{s.suffix}</span>
            </div>
            <span className="stat__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
