import { business } from '../data/site.js'
import Reveal from './Reveal.jsx'

export default function StudentCuts() {
  return (
    <section className="section section-dark student" id="student-cuts">
      <div className="container student-grid">
        <Reveal>
          <p className="section-kicker">Student Cuts</p>
          <h2 className="section-title">Fresh cuts for school, weekends, and everything after.</h2>
          <p className="section-intro">
            A lot of the chairs here are filled by high school students — and that&rsquo;s exactly how
            we like it. Fades, tapers, textured cuts, lineups, longer styles, or a straight classic
            cut: tell us what you&rsquo;re going for and we&rsquo;ll get it right.
          </p>
          <ul className="student-list">
            <li>After-school and weekend cuts — open until 8:30 PM, Monday through Saturday</li>
            <li>Fades, tapers, textured crops, lineups, and classic cuts</li>
            <li>Sharp for school events, dances, sports, photos, interviews — or just because</li>
            <li>Walk-ins welcome when a chair is open</li>
            <li>Coming with friends or before a busy weekend? Call ahead and we&rsquo;ll plan for it</li>
          </ul>
          <div className="student-ctas">
            <a href={business.phoneHref} className="btn btn-primary">
              Call for a Student Cut
            </a>
            <a href="#gallery" className="btn btn-outline">
              View Popular Cuts
            </a>
          </div>
        </Reveal>

        <Reveal className="student-card" as="aside">
          <img
            src="/images/interior-chairs.jpg"
            alt="Red vintage barber chairs waiting for customers inside Westmoor Barber Style Shop"
            loading="lazy"
          />
          <div className="student-card-body">
            <h3>Before school. After practice. Before the weekend.</h3>
            <p>
              We&rsquo;ve cut hair for generations of Sunnyvale students. Same chairs, same
              standards — cuts that look right the day of and grow out clean.
            </p>
            <div className="student-times">
              <span>Mornings from 8:30</span>
              <span>After school</span>
              <span>Saturdays</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
