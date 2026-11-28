import { useRef } from 'react'
import { gsap, useGSAP, finePointer } from '../lib/motion'
import { tools } from '../data/site'

function Tile({ t }) {
  const el = useRef(null)

  // 3D tilt + light that follows the pointer
  const move = (e) => {
    if (!finePointer) return
    const r = el.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    gsap.to(el.current, { rotateY: (px - 0.5) * 22, rotateX: (0.5 - py) * 22, duration: 0.5, ease: 'power3' })
    el.current.style.setProperty('--mx', `${px * 100}%`)
    el.current.style.setProperty('--my', `${py * 100}%`)
  }
  const leave = () => gsap.to(el.current, { rotateX: 0, rotateY: 0, duration: 1, ease: 'elastic.out(1, 0.4)' })

  return (
    <div className="tool" ref={el} onPointerMove={move} onPointerLeave={leave} style={{ '--c': t.color, '--b': t.bg }}>
      <div className="tool__badge">
        <span>{t.code}</span>
      </div>
      <span className="tool__name">{t.name}</span>
    </div>
  )
}

export default function Toolbox() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.from('.toolbox__title .line > span', {
        yPercent: 110, stagger: 0.1, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
      gsap.from('.tool', {
        y: 80, opacity: 0, rotateX: -40, stagger: { each: 0.07, from: 'start' }, duration: 1.1,
        scrollTrigger: { trigger: '.toolbox__grid', start: 'top 85%' },
      })
    },
    { scope: root }
  )

  return (
    <section className="toolbox section" ref={root} aria-labelledby="toolbox-title">
      <div className="toolbox__head">
        <div className="section__label">
          <span>(05)</span>
          <span>Toolbox</span>
        </div>
        <h2 className="toolbox__title" id="toolbox-title">
          <span className="line"><span>Daily</span></span>
          <span className="line"><span className="serif accent">drivers</span></span>
        </h2>
        <p className="toolbox__lede">
          Pixels, vectors, layouts and timelines. These are the tools I use from the first sketch to the final export.
        </p>
      </div>
      <div className="toolbox__grid">
        {tools.map((t) => <Tile key={t.code} t={t} />)}
      </div>
    </section>
  )
}
