import { business } from '../data/site.js'
import Reveal from './Reveal.jsx'

// Lifestyle section — speaks to everyone with somewhere to be,
// which quietly includes students without labeling them.
export default function Fresh() {
  return (
    <section className="section section-dark fresh" id="fresh">
      <span className="section-ghost" aria-hidden="true">
        Fresh
      </span>
      <div className="container fresh-grid">
        <Reveal>
          <p className="section-kicker">The Standard</p>
          <h2 className="section-title">Fresh for whatever&rsquo;s next.</h2>
          <p className="section-intro">
            Some people come in before work. Some come in before first days, interviews, game
            days, dances, and photos. Whatever&rsquo;s on the calendar, you leave the chair ready
            for it.
          </p>
          <ul className="fresh-list">
            <li>Open early and late — 8:30 AM to 8:30 PM, six days a week</li>
            <li>Fades, tapers, crops, classic cuts, and longer styles</li>
            <li>Cuts that look right the day of and grow out clean</li>
            <li>Rolling through with friends or on a packed Saturday? Call ahead and we&rsquo;ll plan for it</li>
          </ul>
          <div className="fresh-ctas">
            <a href={business.phoneHref} className="btn btn-primary">
              Call Ahead
            </a>
            <a href="#gallery" className="btn btn-outline">
              See the Shop
            </a>
          </div>
        </Reveal>

        <Reveal className="fresh-card" as="aside">
          <img
            src="/images/interior-chairs.jpg"
            alt="Red vintage barber chairs waiting for customers inside Westmoor Barber Style Shop"
            loading="lazy"
          />
          <div className="fresh-card-body">
            <h3>Before school. After work. Before the weekend.</h3>
            <p>
              Same chairs, same standards since 1963 — with cuts that keep up with right now.
            </p>
            <div className="fresh-times">
              <span>Early bird 8:30</span>
              <span>After class or work</span>
              <span>Saturday reset</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
