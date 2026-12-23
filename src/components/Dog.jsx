import { Canvas, useThree } from '@react-three/fiber'

const Scene = () => {
  const { camera } = useThree()
  console.log(camera.position)

  return (
    <mesh>
      <meshBasicMaterial color={0x00ff00} />
      <boxGeometry args={[1, 1, 1]} />
    </mesh>
  )
}

const Dog = () => {
  return (
    <Canvas>
      <Scene />
    </Canvas>
  )
}

export default Dog

