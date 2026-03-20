import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal'
import './SystemUpgrades.css'

/* Simple Check Icon SVG */
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function SystemUpgrades() {
  const heroRef = useScrollReveal()
  const modRef = useScrollReveal()
  const platformRef = useStaggerReveal({ stagger: 0.15 })
  const processRef = useScrollReveal()
  const ddRef = useStaggerReveal({ stagger: 0.15 })
  const wcuRef = useStaggerReveal({ stagger: 0.15 })
  const brandsRef = useStaggerReveal({ stagger: 0.15 })
  const ctaRef = useScrollReveal()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="upgrades-page page-enter">
      
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="upgrades-hero" ref={heroRef}>
        <div className="label-tag mx-auto mb-4">Control System Upgrade</div>
        <h1 className="upgrades-hero__title">
          Control System Upgrades & <br/>
          <span className="text-cyan">Legacy Migration Services</span>
        </h1>
        <p className="upgrades-hero__desc mb-8">
          Upgrading aging automation systems is one of the highest-value actions an industrial facility can take to protect uptime, maintain safety, and prepare for future expansion. As hardware platforms reach end-of-life, replacement parts become scarce, operating systems lose support, and downtime risk increases dramatically.
        </p>
        <p className="upgrades-hero__desc mb-10 text-primary">
          At Sis Automations, we deliver full turnkey control system upgrade services — from hardware migration to PLC logic conversion, HMI modernization, SCADA updates, and on-site commissioning.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/contact" className="btn-primary">Contact Us for Migration</Link>
        </div>
      </section>

      {/* ── MODERNIZATION BENEFITS ───────────────────────────── */}
      <section className="modernization-section" ref={modRef}>
        <div className="text-center">
          <h2 className="section-heading">Control System Modernization Benefits</h2>
          <p className="section-sub mx-auto mt-4">Modernizing your control system provides major operational benefits affecting safety, security, and efficiency.</p>
        </div>
        <div className="benefits-grid">
          {[
            "Higher reliability with new PLCs, drives, and PCs",
            "Reduced downtime caused by obsolescent or failing hardware",
            "Improved cybersecurity with modern, supported operating systems",
            "Better operator visibility through modern HMIs and SCADA graphics",
            "Lower maintenance costs and easier spare-part availability",
            "Increased safety through integration of modern safety controls"
          ].map((benefit, i) => (
            <div className="benefit-card glass-card" key={i}>
              <div className="benefit-card__icon"><CheckIcon /></div>
              <div className="benefit-card__text">{benefit}</div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/contact" className="btn-secondary">Get Free Consulting</Link>
        </div>
      </section>

      {/* ── PLATFORMS GRID ───────────────────────────────────── */}
      <section className="platforms-section">
        <div className="text-center">
          <div className="label-tag mx-auto mb-4">Supported Architectures</div>
          <h2 className="section-heading">Outdated Platforms We Upgrade</h2>
        </div>
        
        <div className="platforms-grid" ref={platformRef}>
          {/* Rockwell */}
          <div className="platform-card">
            <h3>Rockwell / Allen-Bradley</h3>
            <ul className="platform-list">
              <li>PLC-5 System Migration</li>
              <li>SLC-500 Processors & I/O</li>
              <li>MicroLogix Controllers</li>
              <li>PanelView Standard Displays</li>
              <li>FactoryTalk View (Old Versions)</li>
            </ul>
          </div>
          {/* Siemens */}
          <div className="platform-card">
            <h3>Siemens</h3>
            <ul className="platform-list">
              <li>S7-300 PLCs</li>
              <li>S7-400 Systems</li>
              <li>OP/TP Classic Panels</li>
              <li>WinCC Flexible Panels</li>
              <li>Older SCADA/WinCC versions</li>
            </ul>
          </div>
          {/* Other */}
          <div className="platform-card">
            <h3>Other Legacy Systems</h3>
            <ul className="platform-list">
              <li>Wonderware InTouch Legacy</li>
              <li>Unsupported Industrial PCs</li>
              <li>Windows Server 2008 & earlier</li>
              <li>Windows XP / 7 SCADA systems</li>
              <li>Legacy Drives & Motor Controls</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── UPGRADE PROCESS & DELIVERABLES ───────────────────── */}
      <section className="process-section" ref={processRef}>
        <div className="process-layout">
          <div className="split-list">
            <h3>Fully Engineered Upgrades</h3>
            <ul className="checklist">
              <li><CheckIcon /> PLC conversion to ControlLogix, CompactLogix, or Siemens S7-1200/1500</li>
              <li><CheckIcon /> HMI migration to FactoryTalk View SE/ME or WinCC Unified</li>
              <li><CheckIcon /> SCADA modernization to current platforms with updated, secure servers</li>
              <li><CheckIcon /> Drive and motor control upgrades (Siemens, Rockwell, ABB)</li>
              <li><CheckIcon /> Industrial networking modernization (EtherNet/IP, PROFINET)</li>
              <li><CheckIcon /> Full documentation updates (Electrical drawings, I/O lists, P&IDs)</li>
            </ul>
            <div className="mt-8 p-6 glass-card border-cyan">
              <h4 className="text-cyan mb-2">Direct Outcomes:</h4>
              <p className="text-sm text-secondary">A 30–60% reduction in downtime, faster troubleshooting via better diagnostics, consistent product quality, and a secure, reliable architecture ready for Industry 4.0 data analytics.</p>
            </div>
          </div>
          <div className="split-list">
            <h3>The Migration Methodology</h3>
            <ul className="checklist">
              <li><CheckIcon /> <strong>Site evaluation:</strong> Assess current hardware and pinpoint risks</li>
              <li><CheckIcon /> <strong>Documentation review:</strong> Collect drawings, backups, and part lists</li>
              <li><CheckIcon /> <strong>Migration plan:</strong> Engineered staged cutovers or full replacements</li>
              <li><CheckIcon /> <strong>Panel build & programming:</strong> Logic conversion and SCADA visual updates</li>
              <li><CheckIcon /> <strong>Testing & FAT:</strong> Factory acceptance tests ensuring full functionality</li>
              <li><CheckIcon /> <strong>On-site cutover:</strong> Safe, managed migration and aggressive startup</li>
              <li><CheckIcon /> <strong>Training & support:</strong> Comprehensive operator and maintenance training</li>
            </ul>
            <div className="mt-8">
               <Link to="/contact" className="btn-secondary">Talk to an Upgrade Specialist</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── DEEP DIVE SERVICES ───────────────────────────────── */}
      <section className="deep-dive-section">
        <div className="text-center">
          <h2 className="section-heading">Core Upgrade Engineering Focus</h2>
        </div>
        <div className="deep-dive-grid" ref={ddRef}>
          <div className="dd-card">
            <h3>PLC Programming Service</h3>
            <p>At Sis Automations, we provide expert PLC programming services to help manufacturers, OEMs, and process plants achieve greater reliability, faster commissioning and smarter control. From original concept and logic design through to startup and lifecycle support, we partner with you to deliver automation systems that perform seamlessly.</p>
          </div>
          <div className="dd-card">
            <h3>SCADA System Integration</h3>
            <p>Why SCADA Integration Matters: We handle Site Assessment, Architecture Design, Device Communication Mapping, Visualization Development, Historical Logging Configuration, and complex Cybersecurity Implementations ensuring your SCADA network is impenetrable and highly precise.</p>
          </div>
          <div className="dd-card">
            <h3>Control Panel Design</h3>
            <p>At SIS Automations, we specialize in the meticulous design, assembly, and integration of high-performance industrial control panels and electrical cabinets. Whether for OEM machinery or vast SCADA systems, we build clean, code-compliant panels that support reliable and efficient operations while remaining highly serviceable.</p>
          </div>
          <div className="dd-card">
            <h3>Execution & Commissioning</h3>
            <p><strong>Pitfall Prevention:</strong> Lack of detailed planning, inadequate documentation, or incomplete specifications leads to system malfunctions, inefficient operation, and costly delays. We ensure rigorous planning, clear documentation, and transparent stakeholder communication using meticulous checklists and staging methodologies.</p>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US (BENEFITS) ─────────────────────────── */}
      <section className="why-choose-us">
        <div className="text-center">
          <div className="label-tag mx-auto mb-4">Values</div>
          <h2 className="section-heading">Why Choose Us For Your Upgrade</h2>
        </div>
        <div className="wcu-grid" ref={wcuRef}>
          <div className="wcu-card">
            <div className="wcu-num">01.</div>
            <h3 className="wcu-title">Custom-Engineered for Your Process</h3>
            <p className="wcu-desc">We don’t reuse generic PLC templates. Every control logic we design is engineered around your unique process, equipment, and safety standards — ensuring smoother startup, higher efficiency, and radically easier future expansions.</p>
          </div>
          <div className="wcu-card">
            <div className="wcu-num">02.</div>
            <h3 className="wcu-title">Zero-Downtime Philosophy</h3>
            <p className="wcu-desc">Our structured programming approach, in-house simulation testing, and staged on-site validations heavily minimize commissioning delays. Clients experience much faster go-live timelines and less process downtime, saving both production revenue and maintenance costs.</p>
          </div>
          <div className="wcu-card">
            <div className="wcu-num">03.</div>
            <h3 className="wcu-title">Future-Proof, Scalable Architecture</h3>
            <p className="wcu-desc">We strictly build modular, heavily-documented source code that natively supports upgrades, remote expansions, and integration with modern Industry 4.0 IoT platforms. That means your automation investment keeps delivering value over the next decade.</p>
          </div>
          <div className="wcu-card">
            <div className="wcu-num">04.</div>
            <h3 className="wcu-title">Engineer-to-Engineer Collaboration</h3>
            <p className="wcu-desc">You work directly with experienced automation controls engineers — not sales reps. We understand P&IDs, speak your exact industrial language, understand your specific process bottlenecks, and design reliable systems tailored to your unique floor goals.</p>
          </div>
        </div>
      </section>

      {/* ── BRANDS WE MASTER ─────────────────────────────────── */}
      <section className="brands-section">
        <div className="text-center">
          <h2 className="section-heading">Expert Integration For Premium Automation Brands</h2>
        </div>
        <div className="brands-grid" ref={brandsRef}>
          <div className="brand-card">
            <div className="brand-logo">ROCKWELL AUTOMATION</div>
            <p>Allen-Bradley PLCs and HMIs are known for their robustness, flexibility, and broad industry adoption. We leverage Studio 5000, FactoryTalk View, and CompactLogix/ControlLogix to design systems that provide flawless operation, advanced data handling, and intuitive visualization. We provide seamless automation coupled with simplified maintenance.</p>
          </div>
          <div className="brand-card">
            <div className="brand-logo">SIEMENS</div>
            <p>We specialize deeply in Siemens platforms including S7-1200, S7-1500, and TIA Portal. Siemens offers incredibly powerful diagnostics, seamless integration between logic, HMI, and drive layers, and unmatched reliability. Whether for complex motion control or networked systems, our optimized coding ensures faster deployments and robust scalability.</p>
          </div>
          <div className="brand-card">
            <div className="brand-logo">SCHNEIDER ELECTRIC</div>
            <p>Schneider Electric’s Modicon PLCs and the EcoStruxure platform deliver highly flexible, energy-efficient control for sprawling industries. Our integration approach unlocks real-time operational insights, secure remote monitoring, and massive process optimization, preparing your site for next-gen automation standards.</p>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section className="upgrade-cta" ref={ctaRef}>
        <h2>Turn Complex Control Challenges Into Seamless Automation</h2>
        <p>From legacy PLC logic conversions to physical panel commissioning, we deliver systems that work flawlessly – on time, every time.</p>
        <div className="flex justify-center gap-4">
          <div className="btn-glow-wrap">
            <Link to="/contact" className="btn-primary">Talk to an Automation Engineer Today</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
