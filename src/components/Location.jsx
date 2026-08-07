import { business } from '../data/site.js'
import { PhoneIcon, PinIcon, ClockIcon, MailIcon, WalkIcon } from './Icons.jsx'
import OpenStatus from './OpenStatus.jsx'
import Reveal from './Reveal.jsx'

const rows = [
  {
    Icon: PinIcon,
    label: 'Address',
    value: business.address.full,
    href: business.directionsUrl,
    external: true,
    sub: 'Easy parking right out front',
  },
  {
    Icon: PhoneIcon,
    label: 'Phone',
    value: business.phoneDisplay,
    href: business.phoneHref,
    sub: business.appointments,
  },
  {
    Icon: MailIcon,
    label: 'Email',
    value: business.email,
    href: business.emailHref,
  },
  {
    Icon: ClockIcon,
    label: 'Hours',
    value: business.hours.long,
    sub: business.hours.closed,
  },
  {
    Icon: WalkIcon,
    label: 'Walk-ins',
    value: 'Welcome any time a chair is open',
    sub: `Nearby: ${business.nearbyCities.join(', ')}, and surrounding cities`,
  },
]

export default function Location() {
  return (
    <section className="section location" id="location">
      <div className="container">
        <Reveal className="location-head">
          <h2 className="section-title">On Mary Ave in Sunnyvale.</h2>
          <p className="section-intro">{business.nearbyLine}</p>
          <div className="location-status">
            <OpenStatus />
          </div>
        </Reveal>

        <div className="location-grid">
          <Reveal className="location-details">
            {rows.map(({ Icon, label, value, href, external, sub }) => (
              <div className="location-row" key={label}>
                <Icon />
                <div>
                  <span className="location-label">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      {...(external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {value}
                    </a>
                  ) : (
                    <p>{value}</p>
                  )}
                  {sub && <small>{sub}</small>}
                </div>
              </div>
            ))}

            <div className="location-ctas">
              <a href={business.phoneHref} className="btn btn-primary">
                Call {business.phoneDisplay}
              </a>
              <a
                href={business.directionsUrl}
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions
              </a>
            </div>
          </Reveal>

          <Reveal className="location-map">
            <figure className="location-map-photo">
              <img
                src="/images/storefront.jpg"
                alt="The Westmoor Barber Style Shop storefront with its neon OPEN sign and barber pole"
                loading="lazy"
              />
            </figure>
            {/* Replace mapEmbedUrl in src/data/site.js with the official
                Google Maps embed link (Share > Embed a map) if needed. */}
            <iframe
              src={business.mapEmbedUrl}
              title={`Map to ${business.name}, ${business.address.full}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
