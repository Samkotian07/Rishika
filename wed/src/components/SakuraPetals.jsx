import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Reused single Object3D outside useFrame for zero GC allocation
const _dummy = new THREE.Object3D()

const PETAL_PALETTE = ['#F8BBD0', '#F48FB1', '#FCE4EC', '#C6284F']

/**
 * Generates a soft organic rose-petal alpha + shading CanvasTexture procedurally
 * so zero external textures or .glb meshes are needed.
 */
function createPetalTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.clearRect(0, 0, size, size)

  // Heart-tipped rose petal silhouette
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(size * 0.5, size * 0.92)
  ctx.bezierCurveTo(
    size * 0.14,
    size * 0.72,
    size * 0.1,
    size * 0.25,
    size * 0.36,
    size * 0.14
  )
  ctx.quadraticCurveTo(size * 0.5, size * 0.23, size * 0.5, size * 0.23)
  ctx.quadraticCurveTo(size * 0.5, size * 0.23, size * 0.64, size * 0.14)
  ctx.bezierCurveTo(
    size * 0.9,
    size * 0.25,
    size * 0.86,
    size * 0.72,
    size * 0.5,
    size * 0.92
  )
  ctx.closePath()

  const grad = ctx.createRadialGradient(
    size * 0.5,
    size * 0.45,
    size * 0.05,
    size * 0.5,
    size * 0.52,
    size * 0.48
  )
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
  grad.addColorStop(0.75, 'rgba(255, 245, 248, 0.96)')
  grad.addColorStop(1, 'rgba(255, 230, 238, 0.85)')
  ctx.fillStyle = grad
  ctx.fill()
  ctx.restore()

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

/**
 * Lightweight curved petal BufferGeometry (4x4 grid gently cupped along X/Y).
 */
function createCurvedPetalGeometry() {
  const geo = new THREE.PlaneGeometry(0.11, 0.13, 3, 3)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    // Gentle cup curvature so petals catch warm light from multiple angles
    const zCurve = -(x * x * 9 + y * y * 4.5)
    pos.setZ(i, zCurve)
  }
  geo.computeVertexNormals()
  return geo
}

/**
 * Deterministic pseudo-random generator for stable petal distribution across mounts.
 */
function mulberry32(seed) {
  let a = seed
  return function next() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export default function SakuraPetals({ scrollProgressRef }) {
  const meshRef = useRef(null)
  const { size } = useThree()

  // 180 petals on desktop, 80 on mobile/tablet — rendered in 1 GPU draw call
  const count = size.width < 768 ? 80 : 180

  const { geometry, material, particles, colors } = useMemo(() => {
    const rand = mulberry32(20270207)
    const geo = createCurvedPetalGeometry()
    const tex = createPetalTexture()
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      alphaTest: 0.12,
      side: THREE.DoubleSide,
      roughness: 0.58,
      metalness: 0.04,
      emissive: new THREE.Color('#5A0F24'),
      emissiveIntensity: 0.18,
    })

    const data = []
    const colorArray = []
    for (let i = 0; i < count; i++) {
      const colorHex = PETAL_PALETTE[Math.floor(rand() * PETAL_PALETTE.length)]
      colorArray.push(new THREE.Color(colorHex))

      data.push({
        angle: rand() * Math.PI * 2,
        // Cylindrical spiral radius spanning both in front of and behind the couple
        radius: 0.65 + rand() * 2.15,
        height: 0.15 + rand() * 2.85,
        baseSpeed: 0.25 + rand() * 0.45,
        fallSpeed: 0.12 + rand() * 0.22,
        radialWobble: 0.12 + rand() * 0.22,
        wobbleFreq: 0.8 + rand() * 1.4,
        phase: rand() * Math.PI * 2,
        scale: 0.72 + rand() * 0.88,
        rotSpeedX: (rand() - 0.5) * 2.4,
        rotSpeedY: (rand() - 0.5) * 2.4,
        rotSpeedZ: (rand() - 0.5) * 2.2,
      })
    }

    return {
      geometry: geo,
      material: mat,
      particles: data,
      colors: colorArray,
    }
  }, [count])

  // Apply per-instance petal colors once on mount / count change
  useEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    for (let i = 0; i < count; i++) {
      mesh.setColorAt(i, colors[i])
    }
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true
    }
  }, [count, colors])

  // Dispose GPU geometry & texture on unmount
  useEffect(() => {
    return () => {
      geometry.dispose()
      material.map?.dispose()
      material.dispose()
    }
  }, [geometry, material])

  const smoothedScrollRef = useRef(0)
  const swirlPhaseRef = useRef(0)

  // Center of the couple inside the mandapam
  const centerX = -0.15
  const centerZ = -0.3

  useFrame((state, rawDelta) => {
    const mesh = meshRef.current
    if (!mesh) return

    const delta = Math.min(rawDelta, 0.05)
    const elapsed = state.clock.elapsedTime
    const targetProgress = Math.min(Math.max(scrollProgressRef.current, 0), 1)
    smoothedScrollRef.current = THREE.MathUtils.damp(
      smoothedScrollRef.current,
      targetProgress,
      6,
      delta
    )

    // Scroll beat 2 (0.40 -> 1.0) accelerates the cylindrical vortex smoothly
    const swirlEnergy = Math.min(
      Math.max((smoothedScrollRef.current - 0.35) / 0.65, 0),
      1
    )
    const angularMultiplier = 0.45 + swirlEnergy * 3.8
    swirlPhaseRef.current += delta * angularMultiplier

    for (let i = 0; i < count; i++) {
      const p = particles[i]

      const orbitAngle = p.angle + swirlPhaseRef.current * p.baseSpeed + smoothedScrollRef.current * 4.5
      // Tighten the cylindrical radius slightly during the peak vortex so petals frame the bride
      const activeRadius =
        p.radius * (1.0 - swirlEnergy * 0.28) +
        Math.sin(elapsed * p.wobbleFreq + p.phase) * p.radialWobble

      // Continuous vertical spiral drift wrapped cleanly within [0.15, 3.0]
      const yRange = 2.85
      const driftY =
        ((p.height - elapsed * p.fallSpeed * (0.6 + swirlEnergy * 0.9) + yRange * 100) %
          yRange) +
        0.15

      _dummy.position.set(
        centerX + Math.cos(orbitAngle) * activeRadius,
        driftY,
        centerZ + Math.sin(orbitAngle) * activeRadius
      )

      _dummy.rotation.set(
        p.phase + elapsed * p.rotSpeedX + swirlEnergy * 2.4,
        orbitAngle + elapsed * p.rotSpeedY,
        p.phase * 0.5 + elapsed * p.rotSpeedZ
      )

      const petalScale = p.scale * (0.85 + swirlEnergy * 0.35)
      _dummy.scale.setScalar(petalScale)
      _dummy.updateMatrix()
      mesh.setMatrixAt(i, _dummy.matrix)
    }

    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, count]}
      frustumCulled={false}
    />
  )
}
