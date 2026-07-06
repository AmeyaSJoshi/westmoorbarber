import { business } from '../data/site.js'
import { PhoneIcon, PinIcon, ClockIcon, WalkIcon } from './Icons.jsx'

export default function InfoBar() {
  return (
    <div className="infobar" role="complementary" aria-label="Quick shop info">
      <div className="container infobar-inner">
        <a
          className="infobar-item"
          href={business.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <PinIcon /> {business.address.full}
        </a>
        <a className="infobar-item" href={business.phoneHref}>
          <PhoneIcon /> {business.phoneDisplay}
        </a>
        <span className="infobar-item">
          <ClockIcon /> {business.hours.display}
        </span>
        <span className="infobar-item">
          <WalkIcon /> {business.walkIns} · {business.appointments}
        </span>
      </div>
    </div>
  )
}
