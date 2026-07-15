import { business, reviews } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function Reviews() {
  return (
    <section className="section section-light" id="reviews">
      <span className="section-ghost" aria-hidden="true">
        Locals
      </span>
      <div className="container">
        <Reveal>
          <p className="section-kicker">Community</p>
          <h2 className="section-title">Trusted by generations of local customers.</h2>
          <p className="section-intro">
            Students, families, professionals, and longtime regulars — here&rsquo;s what keeps the
            neighborhood coming back.
          </p>
        </Reveal>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <Reveal key={review.name} as="blockquote" className="review-card">
              <span className="review-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <p className="review-text">&ldquo;{review.text}&rdquo;</p>
              <footer className="review-who">
                <strong>{review.name}</strong>
                <span>{review.detail}</span>
              </footer>
            </Reveal>
          ))}
        </div>

        <p className="reviews-trust">
          Trusted by Sunnyvale since {business.established}.
        </p>
      </div>
    </section>
  )
}
