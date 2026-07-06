import { business, navLinks } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>{business.name}</h3>
            <p className="footer-tag">Serving Sunnyvale since {business.established}</p>
            <address>
              {business.address.full}
              <br />
              <a href={business.phoneHref}>{business.phoneDisplay}</a>
              <br />
              <a href={business.emailHref}>{business.email}</a>
            </address>
            <p>
              {business.hours.long}
              <br />
              {business.hours.closed}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="footer-heading">Quick Links</p>
            <ul className="footer-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="footer-heading">Visit Us</p>
            <p>
              {business.walkIns}. {business.appointments}.
            </p>
            <div className="footer-ctas">
              <a href={business.phoneHref} className="btn btn-primary">
                Call Now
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
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </span>
          <span>{business.nearbyLine}</span>
        </div>
      </div>
    </footer>
  )
}
