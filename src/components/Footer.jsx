import { Link } from 'react-router-dom'
import SisAutoLogo from './SisAutoLogo'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        
        {/* Brand Column */}
        <div className="footer-col brand-col">
          <div className="footer__brand" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.5rem' }}>
            <SisAutoLogo className="footer-logo-svg" />
            <div className="footer__tagline">Industrial Intelligence. Engineered Precisely.</div>
          </div>
          <p className="footer__about">
            Delivering high-performance SCADA, PLC, and control panel automation solutions engineered for reliability and scale.
          </p>
        </div>

        {/* Links Column 1 */}
        <div className="footer-col">
          <h4 className="footer-col-title">Expertise</h4>
          <nav className="footer__nav" aria-label="Expertise">
            <Link to="/solutions" className="footer__link">Industry Solutions</Link>
            <Link to="/services" className="footer__link">Automation Services</Link>
            <Link to="/system-upgrades" className="footer__link">System Upgrades</Link>
          </nav>
        </div>

        {/* Links Column 2 */}
        <div className="footer-col">
          <h4 className="footer-col-title">Resources</h4>
          <nav className="footer__nav" aria-label="Resources">
            <Link to="/hardware" className="footer__link">Hardware Specifications</Link>
            <Link to="/technology" className="footer__link">Core Technology</Link>
            <Link to="/" className="footer__link">Company Overview</Link>
          </nav>
        </div>

        {/* Contact Column */}
        <div className="footer-col">
          <h4 className="footer-col-title">Contact</h4>
          <div className="footer__contact">
            <div className="contact-item">
              <span className="contact-label mono">EMAIL</span>
              <a href="mailto:engineering@sisautomations.com" className="footer__email">engineering@sisautomations.com</a>
            </div>
            <div className="contact-item">
              <span className="contact-label mono">PHONE</span>
              <span className="footer__text">+1 (800) 555-0199</span>
            </div>
            <Link to="/contact" className="footer__link mt-2" style={{ color: 'var(--cyan-bright)' }}>Go to Contact Form →</Link>
          </div>
        </div>

      </div>

      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <span>© {new Date().getFullYear()} SIS Automations. All rights reserved.</span>
          <div className="footer__status">
            <div className="glow-dot" style={{ width: 6, height: 6 }} />
            <span className="mono" style={{ fontSize: '0.68rem', color: '#00ff88' }}>All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
