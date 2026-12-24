
import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, useTexture } from '@react-three/drei'
import * as THREE from 'three'

const Dog = () => {
  const model = useGLTF('/models/dog.drc.glb')
  const { camera } = useThree()

  console.log(camera.position)

  const textures = useTexture({
    normalMap: '/models/dog_normals.jpg',
    sampleMatCap: '/matcap/mat-1.png', // mat-1.png..mat-20.png ya sample.png yahan change karo
  })

  useEffect(() => {
    const normalMap = textures.normalMap.clone()
    normalMap.flipY = false
    normalMap.needsUpdate = true

    const matcap = textures.sampleMatCap.clone()
    matcap.colorSpace = THREE.SRGBColorSpace
    matcap.needsUpdate = true

    const dogMaterial = new THREE.MeshMatcapMaterial({
      normalMap,
      matcap,
      // color: 0xFF0000, // uncomment karo agar red tint chahiye
    })

    model.scene.traverse((child) => {
      if (child.isMesh && child.name.includes('DOG')) {
        child.material = dogMaterial
      }
    })

    return () => {
      dogMaterial.dispose()
      normalMap.dispose()
      matcap.dispose()
    }
  }, [model, textures])

  return (
    <>
      <primitive
        object={model.scene}
        position={[0.25, -0.55, 0]}
        rotation={[0, Math.PI / 3.9, 0]}
      />

      <directionalLight
        position={[0, 5, 5]}
        color={0xFFFFFF}
        intensity={10}
      />

      <OrbitControls />
    </>
  )
}

export default Dog
