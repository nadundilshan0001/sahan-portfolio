import { useRef, useState } from 'react'
import { ArrowUpRight, ArrowUp, Copy, Check, Mail, Phone } from 'lucide-react'
import { SiBehance, SiInstagram, SiDribbble, SiYoutube, SiFacebook, SiWhatsapp } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'
import { gsap, useGSAP, scrollToTarget } from '../lib/motion'
import { site } from '../data/site'
import useClock from '../hooks/useClock'
import useFitText from '../hooks/useFitText'
import Magnetic from './Magnetic'

const brandIcons = {
  Behance: SiBehance,
  Instagram: SiInstagram,
  Dribbble: SiDribbble,
  YouTube: SiYoutube,
  Facebook: SiFacebook,
  WhatsApp: SiWhatsapp,
  LinkedIn: FaLinkedinIn,
}

export default function Contact() {
  const root = useRef(null)
  const giant = useRef(null)
  const [copied, setCopied] = useState(false)
  const time = useClock(site.timezone)
  useFitText(giant, '.footer__giant-inner')

  useGSAP(
    () => {
      gsap.from('.contact__title .line > span', {
        yPercent: 110, stagger: 0.12, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: '.contact__title', start: 'top 85%' },
      })
      gsap.from('.contact__orb-wrap', {
        scale: 0, rotate: -90, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: '.contact__title', start: 'top 70%' },
      })
      gsap.from('.footer__giant span', {
        yPercent: 100, stagger: 0.03, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: '.footer__giant', start: 'top bottom' },
      })
    },
    { scope: root }
  )

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  const socials = site.socials.filter((s) => s.url)
  const fullName = `${site.firstName} ${site.lastName}`

  return (
    <footer className="contact" id="contact" ref={root}>
      <div className="contact__top">
        <div className="section__label">
          <span>(07)</span>
          <span>Contact</span>
        </div>

        <h2 className="contact__title">
          <span className="line"><span>Got an idea?</span></span>
          <span className="line"><span>Let&rsquo;s make it</span></span>
          <span className="line"><span className="serif accent">unforgettable.</span></span>
        </h2>

        <Magnetic strength={0.3} className="contact__orb-wrap">
          <a className="contact__orb" href={`mailto:${site.email}`} data-cursor="Say hi">
            <span>Get in<br />touch</span>
            <ArrowUpRight size={30} />
          </a>
        </Magnetic>
      </div>

      <div className="contact__grid">
        <div className="contact__col">
          <span className="contact__k">Email</span>
          <div className="contact__email">
            <a href={`mailto:${site.email}`}><Mail size={20} /> {site.email}</a>
            <button onClick={copy} className="contact__copy" aria-label="Copy email address">
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          {site.phone && (
            <a className="contact__phone" href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={18} /> {site.phone}</a>
          )}
        </div>

        <div className="contact__col">
          <span className="contact__k">Socials</span>
          <ul className="contact__socials">
            {socials.map((s) => {
              const Icon = brandIcons[s.name]
              return (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="roll">
                    {Icon && <Icon size={16} />}
                    <span data-text={s.name}>{s.name}</span>
                    <ArrowUpRight size={16} className="contact__arrow" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="contact__col">
          <span className="contact__k">Local time</span>
          <span className="contact__time">{time} <small>{site.location}</small></span>
          <Magnetic>
            <button className="btn btn--ghost btn--sm" onClick={() => scrollToTarget(0)}>
              Back to top <ArrowUp size={16} />
            </button>
          </Magnetic>
        </div>
      </div>

      <div className="footer__giant" ref={giant} aria-hidden="true">
        <div className="footer__giant-inner">
          {fullName.split('').map((ch, i) => (
            <span key={i}>{ch === ' ' ? ' ' : ch}</span>
          ))}
        </div>
      </div>

      <div className="footer__bar">
        <span>&copy; {new Date().getFullYear()} {fullName}</span>
        <span>Designed with care. Built to move.</span>
      </div>
    </footer>
  )
}
