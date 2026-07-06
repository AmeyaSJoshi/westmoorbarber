import { business, services } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function Services() {
  return (
    <section className="section section-light" id="services">
      <div className="container">
        <Reveal>
          <p className="section-kicker">Service Menu</p>
          <h2 className="section-title">Classic cuts, clean fades, and a chair for every generation.</h2>
          <p className="section-intro">
            No gimmicks — just good barbering at fair prices. Walk in when a chair is open, or call{' '}
            <a href={business.phoneHref}>{business.phoneDisplay}</a> to set a time.
          </p>
        </Reveal>

        <div className="services-grid">
          {services.map((service) => (
            <Reveal key={service.name} className="service-card" as="article">
              {service.badge && <span className="service-badge">{service.badge}</span>}
              <div className="service-card-top">
                <h3 className="service-name">{service.name}</h3>
                <span className="service-price">{service.price}</span>
              </div>
              <p className="service-desc">{service.description}</p>
              <div className="service-meta">
                <span className="service-duration">~{service.duration}</span>
                {service.cta === 'call' ? (
                  <a className="service-cta" href={business.phoneHref}>
                    Call to Book →
                  </a>
                ) : (
                  <span className="service-cta">Walk In</span>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <p className="services-note">
          Prices shown are typical — call {business.phoneDisplay} to confirm current pricing.
        </p>
      </div>
    </section>
  )
}
