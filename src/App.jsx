import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import Dog from './components/Dog'
import './App.css'

function App() {
  return (
    <>
      <main>
        <Canvas
          camera={{ position: [0, 0, 0.55] }}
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
            backgroundImage: 'url(/background-l.png)',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
          }}
        >
          <Suspense fallback={null}>
            <Dog />
          </Suspense>
        </Canvas>
        <section></section>
        <section></section>
        <section></section>
      </main>
    </>
  )
}

export default App
