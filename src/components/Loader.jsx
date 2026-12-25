import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'
import './Loader.css'

// Smooth cubic easing for steady, unhurried progress motion
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

// Layered geometric dog bust SVG (rendered as dark silhouette + progressive fill)
const DogMark = ({ variant }) => (
  <svg
    className={`loader-dog-svg ${variant}`}
    viewBox="0 0 320 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`fur-main-${variant}`} x1="60" y1="40" x2="265" y2="275" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#354372" />
        <stop offset="42%" stopColor="#1b233c" />
        <stop offset="100%" stopColor="#0f1423" />
      </linearGradient>
      <linearGradient id={`fur-cyan-${variant}`} x1="150" y1="40" x2="268" y2="190" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#5ec8d8" stopOpacity="0.92" />
        <stop offset="55%" stopColor="#2b6b84" stopOpacity="0.78" />
        <stop offset="100%" stopColor="#182742" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id={`fur-violet-${variant}`} x1="64" y1="120" x2="195" y2="278" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.7" />
        <stop offset="55%" stopColor="#3c3468" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#13182a" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id={`rim-crimson-${variant}`} x1="60" y1="275" x2="268" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#e53935" stopOpacity="0.9" />
        <stop offset="55%" stopColor="#a78bfa" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#5ec8d8" stopOpacity="0.9" />
      </linearGradient>
    </defs>

    {variant === 'silhouette' ? (
      <path
        d="M54 276 L68 212 L84 162 L104 128 L116 44 L142 98 L146 100 L166 36 L184 114 L208 140 L256 166 L268 174 L260 188 L236 198 L242 206 L212 214 L186 212 L194 246 L214 278 Z"
        fill="rgba(22, 29, 49, 0.55)"
        stroke="rgba(167, 139, 250, 0.28)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    ) : (
      <g strokeLinejoin="round">
        {/* Back ear */}
        <polygon points="104,128 116,44 142,98" fill={`url(#fur-violet-${variant})`} />
        <polygon points="116,44 134,104 118,122" fill="#0d111e" opacity="0.72" />

        {/* Front ear */}
        <polygon points="146,100 166,36 184,114" fill={`url(#fur-cyan-${variant})`} />
        <polygon points="166,36 176,108 158,106" fill="#0c111d" opacity="0.65" />

        {/* Crown, brow, and muzzle bridge */}
        <polygon points="104,128 142,98 184,114 146,154" fill={`url(#fur-main-${variant})`} />
        <polygon points="146,154 184,114 208,140 182,168" fill={`url(#fur-cyan-${variant})`} opacity="0.88" />
        <polygon points="184,114 208,140 256,166 206,162" fill={`url(#fur-cyan-${variant})`} />

        {/* Snout, nose pad, and lower jaw */}
        <polygon points="206,162 256,166 260,188 208,196" fill={`url(#fur-main-${variant})`} />
        <polygon points="256,166 268,174 260,188 248,180" fill="#05070c" />
        <polygon points="208,196 236,198 242,206 212,214 186,212" fill="#121728" />

        {/* Cheek and angular ruff */}
        <polygon points="146,154 182,168 208,196 164,198" fill={`url(#fur-violet-${variant})`} opacity="0.92" />
        <polygon points="164,198 208,196 186,212 148,224" fill="#171f36" />
        <polygon points="104,128 146,154 164,198 122,204 84,162" fill={`url(#fur-violet-${variant})`} />

        {/* Neck and shoulders */}
        <polygon points="84,162 122,204 148,224 136,246 68,212" fill="#182038" />
        <polygon points="68,212 136,246 122,282 54,276" fill={`url(#fur-violet-${variant})`} opacity="0.85" />
        <polygon points="136,246 148,224 186,212 194,246 214,278 122,282" fill={`url(#fur-main-${variant})`} />
        <polygon points="148,224 186,212 162,258" fill="#101627" opacity="0.7" />
        <polygon points="186,212 194,246 214,278 162,258" fill="#1f3a52" opacity="0.65" />

        {/* Glossy black eye with subtle lower teal sheen */}
        <path d="M174 148 Q186 138 199 148 Q186 155 174 148 Z" fill="#020306" />
        <path d="M178 150 Q186 154 195 149" stroke="#3bb2c4" strokeWidth="1.2" strokeLinecap="round" opacity="0.78" />
        <circle cx="184" cy="145" r="1.4" fill="#d7f3f9" opacity="0.55" />

        {/* Crisp rim highlight contour */}
        <path
          d="M54 276 L68 212 L84 162 L104 128 L116 44 L142 98 L146 100 L166 36 L184 114 L208 140 L256 166 L268 174 L260 188 L236 198 L242 206 L212 214 L186 212 L194 246 L214 278"
          stroke={`url(#rim-crimson-${variant})`}
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Thin subtle geometric facet highlights */}
        <path d="M116 44 L126 108 M166 36 L182 114 M208 140 L256 166" stroke="rgba(229, 57, 53, 0.55)" strokeWidth="0.9" />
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

  // Lock page scroll until the preloader finishes fading out
  useEffect(() => {
    if (isHidden) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isHidden])

  // Interpolate progress slowly, hold briefly at 100%, then crossfade into the hero
  useEffect(() => {
    startedAtRef.current = performance.now()
    let rafId = 0
    let leaveTimer = 0
    let hideTimer = 0

    const tick = (now) => {
      const elapsed = now - startedAtRef.current
      const minDuration = 3600
      const maxWait = 9000
      const rawTime = Math.min(1, elapsed / minDuration)
      const easedTime = easeInOutCubic(rawTime) * 100

      if (elapsed >= maxWait) {
        assetsDoneRef.current = true
      }

      const desired = assetsDoneRef.current
        ? easedTime
        : Math.min(92, Math.max(targetRef.current * 0.9, easedTime * 0.85))

      const next =
        progressRef.current + (desired - progressRef.current) * 0.06

      progressRef.current =
        next >= 99.2 && rawTime >= 1 && assetsDoneRef.current ? 100 : next
      setDisplayProgress(Math.round(progressRef.current))

      if (progressRef.current >= 100 && assetsDoneRef.current) {
        if (!completedRef.current) {
          completedRef.current = true
          leaveTimer = window.setTimeout(() => {
            setIsLeaving(true)
            onRevealRef.current?.()
            hideTimer = window.setTimeout(() => setIsHidden(true), 1350)
          }, 550)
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
        <span>DOGSTUDIO</span>
        <span>/ DEPT.</span>
      </div>

      <span className="loader-diag" aria-hidden="true" />

      <div className="loader-stage">
        <div className="loader-dog-wrap" aria-hidden="true">
          <div className="loader-dog-card">
            <DogMark variant="silhouette" />
            <div
              className="loader-dog-fill"
              style={{ clipPath: `inset(${revealInset}% 0 0 0)` }}
            >
              <DogMark variant="filled" />
            </div>
          </div>
        </div>

        <div className="loader-counter">
          <span className="loader-number">{formatted}</span>
          <span className="loader-percent">%</span>
        </div>

        <p className="loader-label">Loading 3D Experience</p>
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
