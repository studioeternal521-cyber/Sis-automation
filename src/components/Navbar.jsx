import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import './Navbar.css'
import SisAutoLogo from './SisAutoLogo'

const NAV_LINKS = [
  { label: 'Solutions', path: '/solutions' },
  { label: 'Hardware', path: '/hardware' },
  { label: 'Services', path: '/services' },
  { label: 'Upgrades', path: '/system-upgrades' },
  { label: 'Technology', path: '/technology' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const barRef = useRef(null)
  const topBarRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Animate in on mount */
  useEffect(() => {
    gsap.fromTo([topBarRef.current, barRef.current],
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2, stagger: 0.1, clearProps: 'transform' }
    )
  }, [])

  /* Close menu on route change */
  useEffect(() => setMenuOpen(false), [location])

  return (
    <>
      {/* ── TOP CONTACT STRIP ── */}
      <div ref={topBarRef} className={`top-bar ${scrolled ? 'top-bar--hidden' : ''}`}>
        <div className="top-bar__inner">
          <div className="top-bar__item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            +1 (800) 555-0199
          </div>
          <div className="top-bar__item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            engineering@sisautomations.com
          </div>
          <div className="top-bar__item desktop-only">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            Mon - Fri: 8:00 AM - 6:00 PM (CST)
          </div>
          <div className="top-bar__item desktop-only">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            1284 Industrial Way, TX
          </div>
        </div>
      </div>

      {/* ── MAIN NAVBAR ── */}
      <nav ref={barRef} className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="main-navbar">
        <div className="navbar__inner">
          
          {/* Brand */}
          <Link to="/" className="navbar__brand" aria-label="Home">
            <SisAutoLogo className="nav-logo" />
            {/* Keeping the text strictly in SisAutoLogo removes the awkward spacing */}
          </Link>

          {/* Desktop links */}
          <ul className="navbar__links">
            {NAV_LINKS.map(({ label, path }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CTA & Controls */}
          <div className="navbar__right">
            <div className="btn-glow-wrap">
              <Link to="/contact" className="navbar__cta">Contact Us</Link>
            </div>
            
            {/* Mobile hamburger */}
            <button
              className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>

        </div>

        {/* Mobile menu */}
        <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
          <Link to="/" className="navbar__mobile-link" onClick={() => setMenuOpen(false)}>Home</Link>
          {NAV_LINKS.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="navbar__mobile-link highlight-link" onClick={() => setMenuOpen(false)}>Contact Us</Link>
        </div>
      </nav>
    </>
  )
}
