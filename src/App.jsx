import ScrollProgress from './components/ScrollProgress.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import InfoBar from './components/InfoBar.jsx'
import Ticker from './components/Ticker.jsx'
import Pricing from './components/Pricing.jsx'
import Fresh from './components/Fresh.jsx'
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
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <InfoBar />
        <Ticker />
        <Pricing />
        <Fresh />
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
