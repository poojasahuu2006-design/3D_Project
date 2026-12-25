import { Suspense, useCallback, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import './App.css'
import Dog from './components/Dog'
import Loader from './components/Loader'
import SceneErrorBoundary from './components/SceneErrorBoundary'

function App() {
  const [revealed, setRevealed] = useState(false)
  const handleReveal = useCallback(() => setRevealed(true), [])

  return (
    <>
      <Loader onReveal={handleReveal} />
      <main className={revealed ? 'is-revealed' : ''}>
        <div className="images">
          <img id='tomorrowland' src="/tommorowland.png" alt="" />
          <img id='navy-pier' src="/navy-pier.png" alt="" />
          <img id='msi-chicago' src="/msi-chicago.png" alt="" />
          <img id='phone' src="/phone.png" alt="" />
          <img id='kikk' src="/kikk.png" alt="" />
          <img id='kennedy' src="/kennedy.png" alt="" />
          <img id='opera' src="/opera.png" alt="" />
        </div>
        <SceneErrorBoundary>
          <Canvas
            id='canvas-elem'
            camera={{ position: [0.11, 0.05, 0.72], fov: 50 }}
            gl={{
              toneMapping: THREE.ReinhardToneMapping,
              outputColorSpace: THREE.SRGBColorSpace,
            }}
            style={{
              height: "100vh",
              width: "100vw",
              position: "fixed",
              top: 0,
              left: 0,
              zIndex: 1,
              pointerEvents: "none",
            }} >
            <Suspense fallback={null}>
              <Dog />
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>
        <section id='section-1' >
          <nav>
            <div className="nav-elem">
              <span className="brand-logo">PoojaStudio</span>
            </div>
            <div className="nav-elem">
              <i aria-hidden="true">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </i>
              <span>Our Showreel</span>
            </div>
            <div className="nav-elem">
              <i aria-hidden="true">
                <svg width="20" height="16" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={{ verticalAlign: 'middle' }}>
                  <line x1="2" y1="3" x2="22" y2="3" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                  <line x1="2" y1="17" x2="22" y2="17" />
                </svg>
              </i>
            </div>
          </nav>
          <div className="middle">
            <div className="left">
              <h1>We <br /> Make <br /> Good <br />Shit</h1>
            </div>
            <div className="right"></div>
          </div>

          <div className="first-line"></div>
          <div className="second-line"></div>

        </section>
        <section id='section-2' >
          <div className="titles">
            <div img-title="tomorrowland" className="title">
              <small>2020 - ONGOING</small>
              <h1>Tomorrowland</h1>
            </div>
            <div img-title="navy-pier" className="title">
              <small>2020 - ONGOING</small>
              <h1> Navy Pier</h1>
            </div>
            <div img-title="msi-chicago" className="title">
              <small>2020 - ONGOING</small>
              <h1>  MSI Chicago</h1>
            </div>
            <div img-title="phone" className="title">
              <small>2020 - ONGOING</small>
              <h1>This Was Louise’s Phone</h1>
            </div>
            <div img-title="kikk" className="title">
              <small>2020 - ONGOING</small>
              <h1>KIKK Festival 2018</h1>
            </div>
            <div img-title="kennedy" className="title">
              <small>2020 - ONGOING</small>
              <h1>The Kennedy Center</h1>
            </div>
            <div img-title="opera" className="title">
              <small>2020 - ONGOING</small>
              <h1>Royal Opera Of Wallonia</h1>
            </div>
          </div>


        </section>
        <section id='section-3'>
          <div className="diag-line-ethos" aria-hidden="true" />

          <div className="ethos-layout">
            <div className="ethos-spacer" />

            <div className="ethos-content">
              <div className="section-eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>This is how we do it</span>
              </div>

              <h2>
                We&apos;re crafting emotional experiences aimed at improving
                results<span className="accent">.</span>
              </h2>

              <div className="ethos-columns">
                <div className="ethos-col">
                  <p>
                    PoojaStudio is a design &amp; technology firm working globally
                    from offices based in Belgium and Chicago. Our strong focus
                    on producing high quality &amp; emotional brandings, digital
                    products and experiences became a signature.
                  </p>
                  <a href="#section-4" className="discover-link">
                    <span>Discover our values</span>
                    <span className="discover-underline" aria-hidden="true" />
                  </a>
                </div>

                <div className="ethos-col">
                  <p>
                    We&apos;re passionate about moving people and solving
                    problems for the like-minded. Think of us as a creative
                    partner obsessed with craft, motion, storytelling and
                    interactive 3D experiences across brands, arts &amp;
                    culture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer id='section-4'>
          <div className="footer-stamp">
            <span>We</span>
            <span>Make</span>
            <span>Good</span>
            <span>Shit</span>
          </div>

          <div className="footer-row">
            <div className="footer-cities">
              <span className="city-item">
                Chicago<span className="city-dot" aria-hidden="true" />
              </span>
              <span className="city-item">
                Amsterdam<span className="city-dot" aria-hidden="true" />
              </span>
              <span className="city-item">
                Paris<span className="city-dot" aria-hidden="true" />
              </span>
            </div>

            <div className="footer-socials">
              <a href="#section-1">Fb</a>
              <span>/</span>
              <a href="#section-1">Ins</a>
              <span>/</span>
              <a href="#section-1">Dri</a>
              <span>/</span>
              <a href="#section-1">Tw</a>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-contact">
              <span>We&apos;d love to hear from you</span>
              <span className="footer-dash" aria-hidden="true" />
              <a href="#section-1" className="footer-email">
                hello@yourstudio.com
              </a>
            </div>

            <div className="footer-meta">
              <a href="#section-1">Privacy Policy</a>
              <span className="footer-dash" aria-hidden="true" />
              <span className="footer-lang">
                <span className="lang-label">Language:</span>
                <svg
                  className="lang-flag"
                  width="14"
                  height="10"
                  viewBox="0 0 14 10"
                  aria-hidden="true"
                >
                  <rect width="14" height="10" fill="#ffffff" />
                  <rect width="14" height="1.1" y="0" fill="#b22234" />
                  <rect width="14" height="1.1" y="2.2" fill="#b22234" />
                  <rect width="14" height="1.1" y="4.4" fill="#b22234" />
                  <rect width="14" height="1.1" y="6.6" fill="#b22234" />
                  <rect width="14" height="1.2" y="8.8" fill="#b22234" />
                  <rect width="6.2" height="5.5" fill="#3c3b6e" />
                </svg>
                <span>English</span>
                <svg
                  className="lang-chevron"
                  width="9"
                  height="6"
                  viewBox="0 0 9 6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 1L4.5 4.5L8 1"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </div>
        </footer>

        <a href='#section-1' className='target-dot' aria-label='Scroll to top'>
          <span />
        </a>
      </main>
    </>
  )
}

export default App