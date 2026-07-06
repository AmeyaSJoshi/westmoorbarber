import { business } from '../data/site.js'
import Reveal from './Reveal.jsx'

const yearsOpen = new Date().getFullYear() - business.established

export default function About() {
  return (
    <section className="section section-cream" id="about">
      <div className="container about-grid">
        <Reveal className="about-photo">
          <img
            src="/images/owner-pole.jpg"
            alt="The barber at Westmoor Barber Style Shop standing by the shop's barber pole, giving a thumbs up"
            loading="lazy"
          />
          <div className="about-photo-badge" aria-hidden="true">
            <strong>1963</strong>
            <span>Serving Sunnyvale Since</span>
          </div>
        </Reveal>

        <Reveal className="about-copy">
          <p className="section-kicker">Our Story</p>
          <h2 className="section-title">Old-school service. Modern cuts.</h2>
          <p>
            Since 1963, <strong>Westmoor Barber Style Shop</strong> has been part of the Sunnyvale
            community. Generations of customers have come through the door for clean cuts, honest
            service, and the kind of neighborhood barbershop experience that never goes out of
            style.
          </p>
          <p>
            From students and families to professionals and longtime regulars, the shop is built
            around one thing: <strong>getting the details right</strong>. The barber pole out front
            still lights up, the chairs are the real thing, and every cut gets the time it needs.
          </p>
          <p>
            Customers come from Sunnyvale, Los Altos, Mountain View, and the surrounding area —
            many of them second- and third-generation. Walk in, take a seat, and you&rsquo;ll see
            why.
          </p>
          <div className="about-stats">
            <div className="about-stat">
              <strong>{yearsOpen}+</strong>
              <span>Years in Sunnyvale</span>
            </div>
            <div className="about-stat">
              <strong>3</strong>
              <span>Generations of Regulars</span>
            </div>
            <div className="about-stat">
              <strong>6</strong>
              <span>Days a Week</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
