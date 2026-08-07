import { business } from '../data/site.js'
import Reveal from './Reveal.jsx'

const points = [
  {
    head: 'Open early, open late',
    body: '8:30 in the morning to 8:30 at night, six days a week. Before work, after class, or on the way home.',
  },
  {
    head: 'Every style, one price',
    body: 'Fades, tapers, crops, classic cuts, lineups, and longer styles. Nothing on the list costs extra.',
  },
  {
    head: 'Cuts that grow out clean',
    body: 'Right on the day, and still right three weeks later. That is the part most shops skip.',
  },
  {
    head: 'Bringing friends?',
    body: 'Rolling through with a group, or coming on a packed Saturday? Call ahead and we will plan for it.',
  },
]

// Lifestyle section. Speaks to everyone with somewhere to be,
// which quietly includes students without labeling them.
export default function Fresh() {
  return (
    <section className="section fresh" id="fresh">
      <div className="container fresh-grid">
        <Reveal className="fresh-copy">
          <h2 className="section-title">
            Fresh for whatever
            <br />
            is next.
          </h2>
          <p className="section-intro">
            Some people come in before work. Some come in before first days, interviews, game days,
            dances, and photos. You leave the chair ready for it.
          </p>
          <div className="fresh-ctas">
            <a href={business.phoneHref} className="btn btn-primary">
              Call {business.phoneDisplay}
            </a>
            <a href="#gallery" className="btn btn-outline">
              See the shop
            </a>
          </div>
        </Reveal>

        <Reveal className="fresh-media" as="figure">
          <img
            src="/images/interior-chairs.jpg"
            alt="Red vintage barber chairs waiting for customers inside Westmoor Barber Style Shop"
            loading="lazy"
          />
          <figcaption>Two chairs, six days a week, since 1963.</figcaption>
        </Reveal>

        <Reveal className="fresh-points" as="dl">
          {points.map((point) => (
            <div className="fresh-point" key={point.head}>
              <dt>{point.head}</dt>
              <dd>{point.body}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
