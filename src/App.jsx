import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Dog from './components/Dog'
import './App.css'

function App() {
  return (
    <>
      <Canvas camera={{ position: [0, 0, 0.55] }}>
        <Suspense fallback={null}>
          <Dog />
        </Suspense>
      </Canvas>
    </>
  )
}

export default App
