import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import Dog from './components/Dog'
import './App.css'

function App() {
  return (
    <>
    <main>
      <Canvas style={{
        height:"100vh",
        width:"100vw",
        position:"absolute",
        top:0,
        left:0,
      }

      }>

      </Canvas>
      <section></section>
      <section></section>
      <section></section>
    </main>
      
    </>
  )
}

export default App
