import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useProgress } from '@react-three/drei'
import SceneErrorBoundary from './SceneErrorBoundary'
import './Loader.css'

// Smooth cubic easing for steady, unhurried progress motion
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

// Slowly rotating 3D rings and crystalline core for the preloader
const LoaderSculpture = ({ progressRef, leavingRef }) => {
  const groupRef = useRef(null)
  const coreRef = useRef(null)
  const outerRingRef = useRef(null)
  const innerRingRef = useRef(null)

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const ratio = progressRef.current / 100
    const exitBoost = leavingRef.current ? 0.65 : 1

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (0.28 + ratio * 0.22) * exitBoost
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.06
      const targetScale = leavingRef.current ? 1.16 : 1
      const s =
        groupRef.current.scale.x +
        (targetScale - groupRef.current.scale.x) * Math.min(1, delta * 2.2)
      groupRef.current.scale.setScalar(s)
    }

    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.32
      coreRef.current.rotation.z += delta * 0.18
      const pulse = 0.94 + Math.sin(t * 1.5) * 0.05
      coreRef.current.scale.setScalar(pulse)
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.45) * 0.22
      outerRingRef.current.rotation.z += delta * 0.18
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.55) * 0.24
      innerRingRef.current.rotation.x -= delta * 0.24
    }
  })

  return (
    <group ref={groupRef}>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.72, 0]} />
        <meshStandardMaterial
          color="#1a2238"
          metalness={0.85}
          roughness={0.22}
          emissive="#1e3a5f"
          emissiveIntensity={0.45}
        />
      </mesh>

      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.38, 0.018, 16, 120]} />
        <meshStandardMaterial
          color="#e53935"
          emissive="#e53935"
          emissiveIntensity={0.8}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.08, 0.014, 16, 100]} />
        <meshStandardMaterial
          color="#5ec8d8"
          emissive="#3b82a6"
          emissiveIntensity={0.65}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>

      <mesh rotation={[0.4, 0.8, 0]}>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial
          color="#6b7aa1"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>
    </group>
  )
}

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
  const leavingRef = useRef(false)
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
            leavingRef.current = true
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
        <div className="loader-canvas-wrap" aria-hidden="true">
          <SceneErrorBoundary>
            <Canvas
              camera={{ position: [0, 0, 5], fov: 42 }}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={0.45} />
              <pointLight position={[3.5, 2.5, 4]} color="#7dd3fc" intensity={22} />
              <pointLight position={[-3.5, -2, 3]} color="#a78bfa" intensity={16} />
              <pointLight position={[0, -3, -2]} color="#e53935" intensity={12} />
              <LoaderSculpture
                progressRef={progressRef}
                leavingRef={leavingRef}
              />
            </Canvas>
          </SceneErrorBoundary>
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
