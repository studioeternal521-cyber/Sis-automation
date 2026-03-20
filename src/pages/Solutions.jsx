import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useScrollReveal, useStaggerReveal } from '../hooks/useScrollReveal'
import './Solutions.css'

/* ── Live SVG Trend Graph ─────────────────────────────────── */
function TrendGraph() {
  const svgRef   = useRef(null)
  const lineRef  = useRef(null)
  const dotRef   = useRef(null)

  /* Trend data points (x,y pairs on 0-800 x 220 canvas) */
  const points = [
    [0,160],[60,130],[120,150],[180,90],[240,110],[300,70],[360,95],
    [420,55],[480,80],[540,45],[600,65],[660,35],[720,50],[780,30],[800,40],
  ]
  const polylinePoints = points.map(([x,y]) => `${x},${y}`).join(' ')

  useEffect(() => {
    const line = lineRef.current
    if (!line) return

    const length = line.getTotalLength ? line.getTotalLength() : 1200

    gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: svgRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.to(line, {
            strokeDashoffset: 0,
            duration: 3,
            ease: 'power2.inOut',
          })
          /* Move dot along path */
          gsap.fromTo(dotRef.current,
            { attr: { cx: points[0][0], cy: points[0][1] } },
            {
              attr: { cx: points[points.length-1][0], cy: points[points.length-1][1] },
              duration: 3,
              ease: 'power2.inOut',
            }
          )
        }
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="trend-wrapper glass-card">
      <div className="trend-header">
        <span className="label-tag" style={{ marginBottom: 0 }}>
          <span className="glow-dot" style={{ width: 6, height: 6 }} />
          Live Instrument Trend
        </span>
        <div className="trend-tags">
          {['TEMP_01','PRESS_02','FLOW_03'].map(t => (
            <span key={t} className="mono trend-tag">{t}</span>
          ))}
        </div>
      </div>

      <svg ref={svgRef} viewBox="0 0 800 220" className="trend-svg" aria-label="Real-time instrument trend graph">
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#f472b6" stopOpacity="0.9"/>
          </linearGradient>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.12"/>
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/>
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* Grid lines */}
        {[50,100,150,200].map(y => (
          <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
        ))}
        {[0,200,400,600,800].map(x => (
          <line key={x} x1={x} y1="0" x2={x} y2="220" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
        ))}

        {/* Y-axis labels */}
        {[['100',50],['75',100],['50',150],['25',200]].map(([val,y]) => (
          <text key={y} x="6" y={y-4} fill="rgba(255,255,255,0.25)" fontSize="10" fontFamily="Share Tech Mono">{val}</text>
        ))}

        {/* Area fill */}
        <polygon
          points={`${polylinePoints} 800,220 0,220`}
          fill="url(#areaGrad)"
        />

        {/* Main trend line */}
        <polyline
          ref={lineRef}
          points={polylinePoints}
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />

        {/* Moving dot */}
        <circle ref={dotRef} cx={points[0][0]} cy={points[0][1]} r="5" fill="#a78bfa" filter="url(#glow)"/>
      </svg>

      <div className="trend-footer mono">
        {['t-0:00','t-0:10','t-0:20','t-0:30','t-0:40','t-0:50','NOW'].map(t => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  )
}

/* ── PLC Logic SVG ────────────────────────────────────────── */
function PLCLogic() {
  const svgRef = useRef(null)

  const outputs = [
    { angle: -70, label: 'MOTOR A' },
    { angle: -35, label: 'PUMP 01' },
    { angle: 0,   label: 'VALVE B' },
    { angle: 35,  label: 'DRIVE 2' },
    { angle: 70,  label: 'RELAY C' },
  ]

  const cx = 260, cy = 200, r = 130

  useEffect(() => {
    const ctx = gsap.context(() => {
      outputs.forEach((_, i) => {
        gsap.to(`#plc-line-${i}`, {
          strokeDashoffset: -200,
          duration: 2 + i * 0.3,
          repeat: -1,
          ease: 'none',
          delay: i * 0.25,
        })
        gsap.to(`#plc-out-${i}`, {
          opacity: 1,
          repeat: -1,
          yoyo: true,
          duration: 0.8 + i * 0.2,
          ease: 'sine.inOut',
          delay: i * 0.25,
        })
      })

      /* Pulse center */
      gsap.to('#plc-center-ring', {
        r: 38, opacity: 0,
        duration: 1.8, repeat: -1, ease: 'power2.out',
      })
    }, svgRef)

    return () => ctx.revert()
  }, [])

  return (
    <svg ref={svgRef} viewBox="0 0 520 400" className="plc-svg" aria-label="PLC control logic schematic">
      <defs>
        <radialGradient id="plcGlow">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.6"/>
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/>
        </radialGradient>
        <filter id="plcFilter">
          <feGaussianBlur stdDeviation="2.5" result="c"/>
          <feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Input line from left */}
      <line x1="0" y1={cy} x2={cx-30} y2={cy} stroke="#a78bfa" strokeWidth="2" strokeDasharray="6 10" strokeOpacity="0.5"/>
      <text x="8" y={cy-8} fill="rgba(167,139,250,0.5)" fontSize="10" fontFamily="Share Tech Mono">INPUT BUS</text>

      {/* PLC body */}
      <rect x={cx-30} y={cy-40} width="60" height="80" rx="6" fill="rgba(167,139,250,0.06)" stroke="#a78bfa" strokeWidth="1.5" filter="url(#plcFilter)"/>
      <text x={cx} y={cy+6} textAnchor="middle" fill="#a78bfa" fontSize="10" fontFamily="Share Tech Mono" fontWeight="bold">PLC</text>
      <text x={cx} y={cy+18} textAnchor="middle" fill="rgba(167,139,250,0.5)" fontSize="8" fontFamily="Share Tech Mono">CPU-314</text>

      {/* Pulsing ring */}
      <circle id="plc-center-ring" cx={cx} cy={cy} r="24" fill="none" stroke="#a78bfa" strokeWidth="1" opacity="0.7"/>

      {/* Output lines */}
      {outputs.map((o, i) => {
        const rad = (o.angle * Math.PI) / 180
        const ex  = cx + r * Math.sin(rad) + 130
        const ey  = cy + r * -Math.cos(rad)
        return (
          <g key={i}>
            <line
              id={`plc-line-${i}`}
              x1={cx + 30} y1={cy}
              x2={ex - 20}  y2={ey}
              stroke="#a78bfa"
              strokeWidth="1.5"
              strokeDasharray="8 12"
              strokeOpacity="0.7"
              filter="url(#plcFilter)"
            />
            {/* Output node */}
            <rect
              id={`plc-out-${i}`}
              x={ex - 20} y={ey - 14}
              width="60" height="28"
              rx="4"
              fill="rgba(167,139,250,0.07)"
              stroke="#a78bfa"
              strokeWidth="1"
              opacity="0.6"
            />
            <text x={ex + 10} y={ey + 5} textAnchor="middle" fill="#a78bfa" fontSize="9" fontFamily="Share Tech Mono" opacity="0.85">
              {o.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

/* ── Data Logging Table ───────────────────────────────────── */
const TABLE_DATA = [
  { ts: '14:03:22', tag: 'TT-101', val: '87.4',  unit: '°C',   src: 'SQL Server' },
  { ts: '14:03:24', tag: 'PT-202', val: '3.82',  unit: 'bar',  src: 'Excel Log'  },
  { ts: '14:03:25', tag: 'FT-303', val: '124.5', unit: 'L/min',src: 'MS Access'  },
  { ts: '14:03:27', tag: 'LT-404', val: '61.2',  unit: '%',    src: 'SQL Server' },
  { ts: '14:03:29', tag: 'VT-505', val: '1450',  unit: 'RPM',  src: 'Excel Log'  },
  { ts: '14:03:31', tag: 'CT-606', val: '12.3',  unit: 'A',    src: 'MS Access'  },
  { ts: '14:03:33', tag: 'TT-102', val: '91.1',  unit: '°C',   src: 'SQL Server' },
  { ts: '14:03:35', tag: 'PT-203', val: '4.01',  unit: 'bar',  src: 'Excel Log'  },
]

function DataTable() {
  const tableRef = useStaggerReveal({ stagger: 0.06 })

  return (
    <div className="data-table-wrapper glass-card">
      <table className="data-table" aria-label="Data logging records">
        <thead>
          <tr>
            {['Timestamp','Tag ID','Value','Unit','Source'].map(h => (
              <th key={h} className="mono">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody ref={tableRef}>
          {TABLE_DATA.map((row, i) => (
            <tr key={i} className="data-row">
              <td className="mono row-ts">{row.ts}</td>
              <td className="mono row-tag">{row.tag}</td>
              <td className="row-val">{row.val}</td>
              <td className="row-unit">{row.unit}</td>
              <td>
                <span className={`row-src row-src--${row.src.replace(/\s/g,'-').toLowerCase()}`}>
                  {row.src}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ── Page ─────────────────────────────────────────────────── */
export default function Solutions() {
  const scadaRef = useScrollReveal()
  const plcRef   = useScrollReveal()
  const dataRef  = useScrollReveal()

  return (
    <div className="solutions page-enter">
      {/* Page hero */}
      <section className="page-hero section">
        <div className="label-tag">Solutions</div>
        <h1 className="section-heading" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}>
          Deep Technical<br/><span className="text-cyan">Capabilities</span>
        </h1>
        <p className="section-sub">
          From the operator's HMI screen to the raw I/O signal — we engineer every layer of your automation stack.
        </p>
      </section>

      {/* ── SCADA / HMI ─────────────────────────────────── */}
      <section className="section scada-section" id="scada">
        <div ref={scadaRef} className="scada-content">
          <div className="label-tag">SCADA / HMI</div>
          <h2 className="section-heading">Human Machine Interface</h2>
          <p className="section-sub">
            Real-time instrument monitoring via live trend graphs, alarm management, and intuitive operator panels.
            Every pixel engineered for clarity under pressure.
          </p>
          <ul className="feature-list">
            {['WinCC, FactoryTalk, Ignition platforms','Custom P&ID graphics & alarm annunciation',
              'Remote access via web-based HMI clients','Historical trending & comparative analysis'].map(f => (
              <li key={f}>
                <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 7l4 4 6-6" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <TrendGraph />
      </section>

      {/* ── PLC Logic ───────────────────────────────────── */}
      <section className="section plc-section" id="plc">
        <PLCLogic />
        <div ref={plcRef} className="plc-content">
          <div className="label-tag">PLC Programming</div>
          <h2 className="section-heading">Control Logic</h2>
          <p className="section-sub">
            Structured text, ladder logic, and function block diagrams — translated into precise machine actions through an engineered control architecture.
          </p>
          <ul className="feature-list">
            {['Siemens S7-1200/1500, Allen-Bradley CompactLogix','Modular POU design for maintainability',
              'Safety-rated SIL2/PLd logic implementation','OPC-UA & PROFINET connectivity'].map(f => (
              <li key={f}>
                <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 7l4 4 6-6" stroke="#a78bfa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Data Logging ─────────────────────────────────── */}
      <section className="section data-section" id="data">
        <div ref={dataRef} className="data-content">
          <div className="label-tag">Data Logging</div>
          <h2 className="section-heading">Database & Analytics Integration</h2>
          <p className="section-sub">
            Every process variable, every timestamp — logged, stored, and made queryable.
            Integrates with SQL Server, Excel, and MS Access out of the box.
          </p>
        </div>
        <DataTable />
      </section>
    </div>
  )
}
