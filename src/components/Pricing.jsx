import { business, pricing, styles } from '../data/site.js'
import Reveal from './Reveal.jsx'

// The price board. This is the one section that inverts to light:
// it is the wall sign, and it is the moment the visitor decides.
export default function Pricing() {
  const { haircut, senior } = pricing

  return (
    <section className="section board" id="prices">
      <div className="container">
        <Reveal className="board-head">
          <p className="section-kicker">Price board</p>
          <h2 className="board-title">Two prices. That is the whole menu.</h2>
        </Reveal>

        <div className="board-rows">
          <Reveal className="board-row" as="article">
            <h3 className="board-name">{haircut.name}</h3>
            <p className="board-amount">
              <span className="board-currency">$</span>
              {haircut.price}
            </p>
            <p className="board-desc">{haircut.description}</p>
            <p className="board-meta">
              {haircut.duration}
              <span className="board-rule" aria-hidden="true" />
              {haircut.note}
            </p>
          </Reveal>

          <Reveal className="board-row is-senior" as="article">
            <h3 className="board-name">
              {senior.name}
              <span className="board-flag">$10 less</span>
            </h3>
            <p className="board-amount">
              <span className="board-currency">$</span>
              {senior.price}
            </p>
            <p className="board-desc">{senior.description}</p>
            <p className="board-meta">
              {senior.duration}
              <span className="board-rule" aria-hidden="true" />
              {senior.note}
            </p>
          </Reveal>
        </div>

        <Reveal className="board-covers">
          <p className="board-covers-label">One price covers all of it</p>
          <ul className="board-tags">
            {styles.map((style) => (
              <li key={style}>{style}</li>
            ))}
          </ul>
        </Reveal>

        <div className="board-foot">
          <p className="board-note">
            Prices shown are typical. Call to confirm current pricing before you come in.
          </p>
          <a href={business.phoneHref} className="btn btn-invert">
            Call {business.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}
