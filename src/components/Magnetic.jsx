import { useEffect, useRef } from 'react'
import { gsap, finePointer } from '../lib/motion'

// Wraps a single element and pulls it toward the pointer while hovered.
export default function Magnetic({ children, strength = 0.35, className = '' }) {
  const el = useRef(null)

  useEffect(() => {
    if (!finePointer) return
    const node = el.current
    const xTo = gsap.quickTo(node, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(node, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
    const move = (e) => {
      const r = node.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const reset = () => { xTo(0); yTo(0) }
    node.addEventListener('pointermove', move)
    node.addEventListener('pointerleave', reset)
    return () => {
      node.removeEventListener('pointermove', move)
      node.removeEventListener('pointerleave', reset)
    }
  }, [strength])

  return (
    <div ref={el} className={`magnetic ${className}`}>
      {children}
    </div>
  )
}
