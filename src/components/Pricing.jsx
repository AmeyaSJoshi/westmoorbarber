import { useState } from 'react'
import { business, pricing, styles } from '../data/site.js'
import Reveal from './Reveal.jsx'

// Interactive style picker — tap a style, read what it gets you.
// The point it makes quietly: every one of these is the same price.
function StylePicker() {
  const [active, setActive] = useState(0)

  return (
    <Reveal className="style-picker">
      <h3>Whatever you&rsquo;re going for, it&rsquo;s the same price.</h3>
      <div className="style-chips" role="tablist" aria-label="Popular styles">
        {styles.map((style, i) => (
          <button
            key={style.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`style-chip${i === active ? ' active' : ''}`}
            onClick={() => setActive(i)}
          >
            {style.name}
          </button>
        ))}
      </div>
      <p className="style-blurb" key={styles[active].name} role="tabpanel">
        {styles[active].blurb}
      </p>
    </Reveal>
  )
}

export default function Pricing() {
  const { haircut, senior } = pricing

  return (
    <section className="section section-light" id="prices">
      <span className="section-ghost" aria-hidden="true">
        Prices
      </span>
      <div className="container">
        <Reveal>
          <p className="section-kicker">Prices</p>
          <h2 className="section-title">The price list is short on purpose.</h2>
          <p className="section-intro">
            No tiers, no add-ons, no apps. Two prices — that&rsquo;s the whole menu, and it has
            been that way for a long time.
          </p>
        </Reveal>

        <div className="price-cards">
          <Reveal className="price-card price-card-main tilt" as="article">
            <div className="price-pole" aria-hidden="true" />
            <h3 className="price-name">{haircut.name}</h3>
            <p className="price-amount">{haircut.price}</p>
            <p className="price-desc">{haircut.description}</p>
            <div className="price-meta">
              <span>{haircut.duration}</span>
              <span>{haircut.note}</span>
            </div>
            <a href={business.phoneHref} className="btn btn-dark price-btn">
              Call {business.phoneDisplay}
            </a>
          </Reveal>

          <Reveal className="price-card tilt" as="article">
            <span className="price-save">Save $10</span>
            <h3 className="price-name">{senior.name}</h3>
            <p className="price-amount">{senior.price}</p>
            <p className="price-desc">{senior.description}</p>
            <div className="price-meta">
              <span>{senior.duration}</span>
              <span>{senior.note}</span>
            </div>
            <a href={business.phoneHref} className="btn btn-ghost-dark price-btn">
              Call to Book
            </a>
          </Reveal>
        </div>

        <StylePicker />

        <p className="services-note">
          Prices shown are typical — call {business.phoneDisplay} to confirm current pricing.
        </p>
      </div>
    </section>
  )
}
