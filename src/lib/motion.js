import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
gsap.defaults({ ease: 'power3.out', duration: 1 })

export const reducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const finePointer =
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

// Shared Lenis instance (set in App)
export const lenisRef = { current: null }

export function scrollToTarget(target) {
  if (lenisRef.current) {
    lenisRef.current.scrollTo(target, { duration: 1.6 })
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' })
    else el?.scrollIntoView({ behavior: 'smooth' })
  }
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
