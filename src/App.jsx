import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import Dog from './components/Dog'
import './App.css'

function App() {
  return (
    <>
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
    </>
  )
}

export default App
