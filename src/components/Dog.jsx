import { useEffect } from 'react'
import * as THREE from 'three'
import { useAnimations, useGLTF, useTexture } from '@react-three/drei'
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

    // Smooth glossy obsidian-teal eye matcap (fur normal map ke bina)
    const eyeCanvas = document.createElement('canvas')
    eyeCanvas.width = 256
    eyeCanvas.height = 256
    const ctx = eyeCanvas.getContext('2d')

    ctx.fillStyle = '#000000'
    ctx.fillRect(0, 0, 256, 256)

    // Lower cyan-teal iris crescent around the outer lower edge
    const tealGlow = ctx.createRadialGradient(128, 186, 10, 128, 174, 88)
    tealGlow.addColorStop(0, 'rgba(32, 146, 162, 0.9)')
    tealGlow.addColorStop(0.45, 'rgba(12, 74, 88, 0.6)')
    tealGlow.addColorStop(0.8, 'rgba(3, 18, 24, 0.2)')
    tealGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = tealGlow
    ctx.fillRect(0, 0, 256, 256)

    // Deep jet-black center pupil (middle of the eye)
    const pupil = ctx.createRadialGradient(128, 128, 30, 128, 128, 62)
    pupil.addColorStop(0, 'rgba(0, 0, 0, 1)')
    pupil.addColorStop(0.72, 'rgba(0, 0, 0, 0.98)')
    pupil.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = pupil
    ctx.fillRect(0, 0, 256, 256)

    // Subtle dark upper lid falloff
    const lidShade = ctx.createLinearGradient(0, 0, 0, 118)
    lidShade.addColorStop(0, 'rgba(0, 0, 0, 0.99)')
    lidShade.addColorStop(0.7, 'rgba(0, 0, 0, 0.6)')
    lidShade.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = lidShade
    ctx.fillRect(0, 0, 256, 128)

    // Tiny glossy wet cornea catchlight
    const catchlight = ctx.createRadialGradient(152, 92, 1, 152, 92, 14)
    catchlight.addColorStop(0, 'rgba(185, 234, 245, 0.34)')
    catchlight.addColorStop(1, 'rgba(185, 234, 245, 0)')
    ctx.fillStyle = catchlight
    ctx.fillRect(132, 72, 40, 40)

    const eyeMatcap = new THREE.CanvasTexture(eyeCanvas)
    eyeMatcap.colorSpace = THREE.SRGBColorSpace
    eyeMatcap.needsUpdate = true

    const eyeMaterial = new THREE.MeshMatcapMaterial({
      matcap: eyeMatcap,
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
      if (child.name.includes('Reye') || child.name.includes('Leye')) {
        child.material = eyeMaterial
      } else if (child.name.includes('DOG')) {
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
      eyeMaterial.dispose()
      eyeMatcap.dispose()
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
    </>
  )
}

export default Dog
