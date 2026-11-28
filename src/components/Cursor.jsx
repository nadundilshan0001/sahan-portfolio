import { useEffect, useRef, useState } from 'react'
import { gsap, finePointer } from '../lib/motion'

// Custom cursor: a dot that tracks precisely and a ring that lags behind.
// Any element with data-cursor="Label" grows the ring and shows the label.
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const [label, setLabel] = useState('')
  const [mode, setMode] = useState('') // '' | 'link' | 'label'

  useEffect(() => {
    if (!finePointer) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })

    let shown = false
    const move = (e) => {
      if (!shown) {
        shown = true
        gsap.set([dot.current, ring.current], { x: e.clientX, y: e.clientY })
        gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 })
      }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
    }
    const over = (e) => {
      const labelled = e.target.closest('[data-cursor]')
      if (labelled) {
        setLabel(labelled.dataset.cursor)
        setMode('label')
        return
      }
      if (e.target.closest('a, button, [role="button"], input, textarea')) {
        setMode('link')
        setLabel('')
        return
      }
      setMode('')
      setLabel('')
    }
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 })
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 })

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    document.addEventListener('pointerleave', leave)
    document.addEventListener('pointerenter', enter)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('pointerenter', enter)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  if (!finePointer) return null

  return (
    <>
      <div ref={ring} className={`cursor-ring ${mode ? 'is-' + mode : ''}`} aria-hidden="true">
        <span>{label}</span>
      </div>
      <div ref={dot} className={`cursor-dot ${mode ? 'is-' + mode : ''}`} aria-hidden="true" />
    </>
  )
}
