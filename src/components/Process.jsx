import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { process } from '../data/site'

export default function Process() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.from('.process__title .line > span', {
        yPercent: 110, stagger: 0.1, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
      gsap.fromTo('.process__rail i', { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: '.process__steps', start: 'top 80%', end: 'bottom 50%', scrub: true },
      })
      gsap.utils.toArray('.step').forEach((s, i) => {
        gsap.from(s, {
          y: 80, opacity: 0, duration: 1, delay: i * 0.08,
          scrollTrigger: { trigger: '.process__steps', start: 'top 80%' },
        })
      })
    },
    { scope: root }
  )

  return (
    <section className="process section" ref={root} aria-labelledby="process-title">
      <div className="section__label">
        <span>(06)</span>
        <span>Process</span>
      </div>
      <h2 className="process__title" id="process-title">
        <span className="line"><span>From blank page</span></span>
        <span className="line"><span>to <span className="serif accent">final frame</span></span></span>
      </h2>
      <div className="process__rail" aria-hidden="true"><i /></div>
      <ol className="process__steps">
        {process.map((p, i) => (
          <li key={p.title} className="step">
            <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="step__title">{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
