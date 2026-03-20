import { useEffect, useRef, useCallback } from 'react'
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal'
import './Hardware.css'

/* ── Control Cabinet SVG schematic ───────────────────────── */
function CabinetSVG({ spotlightPos }) {
  return (
    <svg viewBox="0 0 420 560" className="cabinet-svg" aria-label="Industrial electrical control cabinet schematic">
      <defs>
        <radialGradient id="spotlight" cx={spotlightPos.x} cy={spotlightPos.y} r="0.45" gradientUnits="objectBoundingBox">
          <stop offset="0%"   stopColor="#a78bfa" stopOpacity="0.18"/>
          <stop offset="60%"  stopColor="#a78bfa" stopOpacity="0.04"/>
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/>
        </radialGradient>
        <filter id="cabGlow">
          <feGaussianBlur stdDeviation="2" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Cabinet body */}
      <rect x="20" y="20" width="380" height="520" rx="8" fill="rgba(13,17,23,0.9)" stroke="rgba(167,139,250,0.25)" strokeWidth="1.5"/>

      {/* Door frame */}
      <rect x="30" y="30" width="360" height="500" rx="5" fill="none" stroke="rgba(167,139,250,0.12)" strokeWidth="1"/>

      {/* === Top zone: Main breaker === */}
      <rect x="50" y="50" width="320" height="70" rx="4" fill="rgba(167,139,250,0.04)" stroke="rgba(167,139,250,0.2)" strokeWidth="1"/>
      <text x="60" y="70" fill="rgba(167,139,250,0.6)" fontSize="9" fontFamily="Share Tech Mono">MAIN CIRCUIT BREAKER</text>
      {/* Breaker body */}
      <rect x="165" y="76" width="90" height="34" rx="3" fill="rgba(167,139,250,0.08)" stroke="#a78bfa" strokeWidth="1.2"/>
      <rect x="200" y="80" width="18" height="26" rx="2" fill="rgba(167,139,250,0.2)"/>
      <text x="211" y="100" textAnchor="middle" fill="#a78bfa" fontSize="9" fontFamily="Share Tech Mono">MCB</text>
      {/* Label */}
      <text x="210" y="122" textAnchor="middle" fill="rgba(167,139,250,0.4)" fontSize="8" fontFamily="Share Tech Mono">3P 400A</text>

      {/* === DIN rail row 1 === */}
      <rect x="50" y="135" width="320" height="80" rx="4" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
      <text x="60" y="150" fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="Share Tech Mono">DIN RAIL — CIRCUIT BREAKERS</text>
      {/* DIN rail */}
      <rect x="60" y="156" width="300" height="4" rx="2" fill="rgba(255,255,255,0.12)"/>
      {/* Breakers */}
      {[0,1,2,3,4,5,6,7,8].map(i => (
        <g key={i}>
          <rect x={60 + i*34} y={162} width="28" height="44" rx="2"
            fill="rgba(167,139,250,0.06)" stroke="rgba(167,139,250,0.3)" strokeWidth="0.8"/>
          <rect x={72 + i*34} y={168} width="6" height="20" rx="1" fill="rgba(167,139,250,0.2)"/>
          <text x={74 + i*34} y={208} textAnchor="middle" fill="rgba(167,139,250,0.4)" fontSize="7" fontFamily="Share Tech Mono">
            {`C${10 + i*10}`}
          </text>
        </g>
      ))}

      {/* === Terminal blocks row 2 === */}
      <rect x="50" y="228" width="320" height="60" rx="4" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
      <text x="60" y="243" fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="Share Tech Mono">TERMINAL BLOCKS — I/O WIRING</text>
      <rect x="60" y="250" width="300" height="4" rx="2" fill="rgba(255,255,255,0.08)"/>
      {[...Array(24)].map((_, i) => (
        <g key={i}>
          <rect x={60 + i*13} y={256} width="10" height="22" rx="1"
            fill="rgba(255,171,0,0.05)" stroke="rgba(255,171,0,0.3)" strokeWidth="0.7"/>
          <text x={65 + i*13} y={283} textAnchor="middle" fill="rgba(255,171,0,0.35)" fontSize="6" fontFamily="Share Tech Mono">{i+1}</text>
        </g>
      ))}

      {/* === PLC Module row === */}
      <rect x="50" y="300" width="320" height="90" rx="4" fill="rgba(167,139,250,0.03)" stroke="rgba(167,139,250,0.15)" strokeWidth="1"/>
      <text x="60" y="316" fill="rgba(167,139,250,0.5)" fontSize="8" fontFamily="Share Tech Mono">PLC RACK — SIEMENS S7-1500</text>
      {/* CPU module */}
      <rect x="62" y="322" width="60" height="60" rx="3" fill="rgba(167,139,250,0.08)" stroke="#a78bfa" strokeWidth="1.2" filter="url(#cabGlow)"/>
      <text x="92" y="348" textAnchor="middle" fill="#a78bfa" fontSize="9" fontFamily="Share Tech Mono" fontWeight="bold">CPU</text>
      <text x="92" y="360" textAnchor="middle" fill="rgba(167,139,250,0.5)" fontSize="7" fontFamily="Share Tech Mono">1516</text>
      {/* Display stub */}
      <rect x="68" y="326" width="46" height="14" rx="1" fill="rgba(167,139,250,0.15)"/>
      {/* I/O modules */}
      {[0,1,2,3,4,5].map(i => (
        <g key={i}>
          <rect x={130 + i*38} y={322} width="32" height="60" rx="2"
            fill="rgba(167,139,250,0.04)" stroke="rgba(167,139,250,0.2)" strokeWidth="0.8"/>
          <text x={146 + i*38} y={342} textAnchor="middle" fill="rgba(167,139,250,0.4)" fontSize="6.5" fontFamily="Share Tech Mono">
            {['DI','DO','AI','AO','CP','PS'][i]}
          </text>
          {/* I/O indicator dots */}
          {[0,1,2,3].map(j => (
            <circle key={j} cx={136 + i*38 + j*8} cy={360} r="2.5"
              fill={j < 2 ? 'rgba(167,139,250,0.3)' : 'rgba(255,255,255,0.1)'}/>
          ))}
        </g>
      ))}

      {/* === Power supply row === */}
      <rect x="50" y="405" width="145" height="60" rx="4" fill="rgba(255,255,255,0.01)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
      <text x="60" y="420" fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="Share Tech Mono">24VDC PSU</text>
      <rect x="62" y="426" width="60" height="32" rx="3" fill="rgba(52,211,153,0.06)" stroke="rgba(52,211,153,0.3)" strokeWidth="1"/>
      <text x="92" y="448" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="Share Tech Mono">PSU</text>
      <circle cx="140" cy="442" r="6" fill="rgba(52,211,153,0.1)" stroke="#34d399" strokeWidth="1"/>
      <text x="140" y="446" textAnchor="middle" fill="#34d399" fontSize="7" fontFamily="Share Tech Mono">ON</text>

      {/* === HMI panel === */}
      <rect x="210" y="405" width="160" height="60" rx="4" fill="rgba(167,139,250,0.04)" stroke="rgba(167,139,250,0.2)" strokeWidth="1"/>
      <text x="220" y="420" fill="rgba(167,139,250,0.5)" fontSize="8" fontFamily="Share Tech Mono">HMI PANEL</text>
      <rect x="222" y="426" width="100" height="32" rx="3" fill="rgba(167,139,250,0.08)" stroke="rgba(167,139,250,0.3)" strokeWidth="1"/>
      {/* Fake screen scanlines */}
      {[0,1,2,3].map(i => (
        <line key={i} x1="226" y1={432 + i*7} x2="318" y2={432 + i*7} stroke="rgba(167,139,250,0.2)" strokeWidth="0.8"/>
      ))}
      <text x="272" y="448" textAnchor="middle" fill="rgba(167,139,250,0.6)" fontSize="8" fontFamily="Share Tech Mono">TP700</text>

      {/* === Cable duct at bottom === */}
      <rect x="50" y="478" width="320" height="30" rx="3" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
      <text x="60" y="498" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="Share Tech Mono">CABLE MANAGEMENT DUCT — 60×40mm</text>

      {/* Spotlight overlay */}
      <rect x="20" y="20" width="380" height="520" rx="8" fill="url(#spotlight)" style={{ mixBlendMode: 'screen' }}/>
    </svg>
  )
}

/* ── Spec cards data ──────────────────────────────────────── */
const SPECS = [
  {
    title: 'Enclosure Rating',
    value: 'IP65 / NEMA 4X',
    desc: 'Dust-tight and water-resistant stainless steel or powder-coated mild steel enclosures.',
    color: '#a78bfa',
  },
  {
    title: 'Supply Voltage',
    value: '3-Phase 400VAC',
    desc: 'Designed for industrial mains with full surge protection, EMC filtering, and safety interlocks.',
    color: '#ffab00',
  },
  {
    title: 'Control Voltage',
    value: '24 VDC Safety Bus',
    desc: 'Separated PELV control circuit, fused per circuit group with diagnostics per channel.',
    color: '#34d399',
  },
  {
    title: 'Compliance',
    value: 'IEC 61439-1/2',
    desc: 'Factory acceptance tested, fully documented single-line and wiring diagrams in EPLAN.',
    color: '#a78bfa',
  },
]

/* ── Page ─────────────────────────────────────────────────── */
export default function Hardware() {
  const svgWrapRef  = useRef(null)
  const spotRef     = useRef({ x: 0.5, y: 0.5 })
  const [spotPos, setSpotPos]  = [useRef({ x: '50%', y: '45%' }), () => {}]

  // Track mouse relative to SVG wrapper for spotlight
  const handleMouseMove = useCallback((e) => {
    const rect = svgWrapRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top)  / rect.height
    spotRef.current = { x, y }
    // Force re-render via DOM manipulation for performance (no React state)
    const el = svgWrapRef.current?.querySelector('radialGradient#spotlight')
    if (el) {
      el.setAttribute('cx', x)
      el.setAttribute('cy', y)
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    const el = svgWrapRef.current?.querySelector('radialGradient#spotlight')
    if (el) { el.setAttribute('cx', '0.5'); el.setAttribute('cy', '0.5') }
  }, [])

  const heroRef   = useScrollReveal()
  const specsRef  = useStaggerReveal({ stagger: 0.12 })
  const processRef = useStaggerReveal({ stagger: 0.1 })

  return (
    <div className="hardware page-enter">
      {/* Page hero */}
      <section className="page-hero section" ref={heroRef}>
        <div className="label-tag">Engineering & Hardware</div>
        <h1 className="section-heading" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}>
          Electrical Control<br/><span className="text-cyan">Cabinets</span>
        </h1>
        <p className="section-sub">
          Precision-engineered enclosures housing every element of your automation system — designed, built, tested, and delivered ready for installation.
        </p>
      </section>

      {/* ── Cabinet showcase ──────────────────────────── */}
      <section className="section cabinet-section" id="cabinet">
        <div
          ref={svgWrapRef}
          className="cabinet-svg-wrap glass-card"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <CabinetSVG spotlightPos={spotRef.current} />
          <div className="cabinet-svg-hint mono">Move cursor to illuminate components</div>
        </div>

        <div className="cabinet-spec-grid">
          <div className="cabinet-label">
            <div className="label-tag">Cabinet Specifications</div>
            <h2 className="section-heading" style={{ fontSize: '1.8rem' }}>Built to Industrial Standards</h2>
            <p className="section-sub" style={{ fontSize: '0.88rem' }}>
              Every cabinet leaves our workshop with a full Factory Acceptance Test (FAT), complete documentation package, and component traceability records.
            </p>
          </div>
          <div ref={specsRef} className="spec-cards">
            {SPECS.map(s => (
              <div key={s.title} className="spec-card glass-card" style={{ '--spec-color': s.color }}>
                <div className="spec-card__value" style={{ color: s.color }}>{s.value}</div>
                <div className="spec-card__title">{s.title}</div>
                <div className="spec-card__desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Build Process ─────────────────────────────── */}
      <section className="section process-section">
        <div className="label-tag">Our Process</div>
        <h2 className="section-heading">From Schematic to Commissioning</h2>
        <div ref={processRef} className="process-steps">
          {[
            { n: '01', title: 'Schematic Design', desc: 'EPLAN P8 single-line and wiring diagrams, cable schedules, and BOM.' },
            { n: '02', title: 'Mechanical Build', desc: 'DIN rail, bus bar, cable duct installation in certified workshop.' },
            { n: '03', title: 'Wiring & Termination', desc: 'Ferruled, labelled conductors; torque-verified terminal connections.' },
            { n: '04', title: 'FAT & Delivery', desc: 'Full powered test, insulation resistance check, and documentation pack.' },
          ].map(step => (
            <div key={step.n} className="process-step glass-card">
              <div className="process-step__num mono">{step.n}</div>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
