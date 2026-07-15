const items = [
  'Clean fades',
  'Classic cuts',
  'Beard trims',
  'Walk-ins welcome',
  'Since 1963',
  'One price, any style',
]

// Giant outlined-type marquee — scrolls the opposite way from the
// small info ticker. Decorative; pauses on hover.
export default function BigMarquee() {
  return (
    <div className="big-marquee" aria-hidden="true">
      <div className="big-marquee-track">
        {[...items, ...items].map((item, i) => (
          <span className="big-marquee-item" key={i}>
            {item}
            <span className="big-marquee-sep">✂</span>
          </span>
        ))}
      </div>
    </div>
  )
}
