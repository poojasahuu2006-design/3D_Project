import { useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'

const Dog = () => {
  const model = useGLTF('/models/dog.drc.glb')
  const { camera } = useThree()
  console.log(camera.position)
  camera.position.z=0.7;
  
  return (
    <>
      <primitive object={model.scene} position={[0, -0.5, 0]} />
      <directionalLight position={[0, 5, 5]} color={0xFFFFFF} intensity={10} />
      <OrbitControls />
    </>
  )
}

export default Dog

