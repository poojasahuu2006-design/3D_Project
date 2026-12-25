import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'
import './Loader.css'

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

// Layered geometric sneaker side-profile SVG (dark silhouette + progressive fill)
const ShoeMark = ({ variant }) => (
  <svg
    className={`loader-shoe-svg ${variant}`}
    viewBox="0 0 360 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`upper-main-${variant}`} x1="40" y1="60" x2="320" y2="165" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#354372" />
        <stop offset="48%" stopColor="#1b233c" />
        <stop offset="100%" stopColor="#0f1423" />
      </linearGradient>
      <linearGradient id={`upper-cyan-${variant}`} x1="120" y1="50" x2="332" y2="155" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#5ec8d8" stopOpacity="0.92" />
        <stop offset="55%" stopColor="#2b6b84" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#182742" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id={`upper-violet-${variant}`} x1="36" y1="80" x2="210" y2="178" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.72" />
        <stop offset="58%" stopColor="#3c3468" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#13182a" stopOpacity="0.96" />
      </linearGradient>
      <linearGradient id={`sole-grad-${variant}`} x1="30" y1="162" x2="338" y2="176" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e8edf7" stopOpacity="0.92" />
        <stop offset="60%" stopColor="#9aa8c4" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#5ec8d8" stopOpacity="0.78" />
      </linearGradient>
      <linearGradient id={`rim-shoe-${variant}`} x1="28" y1="172" x2="336" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e53935" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.68" />
        <stop offset="100%" stopColor="#5ec8d8" stopOpacity="0.92" />
      </linearGradient>
    </defs>

    {variant === 'silhouette' ? (
      <path
        d="M36 164 L40 124 L54 84 L82 64 L106 86 Q132 104 156 80 L170 60 L204 86 L256 122 L314 136 Q334 142 332 162 L326 174 L46 176 Q34 174 36 164 Z"
        fill="rgba(22, 29, 49, 0.55)"
        stroke="rgba(167, 139, 250, 0.3)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    ) : (
      <g strokeLinejoin="round">
        {/* Heel cup */}
        <polygon points="40,124 54,84 82,64 106,86 112,148 42,150" fill={`url(#upper-violet-${variant})`} />
        {/* Ankle collar dip */}
        <polygon points="106,86 138,94 170,60 156,120 112,148" fill={`url(#upper-main-${variant})`} />
        {/* Midfoot quarter panel */}
        <polygon points="170,60 204,86 232,148 156,148 156,120" fill={`url(#upper-cyan-${variant})`} opacity="0.88" />
        {/* Vamp and toe box */}
        <polygon points="204,86 256,122 314,136 326,152 232,148" fill={`url(#upper-cyan-${variant})`} />
        {/* Dynamic side speed stripe */}
        <path
          d="M84 128 L178 106 L282 142 L248 148 L168 122 L80 144 Z"
          fill="#0c111f"
          opacity="0.72"
        />
        <path
          d="M90 130 L176 111 L258 140"
          stroke="#e53935"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.9"
        />
        {/* Laces accents */}
        <path
          d="M178 72 L192 64 M192 84 L206 76 M208 96 L222 88 M224 108 L238 100"
          stroke="#dce6f7"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.82"
        />
        {/* Sculpted midsole */}
        <path
          d="M36 164 L42 150 L232 148 L326 152 Q334 156 332 162 L326 174 L46 176 Q34 174 36 164 Z"
          fill={`url(#sole-grad-${variant})`}
        />
        <path
          d="M44 166 L324 164"
          stroke="rgba(16, 20, 34, 0.35)"
          strokeWidth="1.2"
        />
        {/* Crisp outer rim contour */}
        <path
          d="M36 164 L40 124 L54 84 L82 64 L106 86 Q132 104 156 80 L170 60 L204 86 L256 122 L314 136 Q334 142 332 162 L326 174 L46 176 Q34 174 36 164 Z"
          stroke={`url(#rim-shoe-${variant})`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    )}
  </svg>
)

const Loader = ({ onReveal }) => {
  const { active, progress, errors } = useProgress()
  const [displayProgress, setDisplayProgress] = useState(0)
  const [isLeaving, setIsLeaving] = useState(false)
  const [isHidden, setIsHidden] = useState(false)

  const progressRef = useRef(0)
  const targetRef = useRef(0)
  const assetsDoneRef = useRef(false)
  const startedAtRef = useRef(0)
  const completedRef = useRef(false)
  const onRevealRef = useRef(onReveal)

  useEffect(() => {
    onRevealRef.current = onReveal
  }, [onReveal])

  useEffect(() => {
    targetRef.current = progress
    if ((!active && progress >= 100) || errors.length > 0) {
      assetsDoneRef.current = true
    }
  }, [active, progress, errors])

  useEffect(() => {
    if (isHidden) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isHidden])

  useEffect(() => {
    startedAtRef.current = performance.now()
    let rafId = 0
    let leaveTimer = 0
    let hideTimer = 0

    const tick = (now) => {
      const elapsed = now - startedAtRef.current
      const minDuration = 2200
      const maxWait = 9000
      const rawTime = Math.min(1, elapsed / minDuration)
      const easedTime = easeInOutCubic(rawTime) * 100

      if (elapsed >= maxWait) {
        assetsDoneRef.current = true
      }

      const desired = assetsDoneRef.current
        ? easedTime
        : Math.min(92, Math.max(targetRef.current * 0.9, easedTime * 0.85))

      const next = progressRef.current + (desired - progressRef.current) * 0.08

      progressRef.current =
        next >= 99.2 && rawTime >= 1 && assetsDoneRef.current ? 100 : next
      setDisplayProgress(Math.round(progressRef.current))

      if (progressRef.current >= 100 && assetsDoneRef.current) {
        if (!completedRef.current) {
          completedRef.current = true
          leaveTimer = window.setTimeout(() => {
            setIsLeaving(true)
            onRevealRef.current?.()
            hideTimer = window.setTimeout(() => setIsHidden(true), 1200)
          }, 350)
        }
        return
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(leaveTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  if (isHidden) {
    return null
  }

  const formatted = String(displayProgress).padStart(2, '0')
  const revealInset = 100 - displayProgress

  return (
    <div
      className={`loader-overlay ${isLeaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${formatted} percent`}
    >
      <div className="loader-brand">
        <span>PoojaStudio</span>
      </div>

      <span className="loader-diag" aria-hidden="true" />

      <div className="loader-stage">
        <div className="loader-shoe-wrap" aria-hidden="true">
          <div className="loader-shoe-card">
            <ShoeMark variant="silhouette" />
            <div
              className="loader-shoe-fill"
              style={{ clipPath: `inset(${revealInset}% 0 0 0)` }}
            >
              <ShoeMark variant="filled" />
            </div>
          </div>
        </div>

        <div className="loader-counter">
          <span className="loader-number">{formatted}</span>
          <span className="loader-percent">%</span>
        </div>

        <p className="loader-label">Loading 3D Footwear Lab</p>
      </div>

      <div className="loader-progress-track" aria-hidden="true">
        <div
          className="loader-progress-bar"
          style={{ transform: `scaleX(${displayProgress / 100})` }}
        />
      </div>
    </div>
  )
}

export default Loader
