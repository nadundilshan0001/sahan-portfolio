import { useLayoutEffect } from 'react'

// Scales each element matching `selector` inside `ref` so it spans the container width.
export default function useFitText(ref, selector) {
  useLayoutEffect(() => {
    const box = ref.current
    if (!box) return
    const fit = () => {
      const W = box.clientWidth
      box.querySelectorAll(selector).forEach((el) => {
        el.style.fontSize = '100px'
        const w = el.getBoundingClientRect().width
        if (w) el.style.fontSize = `${(100 * W) / w}px`
      })
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(box)
    return () => ro.disconnect()
  }, [ref, selector])
}
