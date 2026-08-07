import { useState } from 'react'
import { faqs } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section faq" id="faq">
      <div className="container faq-grid">
        <Reveal className="faq-head">
          <h2 className="section-title">
            Good to know
            <br />
            before you come in.
          </h2>
        </Reveal>

        <Reveal className="faq-list">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div className={`faq-item${isOpen ? ' open' : ''}`} key={faq.q}>
                <h3>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-panel" id={`faq-panel-${i}`} hidden={!isOpen}>
                  <p>{faq.a}</p>
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
