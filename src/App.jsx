import { useEffect } from 'react'
import IntroCurtain from './components/IntroCurtain.jsx'
import Cursor from './components/Cursor.jsx'
import TiltManager from './components/TiltManager.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import InfoBar from './components/InfoBar.jsx'
import Ticker from './components/Ticker.jsx'
import Pricing from './components/Pricing.jsx'
import Fresh from './components/Fresh.jsx'
import About from './components/About.jsx'
import BigMarquee from './components/BigMarquee.jsx'
import Gallery from './components/Gallery.jsx'
import ShaveReveal from './components/ShaveReveal.jsx'
import Reviews from './components/Reviews.jsx'
import Location from './components/Location.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import MobileCTA from './components/MobileCTA.jsx'

export default function App() {
  // When the visitor switches tabs, the title calls them back.
  useEffect(() => {
    const original = document.title
    const onVisibility = () => {
      document.title = document.hidden ? '✂️ Your chair is waiting — Westmoor Barber' : original
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      document.title = original
    }
  }, [])

  return (
    <>
      <IntroCurtain />
      <Cursor />
      <TiltManager />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <InfoBar />
        <Ticker />
        <Pricing />
        <Fresh />
        <About />
        <BigMarquee />
        <Gallery />
        <ShaveReveal />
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
