import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import Dog from './components/Dog'
import './App.css'

const PROJECTS = [
  {
    key: 'tomorrowland',
    year: '2020 - ONGOING',
    label: 'Tomorrowland',
    src: '/tommorowland.png',
  },
  {
    key: 'navy-pier',
    year: '2018 - TODAY',
    label: 'Navy Pier',
    src: '/navy-pier.png',
  },
  {
    key: 'msi-chicago',
    year: '2015 - TODAY',
    label: 'MSI Chicago',
    src: '/msi-chicago.png',
  },
  {
    key: 'phone',
    year: '2016',
    label: "This Was Louise's Phone",
    src: '/phone.png',
  },
  {
    key: 'kikk',
    year: '2012 - TODAY',
    label: 'KIKK Festival 2018',
    src: '/kikk.png',
  },
  {
    key: 'kennedy',
    year: '2017',
    label: 'The Kennedy Center',
    src: '/kennedy.png',
  },
  {
    key: 'opera',
    year: '2016 - ONGOING',
    label: 'Royal Opera Of Wallonia',
    src: '/opera.png',
  },
]

const CITIES = ['Chicago', 'Amsterdam', 'Paris']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      {/* Fullscreen layered backgrounds (deep midnight slate + transparent aurora glow) */}
      <div className="images" aria-hidden="true">
        <img className="bg-default" src="/background-l.png" alt="" />
        {PROJECTS.map(({ key, src }) => (
          <img key={key} id={key} src={src} alt="" />
        ))}
        <div className="bg-hover-scrim" />
      </div>

      {/* Fixed transparent 3D WebGL stage */}
      <Canvas
        camera={{ position: [0.06, -0.03, 0.64], fov: 52 }}
        gl={{
          toneMapping: THREE.ReinhardToneMapping,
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
          <Dog />
        </Suspense>
      </Canvas>

      {/* Fixed minimal navigation bar */}
      <nav className="top-nav">
        <a href="#section-1" className="brand">
          <span>DOGSTUDIO</span>
          <span>/ DEPT.</span>
        </a>

        <a href="#section-2" className="nav-reel">
          <span className="reel-chevron" aria-hidden="true">›</span>
          Our Showreel
        </a>

        <button
          type="button"
          className="menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <span className={`menu-line ${menuOpen ? 'open-1' : ''}`} />
          <span className={`menu-line ${menuOpen ? 'open-2' : ''}`} />
          <span className={`menu-line ${menuOpen ? 'open-3' : ''}`} />
        </button>
      </nav>

      {/* Overlay Menu */}
      <div className={`menu-overlay ${menuOpen ? 'is-open' : ''}`}>
        <a href="#section-1" onClick={() => setMenuOpen(false)}>
          Home
        </a>
        <a href="#section-2" onClick={() => setMenuOpen(false)}>
          Featured Projects
        </a>
        <a href="#section-3" onClick={() => setMenuOpen(false)}>
          About
        </a>
        <a href="#section-4" onClick={() => setMenuOpen(false)}>
          Contact
        </a>
      </div>

      {/* Section 1: Pure dramatic Dogstudio hero */}
      <section id="section-1">
        <span className="diag-line diag-line-left" aria-hidden="true" />
        <span className="diag-line diag-line-right" aria-hidden="true" />

        <div className="hero-title-wrap">
          <h1>
            <span>We</span>
            <span>Make</span>
            <span>Good</span>
            <span>Shit</span>
          </h1>
        </div>
      </section>

      {/* Section 2: Featured Projects (drives hover matcap + background transitions) */}
      <section id="section-2">
        <div className="section-eyebrow">
          <span className="eyebrow-bar" aria-hidden="true" />
          <span>Featured Projects</span>
        </div>

        <div className="titles">
          {PROJECTS.map(({ key, year, label }) => (
            <div key={key} className="title" img-title={key}>
              <div className="title-year">{year}</div>
              <div className="title-main">
                <h2>{label}</h2>
                <span className="title-arrow" aria-hidden="true">↗</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Studio Ethos */}
      <section id="section-3">
        <span className="diag-line diag-line-ethos" aria-hidden="true" />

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
                  Dogstudio is a design &amp; technology firm working globally
                  from offices based in Belgium and Chicago. Our strong focus on
                  producing high quality &amp; emotional brandings, digital
                  products and experiences became a signature.
                </p>
                <a href="#section-4" className="discover-link">
                  <span>Discover our values</span>
                  <span className="discover-underline" aria-hidden="true" />
                </a>
              </div>

              <div className="ethos-col">
                <p>
                  We&apos;re passionate about moving people and solving problems
                  for the like-minded. Think of us as a creative partner
                  obsessed with craft, motion, storytelling and interactive 3D
                  experiences across brands, arts &amp; culture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Footer */}
      <footer id="section-4">
        <div className="footer-stamp">
          <span>We</span>
          <span>Make</span>
          <span>Good</span>
          <span>Shit</span>
        </div>

        <div className="footer-row">
          <div className="footer-cities">
            {CITIES.map((city) => (
              <span key={city} className="city-item">
                {city}
                <span className="city-dot" aria-hidden="true" />
              </span>
            ))}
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

      <a
        href="#section-1"
        className="scroll-target-dot"
        aria-label="Scroll to top"
      >
        <span className="target-core" />
      </a>
    </main>
  )
}

export default App
