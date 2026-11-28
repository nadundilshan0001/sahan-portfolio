import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP, finePointer, ScrollTrigger } from '../lib/motion'
import { projects, categories } from '../data/projects'
import { Cover } from './ArtCover'

export default function Archive({ onOpen }) {
  const root = useRef(null)
  const preview = useRef(null)
  const [filter, setFilter] = useState('All')
  const [hovered, setHovered] = useState(null)

  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const usedCats = categories.filter((c) => c === 'All' || projects.some((p) => p.category === c))

  useGSAP(
    () => {
      gsap.from('.archive__title .line > span', {
        yPercent: 110, stagger: 0.1, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    },
    { scope: root }
  )

  // Re-animate rows whenever the filter changes
  useGSAP(
    () => {
      gsap.fromTo('.arow', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.7, clearProps: 'transform' })
      ScrollTrigger.refresh()
    },
    { scope: root, dependencies: [filter] }
  )

  // Floating preview that follows the pointer over the list
  useEffect(() => {
    if (!finePointer) return
    const el = preview.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
    const rTo = gsap.quickTo(el, 'rotate', { duration: 0.8, ease: 'power3' })
    let lastX = 0
    const move = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
      rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6))
      lastX = e.clientX
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useEffect(() => {
    if (!finePointer) return
    gsap.to(preview.current, { scale: hovered ? 1 : 0, opacity: hovered ? 1 : 0, duration: 0.5, ease: 'expo.out' })
  }, [hovered])

  const active = projects.find((p) => p.slug === hovered)

  return (
    <section className="archive section" id="archive" ref={root}>
      <div className="archive__head">
        <div className="section__label">
          <span>(03)</span>
          <span>Archive</span>
        </div>
        <h2 className="archive__title">
          <span className="line"><span>All</span></span>
          <span className="line"><span className="serif accent">projects</span> <sup>{String(projects.length).padStart(2, '0')}</sup></span>
        </h2>
      </div>

      <div className="filters" role="tablist" aria-label="Filter projects">
        {usedCats.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            className={`chip ${filter === c ? 'is-active' : ''}`}
            onClick={() => setFilter(c)}
          >
            {c}
            <sup>{c === 'All' ? projects.length : projects.filter((p) => p.category === c).length}</sup>
          </button>
        ))}
      </div>

      <ul className="archive__list" onPointerLeave={() => setHovered(null)}>
        <li className="arow arow--head" aria-hidden="true">
          <span>No.</span><span>Project</span><span>Category</span><span>Tools</span><span>Year</span><span />
        </li>
        {list.map((p) => (
          <li key={p.slug} className="arow">
            <button
              className="arow__btn"
              onClick={() => onOpen(p)}
              onPointerEnter={() => setHovered(p.slug)}
              data-cursor="Open"
            >
              <span className="arow__num">{String(projects.indexOf(p) + 1).padStart(2, '0')}</span>
              <span className="arow__title">{p.title}</span>
              <span className="arow__cat">{p.category}</span>
              <span className="arow__tools">{p.tools.join(' · ')}</span>
              <span className="arow__year">{p.year}</span>
              <span className="arow__arrow"><ArrowUpRight size={22} /></span>
              <span className="arow__thumb" aria-hidden="true"><Cover project={p} /></span>
            </button>
          </li>
        ))}
      </ul>

      {finePointer && (
        <div className="archive__preview" ref={preview} aria-hidden="true">
          {projects.map((p) => (
            <div key={p.slug} className={`archive__preview-item ${active?.slug === p.slug ? 'is-on' : ''}`}>
              <Cover project={p} />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
