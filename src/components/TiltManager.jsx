import { useEffect } from 'react'

// Gives every element with the .tilt class a 3D tilt + moving glare
// that follows the mouse. One delegated listener for the whole page;
// desktop pointers only, skipped for reduced motion.
export default function TiltManager() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let current = null
    const reset = (el) => {
      el.style.setProperty('--tilt-x', '0deg')
      el.style.setProperty('--tilt-y', '0deg')
    }
    const onMove = (e) => {
      const el = e.target.closest?.('.tilt')
      if (current && current !== el) {
        reset(current)
        current = null
      }
      if (!el) return
      current = el
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`)
      el.style.setProperty('--tilt-y', `${(x * 6).toFixed(2)}deg`)
      el.style.setProperty('--glare-x', `${((x + 0.5) * 100).toFixed(1)}%`)
      el.style.setProperty('--glare-y', `${((y + 0.5) * 100).toFixed(1)}%`)
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  return null
}
