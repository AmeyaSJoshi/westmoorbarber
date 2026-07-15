import { business } from '../data/site.js'
import { PhoneIcon, PinIcon, ClockIcon, MailIcon, WalkIcon } from './Icons.jsx'
import OpenStatus from './OpenStatus.jsx'
import Reveal from './Reveal.jsx'

export default function Location() {
  return (
    <section className="section section-dark" id="location">
      <span className="section-ghost" aria-hidden="true">
        Visit
      </span>
      <div className="container">
        <Reveal>
          <p className="section-kicker">Find Us</p>
          <h2 className="section-title">On Mary Ave in Sunnyvale.</h2>
          <p className="section-intro">{business.nearbyLine}</p>
        </Reveal>

        <div className="location-grid">
          <Reveal className="location-details">
            <div className="location-row">
              <PinIcon />
              <div>
                <strong>Address</strong>
                <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer">
                  {business.address.full}
                </a>
              </div>
            </div>
            <div className="location-row">
              <PhoneIcon />
              <div>
                <strong>Phone</strong>
                <a href={business.phoneHref}>{business.phoneDisplay}</a>
                <small>{business.appointments}</small>
              </div>
            </div>
            <div className="location-row">
              <MailIcon />
              <div>
                <strong>Email</strong>
                <a href={business.emailHref}>{business.email}</a>
              </div>
            </div>
            <div className="location-row">
              <ClockIcon />
              <div>
                <strong>Hours</strong>
                <p>{business.hours.long}</p>
                <small>{business.hours.closed}</small>
                <div className="location-open">
                  <OpenStatus />
                </div>
              </div>
            </div>
            <div className="location-row">
              <WalkIcon />
              <div>
                <strong>Walk-ins</strong>
                <p>{business.walkIns} — no online booking needed.</p>
                <small>Nearby: {business.nearbyCities.join(', ')}, and surrounding cities</small>
              </div>
            </div>

            <div className="location-ctas">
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
              <a href={business.emailHref} className="btn btn-outline">
                Email Us
              </a>
            </div>
          </Reveal>

          <Reveal className="location-map">
            <div className="location-map-photo">
              <img
                src="/images/storefront.jpg"
                alt="The Westmoor Barber Style Shop storefront with its neon OPEN sign and barber pole"
                loading="lazy"
              />
            </div>
            {/* Replace mapEmbedUrl in src/data/site.js with the official
                Google Maps embed link (Share > Embed a map) if needed. */}
            <iframe
              src={business.mapEmbedUrl}
              title={`Map to ${business.name}, ${business.address.full}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className="location-map-link"
              href={business.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
