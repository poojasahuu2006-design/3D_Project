import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import Dog from './components/Dog'
import './App.css'

const HOVER_TITLES = [
  { key: 'tomorrowland', label: 'Tomorrowland', src: '/tommorowland.png' },
  { key: 'navy-pier', label: 'Navy Pier', src: '/navy-pier.png' },
  { key: 'msi-chicago', label: 'MSI Chicago', src: '/msi-chicago.png' },
  { key: 'phone', label: "This Was Louise's Phone", src: '/phone.png' },
  { key: 'kikk', label: 'KIKK Festival 2018', src: '/kikk.png' },
  { key: 'kennedy', label: 'The Kennedy Center', src: '/kennedy.png' },
  { key: 'opera', label: 'Royal Opera Of Wallonia', src: '/opera.png' },
]

function App() {
  return (
    <main>
      <div className="images">
        <img className="bg-default" src="/background-l.png" alt="" />
        {HOVER_TITLES.map(({ key, src }) => (
          <img key={key} id={key} src={src} alt="" />
        ))}
      </div>

      <div id="canvas-elem">
        <Canvas
          camera={{ position: [0, 0, 0.55] }}
          gl={{
            toneMapping: THREE.ReinhardToneMapping,
            outputColorSpace: THREE.SRGBColorSpace,
          }}
        >
          <Suspense fallback={null}>
            <Dog />
          </Suspense>
        </Canvas>
      </div>

      <section id="section-1">
        <div className="hero">
          <h1>We Make Good Shit</h1>
          <p>Scroll down to explore the 3D scene and hover titles below.</p>
        </div>
      </section>

      <section id="section-2">
        <div className="titles">
          {HOVER_TITLES.map(({ key, label }) => (
            <div key={key} className="title" img-title={key}>
              <h2>{label}</h2>
            </div>
          ))}
        </div>
      </section>

      <section id="section-3">
        <div className="footer-note">
          <p>Built with React Three Fiber &amp; GSAP</p>
        </div>
      </section>
    </main>
  )
}

export default App
