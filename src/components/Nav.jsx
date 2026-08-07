import { useState } from 'react'
import { business, navLinks } from '../data/site.js'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#home" className="nav-brand" onClick={() => setOpen(false)}>
          <span className="nav-mark" aria-hidden="true" />
          <span className="nav-brand-text">
            <span className="nav-brand-name">Westmoor</span>
            <span className="nav-brand-sub">Barber Style Shop</span>
          </span>
        </a>

        <nav className="nav-links-wrap" aria-label="Main navigation">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a href={business.phoneHref} className="btn btn-primary nav-call">
            Call
          </a>
          <button
            type="button"
            className={`nav-toggle${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <div className="nav-mobile" id="mobile-menu">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="nav-mobile-note">
            {business.walkIns}
            <br />
            {business.hours.display}
          </p>
        </div>
      )}
    </header>
  )
}
