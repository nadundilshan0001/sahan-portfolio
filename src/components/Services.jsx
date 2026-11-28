import { useRef } from 'react'
import { PenTool, MonitorSmartphone, Sparkles, Clapperboard, Layers, Plus } from 'lucide-react'
import { gsap, useGSAP } from '../lib/motion'
import { services } from '../data/site'

const icons = [PenTool, MonitorSmartphone, Sparkles, Clapperboard, Layers]

export default function Services() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.from('.services__title .line > span', {
        yPercent: 110, stagger: 0.1, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
      gsap.utils.toArray('.srv').forEach((row) => {
        gsap.from(row, {
          y: 60, opacity: 0, duration: 1,
          scrollTrigger: { trigger: row, start: 'top 90%' },
        })
        gsap.from(row.querySelector('.srv__line'), {
          scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'expo.inOut',
          scrollTrigger: { trigger: row, start: 'top 90%' },
        })
      })
    },
    { scope: root }
  )

  return (
    <section className="services section" id="services" ref={root}>
      <div className="services__head">
        <div className="section__label">
          <span>(04)</span>
          <span>Services</span>
        </div>
        <h2 className="services__title">
          <span className="line"><span>What I</span></span>
          <span className="line"><span className="serif accent">create</span></span>
        </h2>
      </div>

      <ul className="services__list">
        {services.map((s, i) => {
          const Icon = icons[i % icons.length]
          return (
            <li key={s.title} className="srv" tabIndex={0}>
              <span className="srv__line" aria-hidden="true" />
              <div className="srv__row">
                <span className="srv__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="srv__title">{s.title}</h3>
                <span className="srv__icon"><Icon size={30} strokeWidth={1.6} /></span>
                <span className="srv__plus" aria-hidden="true"><Plus size={26} /></span>
              </div>
              <div className="srv__body">
                <div>
                  <p>{s.text}</p>
                  <div className="srv__tags">
                    {s.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
