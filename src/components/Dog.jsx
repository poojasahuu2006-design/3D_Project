import { useThree } from '@react-three/fiber'

const Dog = () => {
  const { camera } = useThree()
  console.log(camera.position)

  return (
    <mesh>
      <meshBasicMaterial color={0x00FF00} />
      <boxGeometry args={[1, 1, 1]} />
    </mesh>
  )
}

export default Dog
