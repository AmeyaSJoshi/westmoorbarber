import { useEffect, useRef } from 'react'

// Decorative scissors that trail the pointer on desktop. The native
// cursor stays visible — this is garnish, not a replacement.
export default function Cursor() {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    el.style.display = 'block'

    let x = -40
    let y = -40
    let targetX = x
    let targetY = y
    let raf

    let running = false

    const loop = () => {
      x += (targetX - x) * 0.16
      y += (targetY - y) * 0.16
      el.style.transform = `translate(${x}px, ${y}px)`
      // Sleep once the trail has caught up, until the next mousemove.
      if (Math.abs(targetX - x) + Math.abs(targetY - y) < 0.3) {
        running = false
        return
      }
      raf = requestAnimationFrame(loop)
    }
    const onMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!running) {
        running = true
        raf = requestAnimationFrame(loop)
      }
    }
    const onOver = (e) => {
      el.classList.toggle('on-link', !!e.target.closest?.('a, button'))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="cursor-scissors" ref={ref} aria-hidden="true">
      <span className="cursor-glyph">✂</span>
    </div>
  )
}
