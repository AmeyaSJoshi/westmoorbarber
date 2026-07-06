import { useEffect, useRef } from 'react'

// Wraps children in an element that fades/slides in when scrolled into view.
// Pure CSS transitions — no animation library. Extra props (onClick, aria-*,
// etc.) are passed through to the rendered element.
export default function Reveal({ children, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
