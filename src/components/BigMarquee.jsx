const items = [
  'Clean fades',
  'Classic cuts',
  'Lineups',
  'Walk-ins welcome',
  'Since 1963',
  'One price, any style',
]

// The page's one marquee. Oversized outline type banding the page in half,
// carrying what the shop does. Pauses on hover, stills under reduced motion.
export default function BigMarquee() {
  return (
    <div className="big-marquee" aria-hidden="true">
      <div className="big-marquee-track">
        {[...items, ...items].map((item, i) => (
          <span className="big-marquee-item" key={i}>
            {item}
            <span className="big-marquee-sep" />
          </span>
        ))}
      </div>
    </div>
  )
}
