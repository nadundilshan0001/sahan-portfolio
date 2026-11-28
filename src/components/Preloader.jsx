import { useRef } from 'react'
import { gsap, useGSAP, reducedMotion } from '../lib/motion'
import { site } from '../data/site'

const words = ['Logos', 'Brands', 'Websites', 'Motion', 'Films', site.firstName]

export default function Preloader({ onDone }) {
  const root = useRef(null)

  useGSAP(
    () => {
      // Make sure the hero photo is ready before revealing the page
      const img = new Image()
      img.src = '/img/sahan.jpeg'
      const imgReady = img.decode ? img.decode().catch(() => {}) : Promise.resolve()

      if (reducedMotion) {
        imgReady.then(() => onDone())
        return
      }

      const counter = { v: 0 }
      const num = root.current.querySelector('.pre__num')
      const tl = gsap.timeline({ paused: true, onComplete: onDone })

      tl.to(counter, {
        v: 100,
        duration: 2.4,
        ease: 'power2.inOut',
        onUpdate: () => (num.textContent = String(Math.round(counter.v)).padStart(3, '0')),
      })
        .to('.pre__bar i', { scaleX: 1, duration: 2.4, ease: 'power2.inOut' }, 0)
        .to(
          '.pre__word',
          {
            yPercent: (-100 * (words.length - 1)) / words.length,
            duration: 2.4,
            ease: `steps(${words.length - 1})`,
          },
          0
        )
        .to('.pre__inner', { yPercent: -30, opacity: 0, duration: 0.6, ease: 'power2.in' }, '+=0.15')
        .to(root.current, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 1,
          ease: 'expo.inOut',
        }, '-=0.25')

      imgReady.then(() => tl.play())
    },
    { scope: root }
  )

  return (
    <div className="pre" ref={root} aria-hidden="true">
      <div className="pre__inner">
        <div className="pre__top">
          <span>{site.firstName} {site.lastName}</span>
          <span>Portfolio &copy;{new Date().getFullYear()}</span>
        </div>
        <div className="pre__words">
          <div className="pre__word">
            {words.map((w, i) => (
              <span key={i} className={i === words.length - 1 ? 'is-last' : ''}>{w}</span>
            ))}
          </div>
        </div>
        <div className="pre__bottom">
          <div className="pre__bar"><i /></div>
          <span className="pre__num">000</span>
        </div>
      </div>
    </div>
  )
}
