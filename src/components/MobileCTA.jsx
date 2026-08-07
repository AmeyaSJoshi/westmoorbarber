import { business } from '../data/site.js'
import { PhoneIcon, PinIcon } from './Icons.jsx'

// Sticky bottom bar on mobile. Call and directions always one tap away.
export default function MobileCTA() {
  return (
    <div className="mobile-cta">
      <a href={business.phoneHref} className="btn btn-primary">
        <PhoneIcon /> Call {business.phoneDisplay}
      </a>
      <a
        href={business.directionsUrl}
        className="btn btn-outline"
        target="_blank"
        rel="noopener noreferrer"
      >
        <PinIcon /> Directions
      </a>
    </div>
  )
}
