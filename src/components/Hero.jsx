import { useEffect, useRef, useState } from 'react'
import { business } from '../data/site.js'

// Badge copy shifts with the time of day.
function timeBadge() {
  const h = new Date().getHours()
  if (h >= 5 && h < 11) return 'Fresh cuts before school and work'
  if (h >= 11 && h < 16) return 'Walk-ins rolling all afternoon'
  if (h >= 16 && h < 21) return 'Open till 8:30 tonight'
  return 'Back at 8:30 tomorrow morning'
}

// Chips in the three pole colors, thrown when the pole is clicked.
// Feedback for a deliberate user action, so it stays under reduced motion rules.
function PoleBurst() {
  const bits = Array.from({ length: 16 }, (_, i) => ({
    dx: (Math.random() * 2 - 1) * 150,
    dy: -60 - Math.random() * 150,
    rot: (Math.random() * 2 - 1) * 420,
    delay: Math.random() * 0.14,
    tone: ['red', 'white', 'blue'][i % 3],
  }))
  return (
    <span className="pole-burst" aria-hidden="true">
      {bits.map((b, i) => (
        <i
          key={i}
          className={`pole-chip tone-${b.tone}`}
          style={{
            '--dx': `${b.dx}px`,
            '--dy': `${b.dy}px`,
            '--rot': `${b.rot}deg`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </span>
  )
}

export default function Hero() {
  const heroRef = useRef(null)
  const [turbo, setTurbo] = useState(false)
  const [burst, setBurst] = useState(0)

  // Mouse parallax. Background, year, and pole drift at different depths
  // so the hero has real physical layering. Desktop pointers only.
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = heroRef.current
    if (!el) return
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--par-x', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3))
      el.style.setProperty('--par-y', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3))
    }
    el.addEventListener('mousemove', onMove, { passive: true })
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  const spinPole = () => {
    setTurbo(true)
    setBurst((b) => b + 1)
    setTimeout(() => setTurbo(false), 3000)
  }

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-bg">
        <img
          src="/images/interior-wide.jpg"
          alt="Inside Westmoor Barber Style Shop: vintage red barber chairs on a black-and-white checkered floor"
          fetchpriority="high"
        />
      </div>
      <div className="hero-grain" aria-hidden="true" />

      {/* Giant year set in the negative space behind the headline */}
      <span className="hero-year" aria-hidden="true">
        1963
      </span>

      {/* CSS recreation of the shop's real pole. Click it. */}
      <button
        type="button"
        className={`hero-pole${turbo ? ' turbo' : ''}`}
        onClick={spinPole}
        aria-label="Give the barber pole a spin"
        title="Give it a spin"
      >
        <span className="hero-pole-globe" />
        <span className="hero-pole-cap" />
        <span className="hero-pole-tube" />
        <span className="hero-pole-cap" />
        {burst > 0 && <PoleBurst key={burst} />}
      </button>

      <div className="container hero-content">
        <p className="hero-badge">{timeBadge()}</p>
        <h1 className="hero-title">
          <span className="hero-line">
            <span>Sunnyvale&rsquo;s</span>
          </span>
          <span className="hero-line">
            <span>
              barbershop<em>.</em>
            </span>
          </span>
        </h1>
        <p className="hero-sub">
          Clean cuts, fades, and classic barber service on Mary Ave since 1963. Walk in or call
          ahead.
        </p>
        <div className="hero-ctas">
          <a href={business.phoneHref} className="btn btn-primary">
            Call {business.phoneDisplay}
          </a>
          <a href="#prices" className="btn btn-outline">
            See prices
          </a>
        </div>
      </div>
    </section>
  )
}
