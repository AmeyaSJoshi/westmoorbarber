import { useEffect, useRef, useState } from 'react'
import { business } from '../data/site.js'
import Reveal from './Reveal.jsx'

const yearsOpen = new Date().getFullYear() - business.established

// Counts up when scrolled into view, easing out near the end.
// Motivated: the number is the argument, so it earns the attention.
function CountUp({ end, suffix = '' }) {
  const ref = useRef(null)
  // The real number is the resting state. The count-up is an enhancement
  // layered on top, so no timing path can ever strand this at zero:
  // rAF is frozen in background tabs and IntersectionObserver does not
  // deliver for hidden documents.
  const [value, setValue] = useState(end)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 1400
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1)
          setValue(Math.round(end * (1 - Math.pow(1 - t, 3))))
          if (t < 1) requestAnimationFrame(tick)
          else setValue(end)
        }
        setValue(0)
        requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [end])

  return (
    <strong ref={ref}>
      {value}
      {suffix}
    </strong>
  )
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <Reveal className="about-copy">
          <h2 className="section-title">Old-school service. Modern cuts.</h2>
          <p>
            Since 1963, <strong>Westmoor Barber Style Shop</strong> has been part of the Sunnyvale
            community. Generations of customers have come through the door for clean cuts, honest
            service, and the kind of neighborhood barbershop that never goes out of style.
          </p>
          <p>
            From students and families to professionals and longtime regulars, the shop is built
            around one thing: <strong>getting the details right</strong>. The pole out front still
            lights up, the chairs are the real thing, and every cut gets the time it needs.
          </p>
          <p>
            Customers come from Sunnyvale, Los Altos, and Mountain View, many of them second and
            third generation. Walk in, take a seat, and you&rsquo;ll see why.
          </p>
        </Reveal>

        <Reveal className="about-photo" as="figure">
          <img
            src="/images/owner-pole.jpg"
            alt="The barber at Westmoor Barber Style Shop standing by the shop's barber pole, giving a thumbs up"
            loading="lazy"
          />
        </Reveal>

        <Reveal className="about-stats">
          <div className="about-stat">
            <CountUp end={yearsOpen} suffix="+" />
            <span>Years on Mary Ave</span>
          </div>
          <div className="about-stat">
            <CountUp end={3} />
            <span>Generations of regulars</span>
          </div>
          <div className="about-stat">
            <CountUp end={6} />
            <span>Days a week</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
