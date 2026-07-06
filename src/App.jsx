import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import InfoBar from './components/InfoBar.jsx'
import Services from './components/Services.jsx'
import StudentCuts from './components/StudentCuts.jsx'
import About from './components/About.jsx'
import Gallery from './components/Gallery.jsx'
import Reviews from './components/Reviews.jsx'
import Location from './components/Location.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import MobileCTA from './components/MobileCTA.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <InfoBar />
        <div className="pole-line" aria-hidden="true" />
        <Services />
        <StudentCuts />
        <About />
        <Gallery />
        <Reviews />
        <div className="pole-line" aria-hidden="true" />
        <Location />
        <FAQ />
      </main>
      <Footer />
      <MobileCTA />
    </>
  )
}
