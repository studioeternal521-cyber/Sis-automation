import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Contact.css'

export default function Contact() {
  const containerRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    
    // Page load animation
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-animate', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="contact-page page-enter" ref={containerRef}>
      
      {/* Ambient BG */}
      <div className="contact-bg-glow" />

      <div className="contact-container">
        
        {/* ── LEFT: INFO ── */}
        <div className="contact-info">
          <div className="contact-info__header contact-animate">
            <div className="label-tag mb-4">Contact Us</div>
            <h1>Let's Engineer Your Next <span className="text-cyan">Solution.</span></h1>
            <p>
              Talk to our experienced automation engineers about your PLC programming, SCADA integration, or control panel manufacturing needs. We're ready to tackle your toughest industrial challenges.
            </p>
          </div>

          <div className="contact-details contact-animate">
            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div className="contact-detail-text">
                <h4>Email Us</h4>
                <p>engineering@sisautomations.com</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div className="contact-detail-text">
                <h4>Call Support Form</h4>
                <p>+1 (800) 555-0199</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div className="contact-detail-text">
                <h4>Headquarters</h4>
                <p>1284 Industrial Way, Suite A<br/>Tech District, TX 75001</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: FORM ── */}
        <div className="contact-wrapper glass-card contact-animate">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" className="form-input" placeholder="John" required />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input type="text" id="lastName" className="form-input" placeholder="Doe" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Business Email</label>
                <input type="email" id="email" className="form-input" placeholder="john@company.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input type="text" id="company" className="form-input" placeholder="Acme Corp" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="interest">Primary Interest</label>
              <select id="interest" className="form-input" defaultValue="plc" required>
                <option value="plc">PLC Programming</option>
                <option value="scada">SCADA & HMI Integration</option>
                <option value="panels">Control Panel Design & Build</option>
                <option value="upgrade">Control System Upgrade</option>
                <option value="other">Other Inquiry</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Project Details</label>
              <textarea id="message" className="form-input" placeholder="Briefly describe your hardware platform, process, or integration goals..." required></textarea>
            </div>

            <div className="btn-glow-wrap" style={{ marginTop: '0.5rem' }}>
              <button type="submit" className="btn-primary btn-submit">
                Send Inquiry
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  )
}
