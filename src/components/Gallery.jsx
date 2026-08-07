import { useEffect, useState } from 'react'
import { gallery } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function Gallery() {
  const [lightbox, setLightbox] = useState(-1)
  const isOpen = lightbox >= 0

  const close = () => setLightbox(-1)
  const step = (dir) => setLightbox((i) => (i + dir + gallery.length) % gallery.length)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <Reveal className="gallery-head">
          <p className="section-kicker">The shop</p>
          <h2 className="section-title">Take a look around.</h2>
          <p className="section-intro">
            Real photos of the real shop: the chairs, the pole, and the storefront on Mary Ave.
          </p>
        </Reveal>

        <div className="gallery-grid">
          {gallery.map((photo, i) => (
            <Reveal
              key={photo.src}
              as="button"
              type="button"
              className={`gallery-item${photo.featured ? ' is-featured' : ''}`}
              onClick={() => setLightbox(i)}
              aria-label={`View larger: ${photo.caption}`}
            >
              <span className="gallery-frame">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </span>
              <span className="gallery-caption">{photo.caption}</span>
            </Reveal>
          ))}
        </div>
      </div>

      {isOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={gallery[lightbox].caption}
          onClick={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={close}
            aria-label="Close photo viewer"
          >
            Close
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={() => step(-1)}
            aria-label="Previous photo"
          >
            <span aria-hidden="true">&#8249;</span>
          </button>
          <figure className="lightbox-figure">
            <img src={gallery[lightbox].src} alt={gallery[lightbox].alt} />
            <figcaption className="lightbox-caption">{gallery[lightbox].caption}</figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={() => step(1)}
            aria-label="Next photo"
          >
            <span aria-hidden="true">&#8250;</span>
          </button>
        </div>
      )}
    </section>
  )
}
