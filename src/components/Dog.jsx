import React from 'react'
import { Canvas,useThree } from '@react-three/fiber'
import { use } from 'react'

const Dog = () => {
    useThree({camera,scene,gl}=>{});
    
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
