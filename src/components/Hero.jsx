import { business } from '../data/site.js'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <img
          src="/images/interior-wide.jpg"
          alt="Inside Westmoor Barber Style Shop — vintage red barber chairs on a black-and-white checkered floor"
          fetchpriority="high"
        />
      </div>
      <div className="container hero-content">
        <span className="badge-1963">Serving Sunnyvale Since {business.established}</span>
        <h1>Sunnyvale&rsquo;s Neighborhood Barbershop Since 1963.</h1>
        <p className="hero-sub">
          Walk in or call ahead for clean cuts, fades, trims, and classic barber service in
          Sunnyvale, near Los Altos and Mountain View.
        </p>
        <div className="hero-ctas">
          <a href={business.phoneHref} className="btn btn-primary">
            Call {business.phoneDisplay}
          </a>
          <a href="#services" className="btn btn-outline">
            View Services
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
          <li>Since {business.established}</li>
          <li>{business.walkIns}</li>
          <li>Open {business.hours.display}</li>
          <li>{business.address.full}</li>
        </ul>
      </div>
    </section>
  )
}
