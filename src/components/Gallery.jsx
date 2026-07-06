import { gallery } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function Gallery() {
  return (
    <section className="section section-dark" id="gallery">
      <div className="container">
        <Reveal>
          <p className="section-kicker">The Shop</p>
          <h2 className="section-title">Take a look around.</h2>
          <p className="section-intro">
            Real photos of the real shop — the chairs, the pole, and the storefront on Mary Ave.
            Every photo below was taken at Westmoor.
          </p>
        </Reveal>

        <div className="gallery-grid">
          {gallery.map((photo) => (
            <Reveal
              key={photo.src}
              as="figure"
              className={`gallery-item${photo.featured ? ' is-featured' : ''}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="gallery-tag">{photo.category}</span>
              <figcaption className="gallery-caption">{photo.caption}</figcaption>
            </Reveal>
          ))}
        </div>

        <p className="gallery-note">
          Fresh-cut photos — fades, tapers, student cuts, and beard work — coming soon. Stop by and
          yours could be up here.
        </p>
      </div>
    </section>
  )
}
