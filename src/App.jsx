import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Solutions from './pages/Solutions'
import Hardware from './pages/Hardware'
import Services from './pages/Services'
import SystemUpgrades from './pages/SystemUpgrades'
import Technology from './pages/Technology'
import Contact from './pages/Contact'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)
  const location = useLocation()

  /* Lenis smooth scroll */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time) {
      lenis.raf(time)
      ScrollTrigger.update()
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  /* Scroll to top on route change */
  useEffect(() => {
    window.scrollTo(0, 0)
    ScrollTrigger.refresh()
  }, [location.pathname])

  return (
    <>
      {!preloaderDone && <Preloader onDone={() => setPreloaderDone(true)} />}



      {preloaderDone && (
        <div className="app-content opacity-fade-in">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/hardware" element={<Hardware />} />
              <Route path="/services" element={<Services />} />
              <Route path="/system-upgrades" element={<SystemUpgrades />} />
              <Route path="/technology" element={<Technology />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}
