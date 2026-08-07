import { business } from '../data/site.js'
import { PhoneIcon, PinIcon, ClockIcon, WalkIcon } from './Icons.jsx'
import OpenStatus from './OpenStatus.jsx'

// The four facts a walk-in customer actually needs, directly under the hero.
export default function InfoBar() {
  return (
    <div className="infobar" role="complementary" aria-label="Shop details">
      <div className="container infobar-inner">
        <div className="infobar-status">
          <OpenStatus />
        </div>

        <a
          className="infobar-item"
          href={business.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <PinIcon />
          <span>
            <strong>{business.address.street}</strong>
            {business.address.city}, {business.address.state}
          </span>
        </a>

        <a className="infobar-item" href={business.phoneHref}>
          <PhoneIcon />
          <span>
            <strong>{business.phoneDisplay}</strong>
            {business.appointments}
          </span>
        </a>

        <span className="infobar-item">
          <ClockIcon />
          <span>
            <strong>{business.hours.short}</strong>
            {business.hours.closed}
          </span>
        </span>

        <span className="infobar-item">
          <WalkIcon />
          <span>
            <strong>{business.walkIns}</strong>
            No app, no online booking
          </span>
        </span>
      </div>
    </div>
  )
}
