import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import SisAutoLogo from './SisAutoLogo'
import './Preloader.css'

const BOOT_STAGES = [
  'INITIALIZING SYSTEM',
  'ENGAGING KINEMATICS',
  'CALIBRATING SERVO AXIS',
  'SCADA UPLINK ESTABLISHED',
  'AUTOMATION READY'
]

export default function Preloader({ onDone }) {
  const rootRef = useRef(null)
  const contentRef = useRef(null)
  const progressRef = useRef(null)
  const [stageIndex, setStageIndex] = useState(0)

  useEffect(() => {
    // Stage text updater
    const interval = setInterval(() => {
      setStageIndex(prev => Math.min(prev + 1, BOOT_STAGES.length - 1))
    }, 400) // update stage every 400ms

    const tl = gsap.timeline({
      onComplete: () => {
        clearInterval(interval)
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: () => {
            gsap.delayedCall(0.1, onDone)
          }
        })
      }
    })

    // Pulse the text of the logo gently
    gsap.fromTo('.logo-text', 
      { opacity: 0.4 }, 
      { opacity: 1, yoyo: true, repeat: -1, duration: 1.2, ease: 'sine.inOut' }
    )

    // Progress bar fill
    tl.to(progressRef.current, {
      width: '100%',
      duration: 2.2,
      ease: 'power2.inOut',
    }, 0)

    // Slight pop for the content wrapper going away
    tl.to(contentRef.current, {
      scale: 1.05,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in'
    }, '+=0.2')

    return () => {
      tl.kill()
      gsap.killTweensOf('.logo-arm')
      gsap.killTweensOf('.logo-text')
      clearInterval(interval)
    }
  }, [onDone])

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div className="preloader-content" ref={contentRef}>
        
        {/* Actual Brand Logo animated mechanically */}
        <div className="preloader-graphic">
          <SisAutoLogo className="preloader-brand-svg" />
        </div>

        {/* Status Text */}
        <div className="preloader-status">
          <span className="preloader-text mono">{BOOT_STAGES[stageIndex]}</span>
          <span className="preloader-dots">...</span>
        </div>

        {/* Minimal Progress Bar */}
        <div className="preloader-progress">
          <div className="progress-track">
            <div className="progress-fill" ref={progressRef} />
          </div>
        </div>

      </div>
    </div>
  )
}
