import { useEffect, useRef, useState } from 'react'
import { gsap, scrollToTarget, lenisRef } from '../lib/motion'
import { site } from '../data/site'
import useClock from '../hooks/useClock'
import Magnetic from './Magnetic'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const bar = useRef(null)
  const menu = useRef(null)
  const [open, setOpen] = useState(false)
  const time = useClock(site.timezone)

  // Hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = 0
    const onScroll = () => {
      const y = window.scrollY
      const hide = y > last && y > 200
      bar.current?.classList.toggle('is-hidden', hide && !open)
      bar.current?.classList.toggle('is-scrolled', y > 40)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  // Full-screen menu animation
  useEffect(() => {
    const m = menu.current
    if (!m) return
    if (open) {
      lenisRef.current?.stop()
      gsap.set(m, { visibility: 'visible' })
      gsap.fromTo(m, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.9, ease: 'expo.inOut' })
      gsap.fromTo(m.querySelectorAll('.menu__link span'), { yPercent: 110 }, { yPercent: 0, stagger: 0.06, delay: 0.35, duration: 0.8 })
      gsap.fromTo(m.querySelectorAll('.menu__foot > *'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.05, delay: 0.6 })
    } else {
      if (!document.documentElement.classList.contains('is-locked')) lenisRef.current?.start()
      gsap.to(m, {
        clipPath: 'circle(0% at 100% 0%)', duration: 0.7, ease: 'expo.inOut',
        onComplete: () => gsap.set(m, { visibility: 'hidden' }),
      })
    }
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    setTimeout(() => scrollToTarget(href), open ? 450 : 0)
  }

  return (
    <>
      <header className={`nav ${open ? 'is-menu' : ''}`} ref={bar}>
        <a href="#top" className="nav__logo" onClick={(e) => go(e, 0)} aria-label="Back to top">
          <span className="nav__mark">{site.initials}</span>
          <span className="nav__name">
            <span>{site.firstName} {site.lastName}</span>
            <span>{site.role}</span>
          </span>
        </a>

        <div className="nav__time">
          <i className="dot-live" /> {site.location} <b>{time}</b>
        </div>

        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => go(e, l.href)} className="roll">
              <span data-text={l.label}>{l.label}</span>
            </a>
          ))}
        </nav>

        <Magnetic strength={0.4}>
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <i /><i />
          </button>
        </Magnetic>
      </header>

      <div className="menu" ref={menu} aria-hidden={!open}>
        <div className="menu__links">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="menu__link" onClick={(e) => go(e, l.href)} tabIndex={open ? 0 : -1}>
              <span>
                <em>0{i + 1}</em>
                {l.label}
              </span>
            </a>
          ))}
        </div>
        <div className="menu__foot">
          <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>{site.email}</a>
          {site.socials.filter((s) => s.url).map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>{s.name}</a>
          ))}
        </div>
      </div>
    </>
  )
}
