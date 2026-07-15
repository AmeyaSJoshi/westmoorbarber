import { useEffect, useRef, useState } from 'react'
import { business } from '../data/site.js'
import OpenStatus from './OpenStatus.jsx'

// Badge copy shifts with the time of day.
function timeBadge() {
  const h = new Date().getHours()
  if (h >= 5 && h < 11) return 'Fresh cuts before school & work'
  if (h >= 11 && h < 16) return 'Walk-ins rolling all afternoon'
  if (h >= 16 && h < 21) return 'Open till 8:30 tonight'
  return 'See you tomorrow at 8:30 AM'
}

// Confetti of scissors and poles that erupts when the pole is clicked.
function PoleBurst() {
  const bits = Array.from({ length: 12 }, (_, i) => ({
    dx: (Math.random() * 2 - 1) * 130,
    dy: -50 - Math.random() * 130,
    rot: (Math.random() * 2 - 1) * 320,
    delay: Math.random() * 0.12,
    char: ['✂️', '💈', '✨'][i % 3],
  }))
  return (
    <span className="pole-burst" aria-hidden="true">
      {bits.map((b, i) => (
        <span
          key={i}
          style={{
            '--dx': `${b.dx}px`,
            '--dy': `${b.dy}px`,
            '--rot': `${b.rot}deg`,
            animationDelay: `${b.delay}s`,
          }}
        >
          {b.char}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const heroRef = useRef(null)
  const [turbo, setTurbo] = useState(false)
  const [burst, setBurst] = useState(0)

  // Mouse parallax — background, ghost year, pole, and content drift
  // at different depths. Desktop pointers only.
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
          alt="Inside Westmoor Barber Style Shop — vintage red barber chairs on a black-and-white checkered floor"
          fetchpriority="high"
        />
        <div className="hero-grain" aria-hidden="true" />
      </div>

      {/* Giant outlined year drifting behind the headline */}
      <span className="hero-ghost-wrap" aria-hidden="true">
        <span className="hero-ghost">1963</span>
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
        <span className="badge-1963">
          {timeBadge()} · Since {business.established}
        </span>
        <h1 className="hero-title">
          <span className="hero-line">
            <span>Sunnyvale&rsquo;s</span>
          </span>
          <span className="hero-line">
            <span>Neighborhood</span>
          </span>
          <span className="hero-line">
            <span>
              Barbershop<em className="hero-accent">.</em>
            </span>
          </span>
        </h1>
        <p className="hero-sub">
          Walk in or call ahead for clean cuts, fades, trims, and classic barber service in
          Sunnyvale, near Los Altos and Mountain View.
        </p>
        <div className="hero-ctas">
          <a href={business.phoneHref} className="btn btn-primary">
            Call {business.phoneDisplay}
          </a>
          <a href="#prices" className="btn btn-outline">
            See Prices
          </a>
          <a
            href={business.directionsUrl}
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions
          </a>
        </div>
        <ul className="hero-trust">
          <li className="hero-trust-pill">
            <OpenStatus />
          </li>
          <li>Since {business.established}</li>
          <li>{business.walkIns}</li>
          <li>{business.address.full}</li>
        </ul>
      </div>

      <a className="hero-scroll" href="#prices" aria-label="Scroll down to prices">
        <span className="hero-scroll-dot" />
      </a>
    </section>
  )
}
