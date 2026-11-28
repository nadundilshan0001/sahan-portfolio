import { useEffect, useRef, useState } from 'react'
import { X, ArrowUpRight } from 'lucide-react'
import { gsap } from '../lib/motion'
import { projects } from '../data/projects'
import { tools as toolList } from '../data/site'
import { getEmbed } from '../lib/media'
import { Cover } from './ArtCover'

export default function ProjectModal({ project, onClose, onSelect }) {
  const panel = useRef(null)
  const [shown, setShown] = useState(project)

  // Keep the last project rendered while the panel animates out
  useEffect(() => {
    const el = panel.current
    if (project) {
      setShown(project)
      gsap.set(el, { visibility: 'visible' })
      el.scrollTop = 0
      gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'expo.inOut' })
      gsap.fromTo(el.querySelectorAll('.pm__reveal'), { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, delay: 0.5, duration: 1, ease: 'expo.out' })
      setTimeout(() => el.querySelector('.pm__close')?.focus(), 600)
    } else if (shown) {
      gsap.to(el, {
        clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut',
        onComplete: () => gsap.set(el, { visibility: 'hidden' }),
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project])

  useEffect(() => {
    if (!project) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, onClose])

  const p = project || shown
  const idx = p ? projects.findIndex((x) => x.slug === p.slug) : -1
  const next = idx >= 0 ? projects[(idx + 1) % projects.length] : null
  const embed = getEmbed(p?.video)
  const toolName = (code) => toolList.find((t) => t.code === code)?.name || code

  return (
    <div className="pm" ref={panel} role="dialog" aria-modal="true" aria-label={p?.title} data-lenis-prevent>
      {p && (
        <>
          <div className="pm__bar">
            <span className="pm__crumb">Project {String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
            <button className="pm__close" onClick={onClose} aria-label="Close project">
              <span>Close</span> <X size={20} />
            </button>
          </div>

          <header className="pm__head">
            <span className="pm__cat pm__reveal">{p.category}</span>
            <h2 className="pm__title pm__reveal">{p.title}</h2>
            <p className="pm__summary pm__reveal serif">{p.summary}</p>
          </header>

          <div className="pm__meta pm__reveal">
            <div><span>Client</span><b>{p.client}</b></div>
            <div><span>Year</span><b>{p.year}</b></div>
            <div><span>Discipline</span><b>{p.category}</b></div>
            <div><span>Tools</span><b>{p.tools.map(toolName).join(', ')}</b></div>
          </div>

          <div className="pm__hero pm__reveal">
            {embed ? (
              embed.type === 'iframe' ? (
                <iframe src={embed.src.replace('autoplay=1', 'autoplay=0')} title={p.title} allow="fullscreen; picture-in-picture" allowFullScreen />
              ) : (
                <video src={embed.src} controls playsInline poster={p.cover || undefined} />
              )
            ) : (
              <Cover project={p} />
            )}
          </div>

          <div className="pm__body">
            <p className="pm__desc pm__reveal">{p.description}</p>
            {p.link && (
              <a className="btn btn--accent pm__reveal" href={p.link} target="_blank" rel="noreferrer">
                Visit project <ArrowUpRight size={18} />
              </a>
            )}
          </div>

          {(embed && p.cover) && (
            <div className="pm__gallery"><img src={p.cover} alt={`${p.title} cover`} loading="lazy" /></div>
          )}
          {p.gallery?.length > 0 && (
            <div className="pm__gallery">
              {p.gallery.map((src, i) => (
                <img key={src} src={src} alt={`${p.title} image ${i + 1}`} loading="lazy" />
              ))}
            </div>
          )}

          {next && next.slug !== p.slug && (
            <button className="pm__next" onClick={() => onSelect(next)} data-cursor="Next">
              <span className="pm__next-k">Next project</span>
              <span className="pm__next-t">{next.title}</span>
              <span className="pm__next-media"><Cover project={next} /></span>
            </button>
          )}
        </>
      )}
    </div>
  )
}
