import { Suspense, useCallback, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import './App.css'
import Shoe from './components/Shoe'
import { SHOE_EDITIONS } from './constants/editions'
import Loader from './components/Loader'
import SceneErrorBoundary from './components/SceneErrorBoundary'

function App() {
  const [revealed, setRevealed] = useState(false)
  const [activeEdition, setActiveEdition] = useState('midnight')
  const [previewEdition, setPreviewEdition] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleReveal = useCallback(() => setRevealed(true), [])
  const currentEdition = previewEdition || activeEdition

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeAndScroll = (selector) => {
    setMenuOpen(false)
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Loader onReveal={handleReveal} />

      <div
        className={`menu-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="menu-drawer-inner">
          <div className="menu-drawer-links">
            <button type="button" onClick={() => closeAndScroll('#section-1')}>
              <span>01</span> Overview
            </button>
            <button type="button" onClick={() => closeAndScroll('#section-2')}>
              <span>02</span> Editions
            </button>
            <button type="button" onClick={() => closeAndScroll('#section-3')}>
              <span>03</span> Craft &amp; Tech
            </button>
            <button type="button" onClick={() => closeAndScroll('#section-4')}>
              <span>04</span> Credits
            </button>
          </div>
          <div className="menu-drawer-swatches">
            <p className="menu-drawer-label">Quick Finish Switch</p>
            <div className="swatch-row">
              {SHOE_EDITIONS.map((edition) => (
                <button
                  key={edition.id}
                  type="button"
                  className={`swatch-pill ${activeEdition === edition.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveEdition(edition.id)
                    setPreviewEdition(null)
                  }}
                >
                  <span
                    className="swatch-dot"
                    style={{ background: edition.swatch }}
                    aria-hidden="true"
                  />
                  <span>{edition.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className={revealed ? 'is-revealed' : ''}>
        <div className="images" aria-hidden="true">
          <div className="hero-backdrop" />
          <div className="backdrop-grain" />
          {SHOE_EDITIONS.map((edition) => (
            <div
              key={edition.id}
              className={`edition-bg ${edition.id === 'prism' ? 'edition-bg-prism' : ''} ${previewEdition === edition.id ? 'is-visible' : ''}`}
              style={{ backgroundColor: edition.bgTint }}
            >
              {edition.image ? <img src={edition.image} alt="" /> : null}
            </div>
          ))}
        </div>

        <SceneErrorBoundary>
          <Canvas
            id="canvas-elem"
            dpr={[1, 2]}
            camera={{ position: [0, 0.02, 1.15], fov: 40 }}
            gl={{
              antialias: true,
              alpha: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.12,
              outputColorSpace: THREE.SRGBColorSpace,
            }}
            style={{
              height: '100vh',
              width: '100vw',
              position: 'fixed',
              top: 0,
              left: 0,
              zIndex: 1,
              pointerEvents: 'none',
            }}
          >
            <Suspense fallback={null}>
              <Shoe activeEdition={currentEdition} />
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>

        <section id="section-1">
          <nav>
            <a href="#section-1" className="nav-elem">
              <span className="brand-logo">PoojaStudio</span>
            </a>

            <button
              type="button"
              className="nav-elem nav-center-btn"
              onClick={() => closeAndScroll('#section-2')}
            >
              <i aria-hidden="true">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </i>
              <span>Explore Editions</span>
            </button>

            <button
              type="button"
              className={`nav-elem nav-menu-btn ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </nav>

          <div className="middle">
            <div className="left">
              <div className="hero-copy">
                <h1>
                  Craft <br />
                  Every <br />
                  Single <br />
                  Step<span className="accent">.</span>
                </h1>

                <div className="hero-swatches" role="group" aria-label="Select shoe colorway">
                  {SHOE_EDITIONS.map((edition) => (
                    <button
                      key={edition.id}
                      type="button"
                      className={`swatch-pill ${activeEdition === edition.id ? 'is-active' : ''}`}
                      onClick={() => {
                        setActiveEdition(edition.id)
                        setPreviewEdition(null)
                      }}
                    >
                      <span
                        className="swatch-dot"
                        style={{ background: edition.swatch }}
                        aria-hidden="true"
                      />
                      <span>{edition.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="right" />
          </div>

          <div className="first-line" aria-hidden="true" />
          <div className="second-line" aria-hidden="true" />
        </section>

        <section
          id="section-2"
          onMouseLeave={() => setPreviewEdition(null)}
        >
          <div className="titles">
            {SHOE_EDITIONS.map((edition) => {
              const isSelected = activeEdition === edition.id
              const isHovered = previewEdition === edition.id
              return (
                <button
                  key={edition.id}
                  type="button"
                  img-title={edition.id}
                  className={`title ${isSelected ? 'is-selected' : ''} ${isHovered ? 'is-hovered' : ''}`}
                  onMouseEnter={() => setPreviewEdition(edition.id)}
                  onFocus={() => setPreviewEdition(edition.id)}
                  onClick={() => setActiveEdition(edition.id)}
                >
                  <small>{edition.tag}</small>
                  <span className="title-heading">
                    {edition.label}
                    {isSelected && (
                      <span
                        className="title-active-dot"
                        style={{ background: edition.swatch }}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        <section id="section-3">
          <div className="diag-line-ethos" aria-hidden="true" />

          <div className="ethos-layout">
            <div className="ethos-spacer" />

            <div className="ethos-content">
              <div className="section-eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>The engineering behind it</span>
              </div>

              <h2>
                Crafted in real-time 3D to explore form, light &amp; shaders
                <span className="accent">.</span>
              </h2>

              <div className="ethos-columns">
                <div className="ethos-col">
                  <p>
                    PoojaStudio is an interactive 3D footwear lab built with
                    React Three Fiber, Three.js, and GSAP ScrollTrigger. A
                    single glTF 2.0 sneaker swaps full PBR finishes dynamically
                    using the <code>KHR_materials_variants</code> extension.
                  </p>
                  <a href="#section-4" className="discover-link">
                    <span>View credits &amp; specs</span>
                    <span className="discover-underline" aria-hidden="true" />
                  </a>
                </div>

                <div className="ethos-col">
                  <p>
                    Hovering or selecting an edition triggers a custom GLSL{' '}
                    <code>onBeforeCompile</code> shader sweep across the mesh
                    with normal-mapped lighting, procedural studio softboxes,
                    and an iridescent Fresnel <em>Prism</em> mode.
                  </p>
                  <div className="tech-chips" aria-label="Technologies used">
                    <span>glTF 2.0</span>
                    <span>KHR_materials_variants</span>
                    <span>GLSL Shaders</span>
                    <span>GSAP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer id="section-4">
          <div className="footer-stamp">
            <span>Pooja</span>
            <span>Studio</span>
          </div>

          <div className="footer-row">
            <div className="footer-links">
              <a href="#section-1" className="city-item">
                Overview<span className="city-dot" aria-hidden="true" />
              </a>
              <a href="#section-2" className="city-item">
                Editions<span className="city-dot" aria-hidden="true" />
              </a>
              <a href="#section-3" className="city-item">
                Craft<span className="city-dot" aria-hidden="true" />
              </a>
            </div>

            <div className="footer-socials">
              <span className="footer-stack">React · Three.js · R3F · GLSL</span>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-contact">
              <span>Built by PoojaStudio</span>
              <span className="footer-dash" aria-hidden="true" />
              <a href="#section-1" className="footer-email">
                hello@poojastudio.com
              </a>
            </div>

            <div className="footer-meta">
              <a
                href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe"
                target="_blank"
                rel="noopener noreferrer"
              >
                3D Model: © Shopify (CC BY 4.0)
              </a>
              <span className="footer-dash" aria-hidden="true" />
              <span>Original AI-generated backdrops</span>
            </div>
          </div>
        </footer>

        <a href="#section-1" className="target-dot" aria-label="Scroll to top">
          <span />
        </a>
      </main>
    </>
  )
}

export default App
