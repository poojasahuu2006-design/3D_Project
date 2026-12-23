import React from 'react'
import { Canvas } from '@react-three/fiber'

const Dog = () => {
  return (
    <Canvas>
    <mesh>
        <meshBasicMaterial color={0x00ff00} />
        <boxGeometry args={[1, 1, 1]} />
    </mesh>
    </Canvas>
  )
}

export default Dog
