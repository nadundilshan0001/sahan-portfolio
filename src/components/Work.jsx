import { useRef } from 'react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import { gsap, useGSAP, scrollToTarget } from '../lib/motion'
import { projects } from '../data/projects'
import { Cover } from './ArtCover'

export default function Work({ onOpen }) {
  const root = useRef(null)
  const featured = projects.filter((p) => p.featured)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: pinned horizontal gallery
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const track = root.current.querySelector('.work__track')
        const distance = () => track.scrollWidth - window.innerWidth
        const scroll = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.work__pin',
            start: 'top top',
            end: () => '+=' + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })

        gsap.to('.work__progress i', {
          scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: '.work__pin', start: 'top top', end: () => '+=' + distance(), scrub: true },
        })

        // Each cover drifts inside its frame while the strip moves
        gsap.utils.toArray('.wcard__inner').forEach((inner) => {
          gsap.fromTo(inner, { xPercent: -10 }, {
            xPercent: 10, ease: 'none',
            scrollTrigger: { trigger: inner.parentElement, containerAnimation: scroll, start: 'left right', end: 'right left', scrub: true },
          })
        })

        gsap.utils.toArray('.wcard').forEach((card) => {
          gsap.from(card.querySelector('.wcard__info'), {
            y: 40, opacity: 0, duration: 0.9,
            scrollTrigger: { trigger: card, containerAnimation: scroll, start: 'left 85%' },
          })
        })
      })

      // Mobile / reduced motion: vertical cards that reveal on scroll
      mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)', () => {
        gsap.utils.toArray('.wcard__media').forEach((m) => {
          gsap.from(m, {
            clipPath: 'inset(15% 15% 15% 15% round 24px)', duration: 1.4, ease: 'expo.out',
            scrollTrigger: { trigger: m, start: 'top 85%' },
          })
        })
      })

      gsap.from('.work__heading .line > span', {
        yPercent: 110, stagger: 0.1, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    },
    { scope: root }
  )

  const keyOpen = (e, p) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(p) }
  }

  return (
    <section className="work" id="work" ref={root}>
      <div className="work__pin">
        <div className="work__track">
          <div className="work__intro">
            <div className="section__label">
              <span>(02)</span>
              <span>Selected work</span>
            </div>
            <h2 className="work__heading">
              <span className="line"><span>Selected</span></span>
              <span className="line"><span className="serif accent">work</span></span>
            </h2>
            <p className="work__lede">
              A handful of identities, interfaces and edits I am proud of. Click any piece to open the full story.
            </p>
            <span className="work__hint">Keep scrolling <ArrowUpRight size={16} style={{ transform: 'rotate(45deg)' }} /></span>
          </div>

          {featured.map((p, i) => (
            <article
              key={p.slug}
              className="wcard"
              role="button"
              tabIndex={0}
              aria-label={`Open project ${p.title}`}
              data-cursor="View"
              onClick={() => onOpen(p)}
              onKeyDown={(e) => keyOpen(e, p)}
            >
              <div className="wcard__media">
                <div className="wcard__inner">
                  <Cover project={p} />
                </div>
                <span className="wcard__cat">{p.category}</span>
              </div>
              <div className="wcard__info">
                <span className="wcard__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="wcard__title">{p.title}</h3>
                <span className="wcard__meta">{p.summary}</span>
                <span className="wcard__year">{p.year}</span>
              </div>
            </article>
          ))}

          <div className="work__end">
            <button className="work__all" onClick={() => scrollToTarget('#archive')} data-cursor="Go">
              <span>All</span>
              <span className="serif">projects</span>
              <ArrowDown size={42} strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <div className="work__progress" aria-hidden="true"><i /></div>
      </div>
    </section>
  )
}
