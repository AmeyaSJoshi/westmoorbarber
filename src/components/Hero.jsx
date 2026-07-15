import { business } from '../data/site.js'
import OpenStatus from './OpenStatus.jsx'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <img
          src="/images/interior-wide.jpg"
          alt="Inside Westmoor Barber Style Shop — vintage red barber chairs on a black-and-white checkered floor"
          fetchpriority="high"
        />
        <div className="hero-grain" aria-hidden="true" />
      </div>

      {/* Giant outlined year drifting behind the headline */}
      <span className="hero-ghost" aria-hidden="true">
        1963
      </span>

      {/* CSS recreation of the shop's real pole — globe light and all */}
      <div className="hero-pole" aria-hidden="true">
        <span className="hero-pole-globe" />
        <span className="hero-pole-cap" />
        <span className="hero-pole-tube" />
        <span className="hero-pole-cap" />
      </div>

      <div className="container hero-content">
        <span className="badge-1963">Serving Sunnyvale Since {business.established}</span>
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
