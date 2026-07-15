import { useState } from 'react'
import { faqs } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section section-light" id="faq">
      <span className="section-ghost" aria-hidden="true">
        FAQ
      </span>
      <div className="container">
        <Reveal>
          <p className="section-kicker">Questions</p>
          <h2 className="section-title">Good to know before you come in.</h2>
        </Reveal>

        <div className="faq-list">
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
                    {faq.q}
                    <span className="faq-icon" aria-hidden="true">
                      +
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <p className="faq-a" id={`faq-panel-${i}`}>
                    {faq.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
