import { useRef } from 'react'
import { Asterisk } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/motion'

const rowA = ['Logo Design', 'Brand Identity', 'Web Design', 'Motion Graphics', 'Video Editing', 'Poster Art']
const rowB = ['Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'Figma', 'DaVinci Resolve']

function Track({ items, dir, className }) {
  // Content is duplicated so the loop is seamless
  const content = [...items, ...items]
  return (
    <div className={`tape ${className}`} data-dir={dir}>
      <div className="tape__track">
        {[0, 1].map((k) => (
          <div className="tape__group" key={k} aria-hidden={k === 1}>
            {content.map((t, i) => (
              <span className="tape__item" key={i}>
                {t}
                <Asterisk className="tape__icon" size={36} strokeWidth={2.5} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const root = useRef(null)

  useGSAP(
    () => {
      const tracks = gsap.utils.toArray('.tape__track')
      const loops = tracks.map((t) => {
        const dir = Number(t.parentElement.dataset.dir)
        return gsap.fromTo(
          t,
          { xPercent: dir > 0 ? -50 : 0 },
          { xPercent: dir > 0 ? 0 : -50, duration: 40, ease: 'none', repeat: -1 }
        ).totalTime(40 * 500) // start far from 0 so it can also play backwards
      })
      // Scroll velocity speeds the tapes up and flips their direction
      let reset
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity()
          const speed = gsap.utils.clamp(-6, 6, v / 250)
          loops.forEach((l) => gsap.to(l, { timeScale: self.direction * Math.max(1, Math.abs(speed)), duration: 0.2, overwrite: true }))
          clearTimeout(reset)
          reset = setTimeout(() => loops.forEach((l) => gsap.to(l, { timeScale: self.direction, duration: 1, overwrite: true })), 120)
        },
      })
    },
    { scope: root }
  )

  return (
    <section className="tapes" ref={root} aria-label="Skills">
      <Track items={rowA} dir={-1} className="tape--accent" />
      <Track items={rowB} dir={1} className="tape--dark" />
    </section>
  )
}
