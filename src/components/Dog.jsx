import { useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'

const Dog = () => {
  const model = useGLTF('/models/dog.drc.glb')
  const { camera } = useThree()
  console.log(camera.position)

  const texture = useTexture({
    normalMap: '/models/dog_normals.jpg',
  })
 
  model.scene.traverse((child) => {
        if(child.name.includes==('Dog')) {
            child.material=new THREE.MeshStandardMaterial({
                normalMap: texture.normalMap
  })
  
        })
  return (
    <>
      <primitive object={model.scene} position={[0.25, -0.55, 0]} rotation={[0, Math.PI / 3.9, 0]} />
      <directionalLight position={[0, 5, 5]} color={0xFFFFFF} intensity={10} />
      <OrbitControls />
    </>
  )
}

export default Dog

