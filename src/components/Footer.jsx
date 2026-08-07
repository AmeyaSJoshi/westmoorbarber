import { business, navLinks } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <p className="footer-wordmark">Westmoor</p>
          <a href={business.phoneHref} className="btn btn-primary">
            Call {business.phoneDisplay}
          </a>
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <p className="footer-heading">The shop</p>
            <address>
              {business.address.street}
              <br />
              {business.address.city}, {business.address.state}
              <br />
              <a href={business.emailHref}>{business.email}</a>
            </address>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Hours</p>
            <p>
              {business.hours.long}
              <br />
              {business.hours.closed}
            </p>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <p className="footer-heading">Sections</p>
            <ul className="footer-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <p className="footer-heading">Area</p>
            <p>{business.nearbyLine}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {business.name}
          </span>
          <span>Serving Sunnyvale since {business.established}</span>
        </div>
      </div>
    </footer>
  )
}
