import { useEffect } from 'react'
import * as THREE from 'three'
import { OrbitControls, useAnimations, useGLTF, useTexture } from '@react-three/drei'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const MATCAP_PATHS = Array.from(
  { length: 20 },
  (_, index) => `/matcap/mat-${index + 1}.png`,
)

// Default aur hover matcap numbers (mat-1.png .. mat-20.png)
const DEFAULT_MATCAP = 2 // mat-2.png
const TITLE_MATCAPS = {
  tomorrowland: 19, // mat-19.png
  'navy-pier': 8, // mat-8.png
  'msi-chicago': 9, // mat-9.png
  phone: 12, // mat-12.png
  kikk: 10, // mat-10.png
  kennedy: 8, // mat-8.png
  opera: 13, // mat-13.png
}

const Dog = () => {
  const model = useGLTF('/models/dog.drc.glb')
  const { actions } = useAnimations(model.animations, model.scene)

  const [normalMapRaw] = useTexture(['/models/dog_normals.jpg'])
  const [branchMapRaw, branchNormalMapRaw] = useTexture([
    '/branches_diffuse.jpeg',
    '/branches_normals.jpeg',
  ])
  const matcapRaws = useTexture(MATCAP_PATHS)

  // Animation play ("Take 001")
  useEffect(() => {
    const take = actions['Take 001']
    if (!take) return
    take.reset().play()
    return () => {
      take.stop()
    }
  }, [actions])

  // Dog + Branch materials, matcap transition shader, aur hover listeners
  useEffect(() => {
    const normalMap = normalMapRaw.clone()
    normalMap.flipY = false
    normalMap.needsUpdate = true

    const branchMap = branchMapRaw.clone()
    branchMap.colorSpace = THREE.SRGBColorSpace
    branchMap.needsUpdate = true

    const branchNormalMap = branchNormalMapRaw.clone()
    branchNormalMap.needsUpdate = true

    const matcaps = matcapRaws.map((tex) => {
      const cloned = tex.clone()
      cloned.colorSpace = THREE.SRGBColorSpace
      cloned.needsUpdate = true
      return cloned
    })

    const uniforms = {
      uMatcap1: { value: matcaps[18] }, // mat-19.png
      uMatcap2: { value: matcaps[DEFAULT_MATCAP - 1] }, // mat-2.png
      uProgress: { value: 1.0 },
    }

    const dogMaterial = new THREE.MeshMatcapMaterial({
      normalMap,
      matcap: matcaps[DEFAULT_MATCAP - 1],
    })

    const branchMaterial = new THREE.MeshMatcapMaterial({
      normalMap: branchNormalMap,
      map: branchMap,
    })

    dogMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uMatcapTexture1 = uniforms.uMatcap1
      shader.uniforms.uMatcapTexture2 = uniforms.uMatcap2
      shader.uniforms.uProgress = uniforms.uProgress

      shader.fragmentShader = shader.fragmentShader.replace(
        'void main() {',
        `
          uniform sampler2D uMatcapTexture1;
          uniform sampler2D uMatcapTexture2;
          uniform float uProgress;

          void main() {
        `,
      )

      shader.fragmentShader = shader.fragmentShader.replace(
        'vec4 matcapColor = texture2D( matcap, uv );',
        `
          vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
          vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
          float transitionFactor = 0.2;

          float progress = smoothstep(
            uProgress - transitionFactor,
            uProgress,
            (vViewPosition.x + vViewPosition.y) * 0.5 + 0.5
          );

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress);
        `,
      )
    }

    model.scene.traverse((child) => {
      if (!child.isMesh) return
      if (child.name.includes('DOG')) {
        child.material = dogMaterial
      } else {
        child.material = branchMaterial
      }
    })

    const transitionToMatcap = (matcapNumber) => {
      const nextMatcap = matcaps[matcapNumber - 1]
      if (!nextMatcap) return

      gsap.killTweensOf(uniforms.uProgress)
      uniforms.uMatcap1.value = nextMatcap
      gsap.to(uniforms.uProgress, {
        value: 0.0,
        duration: 0.3,
        onComplete: () => {
          uniforms.uMatcap2.value = uniforms.uMatcap1.value
          uniforms.uProgress.value = 1.0
        },
      })
    }

    const cleanups = []

    Object.entries(TITLE_MATCAPS).forEach(([title, matcapNumber]) => {
      const el = document.querySelector(`.title[img-title="${title}"]`)
      if (!el) return
      const onEnter = () => transitionToMatcap(matcapNumber)
      el.addEventListener('mouseenter', onEnter)
      cleanups.push(() => el.removeEventListener('mouseenter', onEnter))
    })

    const titlesEl = document.querySelector('.titles')
    if (titlesEl) {
      const onLeave = () => transitionToMatcap(DEFAULT_MATCAP)
      titlesEl.addEventListener('mouseleave', onLeave)
      cleanups.push(() => titlesEl.removeEventListener('mouseleave', onLeave))
    }

    return () => {
      gsap.killTweensOf(uniforms.uProgress)
      cleanups.forEach((cleanup) => cleanup())
      dogMaterial.dispose()
      branchMaterial.dispose()
      normalMap.dispose()
      branchMap.dispose()
      branchNormalMap.dispose()
      matcaps.forEach((tex) => tex.dispose())
    }
  }, [model, normalMapRaw, branchMapRaw, branchNormalMapRaw, matcapRaws])

  // Scroll animation (#section-1 se #section-3 tak)
  useGSAP(() => {
    const section1 = document.querySelector('#section-1')
    const section3 = document.querySelector('#section-3')
    if (!section1 || !section3) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#section-1',
        endTrigger: '#section-3',
        start: 'top top',
        end: 'bottom bottom',
        markers: false, // debug ke liye true kar sakti ho
        scrub: true,
      },
    })

    tl
      .to(model.scene.position, {
        z: '-=0.75',
        y: '+=0.1',
      })
      .to(model.scene.rotation, {
        x: `+=${Math.PI / 15}`,
      })
      .to(
        model.scene.rotation,
        {
          y: `-=${Math.PI}`,
        },
        'third',
      )
      .to(
        model.scene.position,
        {
          x: '-=0.5',
          z: '+=0.6',
          y: '-=0.05',
        },
        'third',
      )
  }, [model])

  return (
    <>
      <primitive
        object={model.scene}
        position={[0.25, -0.55, 0]}
        rotation={[0, Math.PI / 3.9, 0]}
      />
      <directionalLight position={[0, 5, 5]} color={0xFFFFFF} intensity={10} />
      {/* Scroll sections add karne ke baad OrbitControls hata dena */}
      <OrbitControls />
    </>
  )
}

export default Dog
