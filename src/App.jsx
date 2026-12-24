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
            <span>Work</span>
          </h1>
        </div>

        <a
          href="#section-2"
          className="hero-target-dot"
          aria-label="Scroll to Featured Projects"
        >
          <span className="target-core" />
        </a>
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
        <div className="ethos-grid">
          <div className="ethos-left">
            <div className="section-eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              <span>This is how we do it</span>
            </div>
            <h2>
              We&apos;re crafting emotional experiences aimed at improving
              results<span className="accent">.</span>
            </h2>
          </div>

          <div className="ethos-right">
            <p>
              Dogstudio is a multidisciplinary creative studio at the
              intersection of art, design and technology — delivering amazing
              experiences that make people talk and build strategic value for
              brands, tech, entertainment, arts &amp; culture.
            </p>
            <div className="ethos-links">
              <a href="#section-2">Fb</a>
              <span>/</span>
              <a href="#section-2">Ins</a>
              <span>/</span>
              <a href="#section-2">Dri</a>
              <span>/</span>
              <a href="#section-2">Tw</a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Footer */}
      <footer id="section-4">
        <div className="footer-cities">
          {CITIES.map((city) => (
            <div key={city} className="city-col">
              <h3>
                {city}
                <span className="accent">.</span>
              </h3>
              <p>Creative Direction &amp; Production</p>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span className="footer-brand">
            DOGSTUDIO / DEPT. — Interactive Clone Practice
          </span>
          <a href="#section-1" className="footer-top-link">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  )
}

export default App
