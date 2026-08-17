import { useMemo, useRef } from 'react'
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 420

function Particles() {
  const pointsRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.PointsMaterial>(null)

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(COUNT * 3)
    const spd = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6
      spd[i] = 0.15 + Math.random() * 0.35
    }
    return [pos, spd]
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < COUNT; i++) {
      let y = attr.getY(i)
      y += speeds[i] * delta
      if (y > 4.6) y = -4.6
      attr.setY(i, y)
    }
    attr.needsUpdate = true

    const t = state.clock.elapsedTime
    pointsRef.current.rotation.y = Math.sin(t * 0.05) * 0.08
    pointsRef.current.rotation.x =
      Math.cos(t * 0.04) * 0.03 + state.pointer.y * 0.05
    pointsRef.current.position.x = state.pointer.x * 0.3
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.028}
        color="#ff8f3d"
        transparent
        opacity={0.55}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function Scene(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <Particles />
    </group>
  )
}

export function HeroField() {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene />
    </Canvas>
  )
}
