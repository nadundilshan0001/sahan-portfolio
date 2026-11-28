import { useRef, useState } from 'react'
import { Play, X } from 'lucide-react'
import { gsap, useGSAP } from '../lib/motion'
import { site } from '../data/site'
import { getEmbed } from '../lib/media'

export default function Showreel() {
  const root = useRef(null)
  const [playing, setPlaying] = useState(false)
  const embed = getEmbed(site.showreel)
  const isFile = embed?.type === 'video'

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // The frame grows from a small card to full-bleed as you scroll
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=120%', pin: true, scrub: 1 },
        })
        tl.fromTo('.reel__frame', { clipPath: 'inset(28% 30% 28% 30% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' })
          .fromTo('.reel__word--l', { xPercent: 0 }, { xPercent: -60, opacity: 0, ease: 'none' }, 0)
          .fromTo('.reel__word--r', { xPercent: 0 }, { xPercent: 60, opacity: 0, ease: 'none' }, 0)
          .fromTo('.reel__media', { scale: 1.35 }, { scale: 1, ease: 'none' }, 0)
          .fromTo('.reel__play', { scale: 0.6 }, { scale: 1, ease: 'none' }, 0)
      })
    },
    { scope: root }
  )

  return (
    <section className="reel" ref={root} aria-label="Showreel">
      <div className="reel__frame">
        <div className="reel__media">
          {isFile ? (
            <video src={embed.src} autoPlay muted loop playsInline />
          ) : (
            <div className="reel__art" aria-hidden="true">
              <div className="reel__bars">
                {Array.from({ length: 18 }).map((_, i) => <i key={i} style={{ animationDelay: `${i * -0.37}s` }} />)}
              </div>
              <span className="reel__tc">00:00:{new Date().getFullYear() % 100}:24</span>
              <span className="reel__rec"><i /> REC</span>
            </div>
          )}
        </div>
        {embed && !isFile && (
          <button className="reel__play" onClick={() => setPlaying(true)} data-cursor="Play" aria-label="Play showreel">
            <Play size={34} fill="currentColor" />
          </button>
        )}
        {!embed && (
          <div className="reel__play reel__play--soon" aria-hidden="true">
            <Play size={34} fill="currentColor" />
          </div>
        )}
        <div className="reel__caption">
          <span>Motion &amp; Edits</span>
          <span>After Effects / Premiere Pro / DaVinci</span>
        </div>
      </div>

      <div className="reel__words" aria-hidden="true">
        <span className="reel__word reel__word--l">Play</span>
        <span className="reel__word reel__word--r serif">reel</span>
      </div>

      {playing && embed && (
        <div className="lightbox" role="dialog" aria-label="Showreel video" data-lenis-prevent>
          <button className="lightbox__close" onClick={() => setPlaying(false)} aria-label="Close video"><X size={28} /></button>
          <iframe src={embed.src} title="Showreel" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        </div>
      )}
    </section>
  )
}
