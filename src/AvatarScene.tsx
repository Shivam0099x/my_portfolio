import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'

function AvatarFigure() {
  const texture = useLoader(THREE.TextureLoader, '/assets/shivam-avatar-3d.png')
  const figure = useRef<THREE.Group>(null)
  const pointer = useRef(new THREE.Vector2())
  texture.colorSpace = THREE.SRGBColorSpace
  useFrame(({ clock, pointer: cursor }) => {
    pointer.current.lerp(cursor, 0.045)
    if (!figure.current) return
    const scroll = THREE.MathUtils.clamp(window.scrollY / Math.max(window.innerHeight, 1), 0, 1)
    figure.current.rotation.y = THREE.MathUtils.damp(figure.current.rotation.y, pointer.current.x * 0.18 + Math.sin(clock.elapsedTime * 0.3) * 0.025, 3, 1 / 60)
    figure.current.rotation.x = THREE.MathUtils.damp(figure.current.rotation.x, -pointer.current.y * 0.05, 3, 1 / 60)
    figure.current.position.y = -0.13 + Math.sin(clock.elapsedTime * 0.75) * 0.045 - scroll * 0.22
    figure.current.scale.setScalar(1 - scroll * 0.07)
  })
  return <group ref={figure}><mesh position={[0, -0.06, 0]}><planeGeometry args={[3.65, 3.65]} /><meshBasicMaterial map={texture} transparent alphaTest={0.025} depthWrite={false} toneMapped={false} /></mesh></group>
}

function AvatarRings() {
  const ring = useRef<THREE.Group>(null)
  useFrame(({ clock, pointer }) => {
    if (!ring.current) return
    ring.current.rotation.z = Math.sin(clock.elapsedTime * 0.17) * 0.1
    ring.current.rotation.x = 0.18 + pointer.y * 0.08
    ring.current.rotation.y = -0.3 + pointer.x * 0.08
  })
  return <group ref={ring} position={[0.12, 0.08, -1.3]}>
    <mesh rotation={[0.2, -0.4, -0.2]}><torusGeometry args={[2.1, 0.008, 8, 160]} /><meshBasicMaterial color="#9b82ff" transparent opacity={0.5} /></mesh>
    <mesh rotation={[0.8, 0.25, 0.65]}><torusGeometry args={[2.35, 0.005, 8, 160]} /><meshBasicMaterial color="#67dbea" transparent opacity={0.28} /></mesh>
    <mesh rotation={[0.5, 1.1, -0.6]}><torusGeometry args={[1.85, 0.004, 8, 160]} /><meshBasicMaterial color="#e4b093" transparent opacity={0.18} /></mesh>
  </group>
}

function Scene() {
  const points = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const values = new Float32Array(45 * 3)
    for (let index = 0; index < 45; index++) {
      values[index * 3] = (Math.random() - 0.5) * 5
      values[index * 3 + 1] = (Math.random() - 0.5) * 5
      values[index * 3 + 2] = (Math.random() - 0.5) * 1.5
    }
    return values
  }, [])
  useFrame(({ clock }) => { if (points.current) points.current.rotation.y = clock.elapsedTime * 0.018 })
  return <><ambientLight intensity={1.25} /><AvatarRings /><AvatarFigure /><points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry><pointsMaterial color="#b7a7ff" size={0.018} transparent opacity={0.6} sizeAttenuation /></points></>
}

export default function AvatarScene() {
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return <Canvas frameloop={reducedMotion ? 'demand' : 'always'} className="avatar-canvas" camera={{ position: [0, 0, 7.1], fov: 35 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }} fallback={<img className="webgl-fallback" src="/assets/shivam-avatar-3d.png" alt="" />}><Suspense fallback={null}><Scene /></Suspense></Canvas>
}
