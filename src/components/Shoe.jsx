import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, useGLTF } from '@react-three/drei'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export const SHOE_EDITIONS = [
  {
    id: 'midnight',
    label: 'Midnight',
    tag: '01 / KHR VARIANT',
    swatch: '#2a4d6e',
    edgeColor: '#5ec8d8',
    variant: 'midnight',
    iridescence: 0,
    image: '/images/midnight.jpg',
    bgTint: 'rgba(10, 18, 34, 0.35)',
  },
  {
    id: 'beach',
    label: 'Beach',
    tag: '02 / KHR VARIANT',
    swatch: '#c8a98a',
    edgeColor: '#f0b880',
    variant: 'beach',
    iridescence: 0,
    image: '/images/beach.jpg',
    bgTint: 'rgba(28, 20, 16, 0.25)',
  },
  {
    id: 'street',
    label: 'Street',
    tag: '03 / KHR VARIANT',
    swatch: '#8f3034',
    edgeColor: '#e53935',
    variant: 'street',
    iridescence: 0,
    image: '/images/street.jpg',
    bgTint: 'rgba(20, 12, 16, 0.32)',
  },
  {
    id: 'prism',
    label: 'Prism',
    tag: '04 / GLSL SHADER',
    swatch: 'linear-gradient(135deg, #5ec8d8 0%, #a78bfa 55%, #e53935 100%)',
    edgeColor: '#a78bfa',
    variant: 'midnight',
    iridescence: 1,
    image: '/images/prism.jpg',
    bgTint: 'rgba(18, 12, 32, 0.28)',
  },
]

const EDITION_MAP = Object.fromEntries(SHOE_EDITIONS.map((e) => [e.id, e]))

const Shoe = ({ activeEdition }) => {
  const gltf = useGLTF('/models/shoe.glb')
  const rootRef = useRef(null)
  const floatRef = useRef(null)
  const materialRef = useRef(null)
  const uniformsRef = useRef(null)
  const variantMapsRef = useRef({})
  const pointerRef = useRef({ x: 0, y: 0 })

  const size = useThree((state) => state.size)
  const isCompact = size.width < 900

  // Center and scale the shoe consistently regardless of internal GLB transforms
  const { centerOffset, baseScale } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(gltf.scene)
    const center = new THREE.Vector3()
    const dim = new THREE.Vector3()
    box.getCenter(center)
    box.getSize(dim)
    const maxAxis = Math.max(dim.x, dim.y, dim.z) || 1
    const targetSize = 0.62
    const scale = targetSize / maxAxis
    return {
      centerOffset: [-center.x * scale, -center.y * scale, -center.z * scale],
      baseScale: scale,
    }
  }, [gltf.scene])

  // Track subtle mouse parallax across the whole window
  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  // Extract KHR_materials_variants PBR maps and attach custom GLSL wipe + Fresnel shader
  useEffect(() => {
    let cancelled = false
    let shoeMesh = null

    gltf.scene.traverse((child) => {
      if (child.isMesh && !shoeMesh) {
        shoeMesh = child
      }
    })

    if (!shoeMesh) return undefined

    const originalMaterial = shoeMesh.material
    const fallbackMap = originalMaterial.map

    const loadVariantMaps = async () => {
      const maps = {}
      const parser = gltf.parser
      const json = parser?.json
      const variantsList = json?.extensions?.KHR_materials_variants?.variants
      const meshDef = json?.meshes?.[0]?.primitives?.[0]
      const mappings = meshDef?.extensions?.KHR_materials_variants?.mappings

      if (variantsList && mappings && parser?.getDependency) {
        await Promise.all(
          mappings.map(async (mapping) => {
            const mat = await parser.getDependency('material', mapping.material)
            if (mat?.map) {
              mapping.variants.forEach((variantIndex) => {
                const variantName = variantsList[variantIndex]?.name?.toLowerCase()
                if (variantName) {
                  maps[variantName] = mat.map
                }
              })
            }
          }),
        )
      }

      if (cancelled) return

      // Ensure at least a fallback texture exists for every edition
      variantMapsRef.current = {
        midnight: maps.midnight || fallbackMap,
        beach: maps.beach || fallbackMap,
        street: maps.street || fallbackMap,
      }

      const initialEdition = EDITION_MAP[activeEdition] || SHOE_EDITIONS[0]
      const initialMap = variantMapsRef.current[initialEdition.variant] || fallbackMap

      const uniforms = {
        uMapFrom: { value: initialMap },
        uMapTo: { value: initialMap },
        uProgress: { value: 1.2 },
        uEdgeColor: { value: new THREE.Color(initialEdition.edgeColor) },
        uIridescence: { value: initialEdition.iridescence },
        uTime: { value: 0 },
      }
      uniformsRef.current = uniforms

      const shaderMaterial = originalMaterial.clone()
      shaderMaterial.name = 'PoojaStudioShoeShader'
      shaderMaterial.envMapIntensity = 1.05
      shaderMaterial.customProgramCacheKey = () => 'poojastudio-shoe-shader-v1'

      shaderMaterial.onBeforeCompile = (shader) => {
        shader.uniforms.uMapFrom = uniforms.uMapFrom
        shader.uniforms.uMapTo = uniforms.uMapTo
        shader.uniforms.uProgress = uniforms.uProgress
        shader.uniforms.uEdgeColor = uniforms.uEdgeColor
        shader.uniforms.uIridescence = uniforms.uIridescence
        shader.uniforms.uTime = uniforms.uTime

        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            `
              #include <common>
              varying vec3 vObjPos;
            `,
          )
          .replace(
            '#include <begin_vertex>',
            `
              #include <begin_vertex>
              vObjPos = position;
            `,
          )

        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `
              #include <common>
              uniform sampler2D uMapFrom;
              uniform sampler2D uMapTo;
              uniform float uProgress;
              uniform vec3 uEdgeColor;
              uniform float uIridescence;
              uniform float uTime;
              varying vec3 vObjPos;

              vec3 prismPalette(float t) {
                vec3 a = vec3(0.45, 0.48, 0.56);
                vec3 b = vec3(0.48, 0.42, 0.48);
                vec3 c = vec3(1.0, 1.0, 1.0);
                vec3 d = vec3(0.05, 0.34, 0.62);
                return a + b * cos(6.28318 * (c * t + d));
              }

              float shoeWipeCoord(vec3 p) {
                return clamp((p.x * 0.42 + p.y * 0.34) + 0.5, 0.0, 1.0);
              }
            `,
          )
          .replace(
            '#include <map_fragment>',
            `
              #ifdef USE_MAP
                float wipeCoord = shoeWipeCoord(vObjPos);
                float wipeMask = 1.0 - smoothstep(uProgress - 0.14, uProgress, wipeCoord);

                vec4 colFrom = texture2D(uMapFrom, vMapUv);
                vec4 colTo = texture2D(uMapTo, vMapUv);
                vec4 sampledDiffuseColor = mix(colFrom, colTo, wipeMask);

                // Darken base albedo subtly in Prism shader mode so Fresnel sheen pops
                vec3 obsidianBase = sampledDiffuseColor.rgb * vec3(0.26, 0.28, 0.36);
                sampledDiffuseColor.rgb = mix(sampledDiffuseColor.rgb, obsidianBase, uIridescence * 0.78);

                diffuseColor *= sampledDiffuseColor;
              #endif
            `,
          )
          .replace(
            '#include <emissivemap_fragment>',
            `
              #include <emissivemap_fragment>

              // Glowing leading edge during heel-to-toe GLSL colorway transition
              float seamCoord = shoeWipeCoord(vObjPos);
              float isSweeping = step(0.005, uProgress) * step(uProgress, 1.13);
              float seamBand = exp(-pow((seamCoord - (uProgress - 0.07)) * 18.0, 2.0));
              totalEmissiveRadiance += uEdgeColor * seamBand * isSweeping * 0.95;

              // Animated thin-film Fresnel iridescence for the Prism shader edition
              if (uIridescence > 0.001) {
                vec3 viewDir = normalize(vViewPosition);
                float ndotv = clamp(dot(normalize(normal), viewDir), 0.0, 1.0);
                float fresnel = pow(1.0 - ndotv, 2.2);
                float band = ndotv * 1.4 + vObjPos.x * 0.45 + vObjPos.y * 0.55 + uTime * 0.22;
                vec3 irid = prismPalette(band);
                totalEmissiveRadiance += irid * fresnel * uIridescence * 1.15;
                totalEmissiveRadiance += irid * 0.06 * uIridescence;
              }
            `,
          )
      }

      shoeMesh.material = shaderMaterial
      materialRef.current = shaderMaterial
      shoeMesh.castShadow = true
      shoeMesh.receiveShadow = true
    }

    loadVariantMaps()

    return () => {
      cancelled = true
      if (materialRef.current) {
        gsap.killTweensOf(uniformsRef.current?.uProgress)
        gsap.killTweensOf(uniformsRef.current?.uIridescence)
        shoeMesh.material = originalMaterial
        materialRef.current.dispose()
        materialRef.current = null
      }
      uniformsRef.current = null
    }
    // Initial shader setup runs once per loaded GLTF; edition updates run in the effect below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gltf])

  // Trigger diagonal GLSL shader transition whenever activeEdition changes
  useEffect(() => {
    const uniforms = uniformsRef.current
    const maps = variantMapsRef.current
    if (!uniforms || !Object.keys(maps).length) return

    const edition = EDITION_MAP[activeEdition] || SHOE_EDITIONS[0]
    const nextMap = maps[edition.variant]
    if (!nextMap) return

    const targetEdge = new THREE.Color(edition.edgeColor)

    gsap.killTweensOf(uniforms.uProgress)
    gsap.killTweensOf(uniforms.uIridescence)
    gsap.killTweensOf(uniforms.uEdgeColor)

    const mapChanged = uniforms.uMapTo.value !== nextMap
    if (mapChanged) {
      uniforms.uMapFrom.value = uniforms.uMapTo.value
      uniforms.uMapTo.value = nextMap
      uniforms.uProgress.value = 0.0
      gsap.to(uniforms.uProgress, {
        value: 1.2,
        duration: 0.72,
        ease: 'power3.inOut',
        onComplete: () => {
          uniforms.uMapFrom.value = nextMap
        },
      })
    }

    gsap.to(uniforms.uEdgeColor.value, {
      r: targetEdge.r,
      g: targetEdge.g,
      b: targetEdge.b,
      duration: 0.35,
    })

    gsap.to(uniforms.uIridescence, {
      value: edition.iridescence,
      duration: 0.65,
      ease: 'power2.inOut',
    })
  }, [activeEdition])

  // Continuous gentle levitation + mouse parallax + shader clock
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (uniformsRef.current) {
      uniformsRef.current.uTime.value = t
    }
    if (!floatRef.current) return

    const safeDelta = Math.min(delta, 0.05)
    const lerpFactor = 1 - Math.exp(-4 * safeDelta)

    const targetY = Math.sin(t * 1.15) * 0.014
    const targetRotZ = Math.sin(t * 0.75) * 0.02
    const targetRotY = pointerRef.current.x * 0.18
    const targetRotX = -pointerRef.current.y * 0.09

    floatRef.current.position.y = THREE.MathUtils.lerp(floatRef.current.position.y, targetY, lerpFactor)
    floatRef.current.rotation.z = THREE.MathUtils.lerp(floatRef.current.rotation.z, targetRotZ, lerpFactor)
    floatRef.current.rotation.y = THREE.MathUtils.lerp(floatRef.current.rotation.y, targetRotY, lerpFactor)
    floatRef.current.rotation.x = THREE.MathUtils.lerp(floatRef.current.rotation.x, targetRotX, lerpFactor)
  })

  // Scroll-driven choreography across Hero -> Editions -> Craft
  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const heroPos = isCompact ? { x: 0, y: 0.06, z: -0.18 } : { x: 0.22, y: -0.01, z: 0 }
      const heroRot = { x: 0.12, y: -0.52, z: 0.14 }

      const colPos = isCompact ? { x: 0, y: 0.14, z: -0.25 } : { x: 0.28, y: 0.0, z: -0.08 }
      const colRot = { x: 0.04, y: 0.08, z: 0.06 }

      const craftPos = isCompact ? { x: 0, y: 0.18, z: -0.22 } : { x: -0.25, y: 0.03, z: -0.04 }
      const craftRot = { x: 0.34, y: Math.PI * 0.78, z: -0.12 }

      gsap.set(root.position, heroPos)
      gsap.set(root.rotation, heroRot)

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#section-1',
          endTrigger: '#section-3',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      })

      tl.to(root.position, { ...colPos, ease: 'power1.inOut' }, 0)
        .to(root.rotation, { ...colRot, ease: 'power1.inOut' }, 0)
        .to(root.position, { ...craftPos, ease: 'power1.inOut' }, 1)
        .to(root.rotation, { ...craftRot, ease: 'power1.inOut' }, 1)
    },
    { dependencies: [isCompact], revertOnUpdate: true },
  )

  return (
    <>
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#f8fbff"
          position={[0, 4, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#8ec5ff"
          position={[5, 1.5, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#ffffff"
          position={[-5, 2, 3]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[5, 4, 1]}
        />
        <Lightformer
          form="ring"
          intensity={0.9}
          color="#e53935"
          position={[0, -3, -2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[5, 5, 1]}
        />
      </Environment>

      <hemisphereLight args={['#dfe9ff', '#161923', 0.7]} />
      <directionalLight position={[2.5, 4, 3.5]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-3.5, 1.2, -2.5]} intensity={1.1} color="#7cb9ff" />
      <directionalLight position={[0.5, -1.5, -2]} intensity={0.45} color="#e53935" />

      <group ref={rootRef}>
        <group ref={floatRef}>
          <primitive
            object={gltf.scene}
            position={centerOffset}
            scale={baseScale}
          />
        </group>
      </group>

      <ContactShadows
        position={[0, -0.28, 0]}
        opacity={0.42}
        scale={2.4}
        blur={2.8}
        far={1.2}
        color="#05070c"
      />
    </>
  )
}

useGLTF.preload('/models/shoe.glb')

export default Shoe
