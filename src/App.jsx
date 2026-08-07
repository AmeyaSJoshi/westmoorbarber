import { useEffect } from 'react'
import IntroCurtain from './components/IntroCurtain.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import InfoBar from './components/InfoBar.jsx'
import Pricing from './components/Pricing.jsx'
import Fresh from './components/Fresh.jsx'
import About from './components/About.jsx'
import BigMarquee from './components/BigMarquee.jsx'
import Gallery from './components/Gallery.jsx'
import Location from './components/Location.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import MobileCTA from './components/MobileCTA.jsx'

export default function App() {
  // When the visitor switches tabs, the title calls them back.
  useEffect(() => {
    const original = document.title
    const onVisibility = () => {
      document.title = document.hidden ? 'Your chair is waiting | Westmoor Barber' : original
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
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <InfoBar />
        <Pricing />
        <Fresh />
        <About />
        <BigMarquee />
        <Gallery />
        <Location />
        <FAQ />
      </main>
      <Footer />
      <MobileCTA />
    </>
  )
}
