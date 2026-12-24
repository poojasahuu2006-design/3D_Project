import { Canvas,useThree } from '@react-three/fiber'
import {OrbitControls,useGLTF} from '@react-three/drei'

const Dog = () => {
  const model = useGLTF("/models/dog.drc.glb");

  return (
    <>
<primitive object={model.scene} scale={0.5} position={[0, -1, 0]} />
   
    </>
    
  )
}

export default Dog
