import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal'
import './Home.css'

/* ── Bento card data ───────────────────────────────────────── */
const EXPERTISE = [
  {
    id: 'plc',
    tag: '01',
    title: 'PLC, HMI & SCADA Integration',
    desc: 'Seamless integration of logic controllers and supervisory systems for full operational control and visualization.',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="bento-icon">
        <rect x="8" y="14" width="44" height="32" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <rect x="14" y="20" width="32" height="8" rx="2" fill="currentColor" opacity="0.15" />
        <circle cx="18" cy="24" r="2" fill="currentColor" />
        <circle cx="26" cy="24" r="2" fill="currentColor" />
        <circle cx="34" cy="24" r="2" fill="currentColor" />
        <path d="M16 36h8M28 36h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M30 46v4M22 46v4M38 46v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    accent: 'var(--cyan-bright)',
  },
  {
    id: 'network',
    tag: '02',
    title: 'Industrial Networking & Remote Monitoring',
    desc: 'Secure, robust infrastructure for factory floors ensuring 24/7 visibility from anywhere in the world.',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="bento-icon">
        <rect x="6" y="10" width="48" height="32" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <rect x="22" y="42" width="16" height="4" fill="currentColor" opacity="0.3" />
        <rect x="16" y="46" width="28" height="2" rx="1" fill="currentColor" opacity="0.3" />
        <polyline points="12,34 18,24 24,28 30,18 36,22 42,14 48,20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="30" cy="18" r="2" fill="currentColor" />
      </svg>
    ),
    accent: '#f472b6',
  },
  {
    id: 'panel',
    tag: '03',
    title: 'Electrical Panel Design & Build',
    desc: 'Custom-engineered, IEC-rated enclosures — from schematic design and cable routing to full factory acceptance testing.',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="bento-icon">
        <rect x="12" y="6" width="36" height="48" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <rect x="16" y="10" width="28" height="18" rx="2" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <circle cx="30" cy="19" r="5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="30" cy="19" r="2" fill="currentColor" opacity="0.4" />
        <path d="M20 36h20M20 40h14M20 44h10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        <circle cx="40" cy="42" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    accent: '#818cf8',
  },
  {
    id: 'process',
    tag: '04',
    title: 'Instrumentation & Process Control',
    desc: 'Precision measurement and closed-loop process control for optimal production efficiency and safety.',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="bento-icon">
        <circle cx="30" cy="30" r="20" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="30" cy="30" r="14" fill="currentColor" opacity="0.1" />
        <path d="M30 16v14l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    accent: '#38bdf8',
  },
  {
    id: 'iiot',
    tag: '05',
    title: 'IIoT Enablement & Data Analytics',
    desc: 'Unlock the power of your machine data with Industry 4.0 solutions, analytics, and performance dashboards.',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="bento-icon">
        <ellipse cx="30" cy="14" rx="18" ry="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 14v10c0 3.31 8.06 6 18 6s18-2.69 18-6V14" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 24v10c0 3.31 8.06 6 18 6s18-2.69 18-6V24" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 34v4c0 3.31 8.06 6 18 6s18-2.69 18-6v-4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    accent: '#c4b5fd',
  },
  {
    id: 'upgrade',
    tag: '06',
    title: 'Control System Upgrades',
    desc: 'Modernize legacy systems to eliminate downtime risks and bring your operations into the modern era.',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="bento-icon">
        <path d="M30 12L30 48M30 12L20 22M30 12L40 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 30A18 18 0 0 0 48 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    accent: '#e879f9',
  }
]

const INDUSTRIES = [
  {
    id: 'mfg',
    name: 'Manufacturing',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="industry-svg">
        <path d="M10 45h40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 45V20l10 5v20M24 25l12-8v28M36 17l12-8v36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="15" r="3" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
        <circle cx="40" cy="25" r="2" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      </svg>
    )
  },
  {
    id: 'fb',
    name: 'Food & Beverage',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="industry-svg">
        <ellipse cx="30" cy="16" rx="14" ry="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 16v28c0 2.2 6.3 4 14 4s14-1.8 14-4V16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 26c0 2.2 6.3 4 14 4s14-1.8 14-4M16 36c0 2.2 6.3 4 14 4s14-1.8 14-4" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      </svg>
    )
  },
  {
    id: 'water',
    name: 'Water Treatment',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="industry-svg">
        <path d="M30 12C30 12 16 28 16 38c0 7.7 6.3 14 14 14s14-6.3 14-14c0-10-14-26-14-26z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M36 42a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <path d="M10 24h6M44 24h6M14 36h2M44 36h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      </svg>
    )
  },
  {
    id: 'energy',
    name: 'Energy',
    icon: (
      <svg viewBox="0 0 60 60" fill="none" className="industry-svg">
        <path d="M32 8L16 32h14l-4 20 20-28H30l6-16z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M26 14L8 14M52 14L40 14M52 46L40 46M20 46L8 46" stroke="currentColor" strokeWidth="1" opacity="0.2" />
        <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" opacity="0.15" />
      </svg>
    )
  },
]

const TECHNOLOGIES = [
  { name: 'Siemens', spec: '(S7‑1200/1500) RIO' },
  { name: 'Rockwell', spec: '(Studio 5000) 500/5' },
  { name: 'FactoryTalk', spec: 'ME/SE' },
  { name: 'WinCC', spec: 'Unified PC/Advanced/Professional' },
]

/* ── Parallax Background Elements ───────────────────────────── */
function ParallaxBackground() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Build a timeline locked to the full page scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.home',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5
        }
      })

      // Gear moves from left to right while spinning
      tl.to('.parallax-gear', { x: '110vw', rotation: 360, ease: 'none' }, 0)

      // Grid moves from right to left
      tl.to('.parallax-grid', { x: '-110vw', y: 150, ease: 'none' }, 0)

      // Circuit drifts diagonally bottom-left to top-right
      tl.to('.parallax-circuit', { x: '100vw', y: -200, rotation: 10, ease: 'none' }, 0)

    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="parallax-container" aria-hidden="true">

      {/* Abstract Gear */}
      <svg className="parallax-element parallax-gear" viewBox="0 0 200 200" fill="none" style={{ top: '20%', left: '-20%' }}>
        <circle cx="100" cy="100" r="60" stroke="#a78bfa" strokeWidth="2" opacity="0.08" strokeDasharray="10 10" />
        <circle cx="100" cy="100" r="40" stroke="#a78bfa" strokeWidth="1" opacity="0.12" />
        <path d="M100 20v20M100 160v20M20 100h20M160 100h20" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" opacity="0.15" />
        <path d="M43 43l14 14M143 143l14 14M43 157l14-14M143 57l14-14" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" opacity="0.15" />
      </svg>

      {/* Abstract Data Grid */}
      <svg className="parallax-element parallax-grid" viewBox="0 0 300 300" fill="none" style={{ top: '40%', right: '-30%' }}>
        {[...Array(6)].map((_, i) => (
          <g key={i}>
            <line x1="0" y1={i * 50 + 25} x2="300" y2={i * 50 + 25} stroke="#a78bfa" strokeWidth="1" opacity="0.04" />
            <line x1={i * 50 + 25} y1="0" x2={i * 50 + 25} y2="300" stroke="#a78bfa" strokeWidth="1" opacity="0.04" />
          </g>
        ))}
        <circle cx="125" cy="75" r="4" fill="#a78bfa" opacity="0.2" />
        <circle cx="225" cy="225" r="4" fill="#a78bfa" opacity="0.2" />
        <rect x="170" y="120" width="10" height="10" stroke="#a78bfa" strokeWidth="1.5" opacity="0.15" />
      </svg>

      {/* Circuit Trace */}
      <svg className="parallax-element parallax-circuit" viewBox="0 0 200 200" fill="none" style={{ bottom: '20%', left: '-20%' }}>
        <path d="M20 100h40l20-30h40l20 20h40" stroke="#a78bfa" strokeWidth="1.5" strokeLinejoin="round" opacity="0.15" />
        <circle cx="20" cy="100" r="3" fill="#a78bfa" opacity="0.2" />
        <circle cx="180" cy="90" r="3" fill="#a78bfa" opacity="0.2" />
        <path d="M40 140h30l20-20h50" stroke="#a78bfa" strokeWidth="1" strokeLinejoin="round" opacity="0.08" />
      </svg>

    </div>
  )
}

/* ── SVG Network ────────────────────────────────────────────── */
function NodeNetwork() {
  const svgRef = useRef(null)

  const nodes = [
    { cx: 400, cy: 300 },
    { cx: 180, cy: 140 }, { cx: 620, cy: 140 },
    { cx: 100, cy: 340 }, { cx: 700, cy: 340 },
    { cx: 240, cy: 480 }, { cx: 560, cy: 480 },
    { cx: 380, cy: 120 }, { cx: 160, cy: 260 },
    { cx: 640, cy: 260 }, { cx: 300, cy: 430 }, { cx: 500, cy: 430 },
  ]

  const edges = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
    [1, 7], [1, 8], [2, 7], [2, 9], [3, 8], [4, 9], [5, 10], [6, 11], [10, 3], [11, 4],
  ]

  return (
    <svg ref={svgRef} viewBox="0 0 800 600" className="hero-network" aria-hidden="true">
      <defs>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="400" cy="300" rx="180" ry="140" fill="url(#centerGlow)" />
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a].cx} y1={nodes[a].cy} x2={nodes[b].cx} y2={nodes[b].cy} stroke="#a78bfa" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="8 16" />
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.cx} cy={n.cy} r={i === 0 ? 14 : 7} fill="#a78bfa" opacity="0.08" />
          <circle cx={n.cx} cy={n.cy} r={i === 0 ? 7 : 3} fill="#a78bfa" opacity={i === 0 ? 0.9 : 0.4} />
        </g>
      ))}
    </svg>
  )
}

/* ── Main Component ────────────────────────────────────────── */
export default function Home() {
  const heroRef = useRef(null)
  const headRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)

  const aboutRef = useScrollReveal()
  const bentoRef = useStaggerReveal({ stagger: 0.15 })
  const indRef = useStaggerReveal({ stagger: 0.1 })
  const techRef = useStaggerReveal({ stagger: 0.1 })

  /* Hero simple fade */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo([headRef.current, subRef.current, ctaRef.current],
        { opacity: 0 },
        { opacity: 1, duration: 1.2, stagger: 0.2, ease: 'power2.inOut', delay: 0.1 }
      )
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className="home page-enter">
      {/* ── HERO ───────────────────────────────────────── */}
      <section ref={heroRef} className="hero" id="hero">
        <NodeNetwork />
        <div className="hero__glow-orb" />

        <div className="hero__content">
          <h1 ref={headRef} className="hero__headline">
            Industrial automation<br />
            <span className="hero__headline-accent">solutions</span>
          </h1>

          <div ref={ctaRef} className="hero__cta-row">
            <div className="btn-glow-wrap">
              <Link to="/contact" className="btn-primary">
                Request a Quote
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginLeft: 4 }}><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </div>
            <Link to="/contact" className="btn-secondary">Talk to an Automation Expert</Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero__scroll-hint">
          <span className="mono">SCROLL</span>
          <div className="hero__scroll-line" />
        </div>
      </section>

      {/* ── PARALLAX MOUNT ─────────────────────────────── */}
      <ParallaxBackground />

      {/* ── ABOUT US ───────────────────────────────────── */}
      <section className="section about-section" ref={aboutRef}>
        <div className="label-tag">About Us</div>
        <h2 className="section-heading">Industrial Automation and Controls Services</h2>
        <div className="about-grid">
          <p className="about-text text-lead">
            At SIS Automations, we specialize in delivering intelligent, reliable, and scalable automation and controls solutions for modern industry. With over a decade of experience in industrial systems integration, instrumentation, and automation engineering, we help OEMs, manufacturers, and facilities optimize operations, reduce downtime, and embrace the future of industrial intelligence.
          </p>
          <div className="about-text-secondary">
            <p>
              Our services span the full project lifecycle — from electrical design and PLC/HMI programming to SCADA integration and IIoT enablement. Whether it’s Rockwell, Siemens, Ignition, or Wonderware, our deep expertise ensures your systems work seamlessly and efficiently.
            </p>
            <p style={{ marginTop: '1rem' }}>
              Driven by innovation, safety, and precision, we design solutions that grow with your business. SIS stands for <strong>Smart Industrial Systems</strong> — and that’s exactly what we deliver.
            </p>
          </div>
        </div>
      </section>

      {/* ── AREA OF EXPERTISE (BENTO) ──────────────────── */}
      <section className="section bento-section" id="expertise">
        <div className="bento-header text-center">
          <div className="label-tag mx-auto">Area Of Expertise</div>
          <h2 className="section-heading">Industrial Controls System Services</h2>
        </div>

        <div ref={bentoRef} className="bento-grid expertise-grid">
          {EXPERTISE.map((svc) => (
            <div key={svc.id} className="bento-card glass-card" style={{ '--card-accent': svc.accent }}>
              <div className="bento-card__top">
                <span className="bento-card__tag mono">{svc.tag}</span>
                <div className="bento-card__icon" style={{ color: svc.accent }}>
                  {svc.icon}
                </div>
              </div>
              <h3 className="bento-card__title">{svc.title}</h3>
              <p className="bento-card__desc">{svc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── INDUSTRIES ─────────────────────────────────── */}
      <section className="section industries-section">
        <div className="text-center mb-12">
          <h2 className="section-heading">Industries of Industrial Automation</h2>
          <p className="section-sub mx-auto">Delivering tailored controls solutions across critical sectors.</p>
        </div>
        <div ref={indRef} className="industries-grid">
          {INDUSTRIES.map(ind => (
            <div key={ind.id} className="industry-card glass-card">
              <div className="industry-icon">{ind.icon}</div>
              <h3 className="industry-title">{ind.name}</h3>
              <div className="industry-tag mono">Industrial Controls</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TECHNOLOGIES ───────────────────────────────── */}
      <section className="section tech-section border-top">
        <div className="text-center mb-12">
          <div className="label-tag mx-auto">Industrial Controls Solutions Technologies</div>
          <h2 className="section-heading">Supported Platforms</h2>
          <p className="section-sub mx-auto">Industrial Automation Services for OEMs & Process Industries</p>
        </div>

        <div ref={techRef} className="tech-grid">
          {TECHNOLOGIES.map(tech => (
            <div key={tech.name} className="tech-card">
              <div className="tech-name">{tech.name}</div>
              <div className="tech-spec mono">{tech.spec}</div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
