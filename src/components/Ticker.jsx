import { business } from '../data/site.js'

const items = [
  'Walk-ins welcome',
  'One price, any style',
  `Since ${business.established}`,
  business.hours.display,
  business.address.full,
  business.phoneDisplay,
]

// Scrolling marquee strip. Decorative — the same info lives in the
// static info bar above it, so it's hidden from screen readers.
export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[...items, ...items].map((item, i) => (
          <span className="ticker-item" key={i}>
            {item}
            <span className="ticker-sep">✂</span>
          </span>
        ))}
      </div>
    </div>
  )
}
