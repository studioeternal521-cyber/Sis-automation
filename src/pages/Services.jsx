import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal'
import './Services.css'

export default function Services() {
  const heroRef = useScrollReveal()
  const block1Ref = useScrollReveal()
  const block2Ref = useScrollReveal()
  const servicesRef = useStaggerReveal({ stagger: 0.1 })
  const wrapUpRef = useScrollReveal()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="services-page page-enter">
      
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="services-hero" ref={heroRef}>
        <div className="label-tag mx-auto mb-4">Our Services</div>
        <h1 className="services-hero__title">
          Industrial Automation <span>Consulting</span>
        </h1>
        <p className="services-hero__desc">
          At Sis Automations, an industrial automation consulting company, we specialize in delivering cutting-edge industrial automation solutions. Our service is designed to optimize your operations, improve efficiency, and reduce downtime. With expertise in PLC programming, SCADA systems, HMI design, control system engineering, and continuous data logging, we provide end-to-end automation services tailored specifically to your industry's needs.
        </p>
      </section>

      {/* ── Feature: Design & Engineering ────────────────────── */}
      <section className="feature-block" ref={block1Ref}>
        <div className="feature-content">
          <div className="label-tag mb-4">Design & Engineering</div>
          <h2>Control System Consultant</h2>
          <p>
            A well-structured control system design and upgrade strategy is crucial for industrial efficiency. For this reason, we specialize in designing and implementing industrial control systems that drastically improve process reliability and operational consistency. Truly, our control system engineering expertise ensures that your automation infrastructure aligns with strict industry standards and aggressive production goals.
          </p>
          <div className="flex gap-4 align-center mt-6">
            <Link to="/contact" className="btn-primary">
              Contact Us Now For Consulting
            </Link>
            <span className="mono text-muted text-sm ml-4 border-left pl-4">OEE & Custom Layouts</span>
          </div>
        </div>
        <div className="feature-visual">
          {/* Abstract SVG representing blueprints/engineering */}
          <svg viewBox="0 0 200 200" width="60%" fill="none">
            <rect x="20" y="20" width="160" height="160" rx="8" stroke="var(--cyan-mid)" strokeWidth="2" strokeDasharray="4 4" opacity="0.6"/>
            <path d="M20 60h160M60 20v160M140 20v160" stroke="var(--cyan-mid)" strokeWidth="1" opacity="0.2"/>
            <circle cx="100" cy="100" r="40" stroke="var(--amber-mid)" strokeWidth="2" opacity="0.8"/>
            <circle cx="100" cy="100" r="10" fill="var(--amber-mid)"/>
            <path d="M100 60L100 20M100 140L100 180M60 100L20 100M140 100L180 100" stroke="var(--amber-mid)" strokeWidth="2"/>
          </svg>
        </div>
      </section>

      {/* ── Feature: Control Panels ──────────────────────────── */}
      <section className="feature-block reverse" ref={block2Ref}>
        <div className="feature-content">
          <div className="label-tag mb-4">Panels</div>
          <h2>Industrial Control Services</h2>
          <p>
            Reliable industrial control panels are the backbone of any automation system. Because of this, we design and manufacture high-quality, IEC and UL-listed panels that systematically support complex control architectures while ensuring easy maintenance, thermal efficiency, and flawless operation.
          </p>
          <div className="mt-6">
            <Link to="/system-upgrades" className="btn-secondary">
              Learn About Our System Upgrade Services
            </Link>
          </div>
        </div>
        <div className="feature-visual">
          {/* Abstract SVG representing a control panel */}
          <svg viewBox="0 0 200 200" width="50%" fill="none">
            <rect x="40" y="20" width="120" height="160" rx="6" stroke="var(--amber-mid)" strokeWidth="2" opacity="0.8"/>
            <rect x="55" y="40" width="90" height="40" rx="2" fill="var(--amber-mid)" opacity="0.1"/>
            <rect x="55" y="40" width="90" height="40" rx="2" stroke="var(--amber-mid)" strokeWidth="1" opacity="0.5"/>
            <circle cx="70" cy="110" r="8" fill="var(--cyan-bright)" opacity="0.8"/>
            <circle cx="100" cy="110" r="8" fill="var(--text-muted)"/>
            <circle cx="130" cy="110" r="8" fill="var(--text-muted)"/>
            <circle cx="70" cy="140" r="8" fill="var(--text-muted)"/>
            <circle cx="100" cy="140" r="8" fill="var(--text-muted)"/>
            <rect x="122" y="132" width="16" height="16" rx="2" fill="var(--text-muted)"/>
          </svg>
        </div>
      </section>

      {/* ── Detailed Services Grid ───────────────────────────── */}
      <section className="detailed-services">
        <div className="ds-header">
          <div className="label-tag mx-auto mb-4">Core Offerings</div>
          <h2>Industrial Controls Consulting Services</h2>
        </div>

        <div className="ds-grid" ref={servicesRef}>
          {/* 01 */}
          <div className="ds-card">
            <div className="ds-card__num">01.</div>
            <h3 className="ds-card__title">PLC Programming & Systems</h3>
            <p className="ds-card__desc">
              Our team of experts provides PLC programming services for a wide range of industries, ensuring seamless integration, efficient logic development, and reliable automation performance. Note, whether you're implementing a new PLC system or optimizing an existing one, we deliver solutions that maximize productivity and minimize operational risks.
            </p>
            <Link to="/contact" className="ds-card__link">
              Learn More About Our PLC Service
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>

          {/* 02 */}
          <div className="ds-card">
            <div className="ds-card__num">02.</div>
            <h3 className="ds-card__title">SCADA Systems & Integration</h3>
            <p className="ds-card__desc">
              We design and implement SCADA systems that enable real-time monitoring and control of industrial processes. Specifically, our SCADA programming services ensure your system operates smoothly, providing accurate data visualization. Need to connect SCADA with other components? Our integration ensures flawless communication.
            </p>
            <Link to="/contact" className="ds-card__link">
              Learn More About SCADA Design
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>

          {/* 03 */}
          <div className="ds-card">
            <div className="ds-card__num">03.</div>
            <h3 className="ds-card__title">HMI Design & Programming</h3>
            <p className="ds-card__desc">
              A well-designed Human-Machine Interface is essential for user-friendly control. Consequently, we create intuitive HMI designs that simplify complex processes and improve efficiency. Our programming services focus on customized solutions tailored to your workflow requirements while ensuring seamless system communication.
            </p>
            <Link to="/contact" className="ds-card__link">
              Learn About HMI Development
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>

          {/* 04 */}
          <div className="ds-card">
            <div className="ds-card__num">04.</div>
            <h3 className="ds-card__title">Data Logging & Monitoring</h3>
            <p className="ds-card__desc">
              Accurate data collection is essential for performance tracking and decision-making. So, our data logging systems capture real-time process data, providing valuable insights for predictive maintenance, process optimization, and strict regulatory compliance.
            </p>
            <span className="ds-card__link" style={{ pointerEvents: 'none' }}>
              » Exploring the 20 Pillars of Safety
            </span>
          </div>

          {/* 05 */}
          <div className="ds-card">
            <div className="ds-card__num">05.</div>
            <h3 className="ds-card__title">Automation Consulting</h3>
            <p className="ds-card__desc">
              We provide industrial controls services tailored exactly to your specific needs. From manufacturing plants to utilities, our expertise in process automation integration helps industries optimize performance, improve safety, and rapidly reduce costs during system transitions.
            </p>
            <Link to="/contact" className="ds-card__link">
              Learn About Lifecycle Automation Audits
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Closing Wrap-Up ──────────────────────────────────── */}
      <section className="wrap-up" ref={wrapUpRef}>
        <div className="wrap-up__header">
          <div className="label-tag mx-auto mb-4">Industrial Controls Consultant</div>
          <h2>We Design, Program, Build, & Commission</h2>
        </div>

        <div className="wrap-up__list">
          <div className="wrap-item">
            <svg className="wrap-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="wrap-item__text">
              <strong>Industry-leading expertise</strong> in advanced automation & control systems.
            </div>
          </div>
          <div className="wrap-item">
            <svg className="wrap-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="wrap-item__text">
              <strong>Custom-tailored solutions</strong> engineered specifically for various industries.
            </div>
          </div>
          <div className="wrap-item">
            <svg className="wrap-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="wrap-item__text">
              <strong>Reliable support & training</strong> to ensure long-term operational success.
            </div>
          </div>
          <div className="wrap-item">
            <svg className="wrap-item__icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="wrap-item__text">
              <strong>Advanced technology integration</strong> for smarter, scalable manufacturing.
            </div>
          </div>
        </div>

        <p className="wrap-up__footer">
          At Sis Automations, we are incredibly committed to delivering automation solutions that drive innovation and efficiency. Whether you're upgrading your SCADA systems, optimizing HMI programming, or implementing complex PLC systems, we have the precise expertise to bring your automation vision to life.
        </p>
      </section>

    </div>
  )
}
