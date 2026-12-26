import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const nodes = [
  { label: 'WEB', position: [-1.65, 0.72, 0.1] as [number, number, number], color: '#a28aff' },
  { label: 'API', position: [-0.95, -0.85, 0.45] as [number, number, number], color: '#67d9ea' },
  { label: 'DATA', position: [0.72, -0.9, -0.1] as [number, number, number], color: '#e5a17b' },
  { label: 'CLOUD', position: [1.65, 0.45, 0.2] as [number, number, number], color: '#9ab99b' },
  { label: 'AI', position: [0.25, 1.25, 0.35] as [number, number, number], color: '#d8c9ff' },
]

function Network() {
  const group = useRef<THREE.Group>(null)
  const geometry = useMemo(() => {
    const vectors = nodes.flatMap((node, index) => [new THREE.Vector3(...node.position), new THREE.Vector3(...nodes[(index + 1) % nodes.length].position)])
    return new THREE.BufferGeometry().setFromPoints(vectors)
  }, [])
  const core = useRef<THREE.Mesh>(null)
  const particles = useRef<THREE.Points>(null)
  const particlePositions = useMemo(() => {
    const values = new Float32Array(35 * 3)
    for (let index = 0; index < 35; index++) {
      values[index * 3] = (Math.random() - 0.5) * 4.2
      values[index * 3 + 1] = (Math.random() - 0.5) * 3.5
      values[index * 3 + 2] = (Math.random() - 0.5) * 2
    }
    return values
  }, [])
  useFrame(({ clock, pointer }) => {
    if (!group.current) return
    group.current.rotation.y += (pointer.x * 0.17 + Math.sin(clock.elapsedTime * 0.14) * 0.08 - group.current.rotation.y) * 0.026
    group.current.rotation.x += (-pointer.y * 0.1 - group.current.rotation.x) * 0.026
    group.current.position.y = Math.sin(clock.elapsedTime * 0.45) * 0.05
    if (core.current) { core.current.rotation.x = clock.elapsedTime * 0.2; core.current.rotation.y = clock.elapsedTime * 0.26 }
    if (particles.current) particles.current.rotation.y = clock.elapsedTime * 0.025
  })
  return <group ref={group}>
    <lineSegments geometry={geometry}><lineBasicMaterial color="#8171c5" transparent opacity={0.47} /></lineSegments>
    <mesh ref={core}><icosahedronGeometry args={[0.43, 2]} /><meshStandardMaterial color="#211a33" emissive="#7159bd" emissiveIntensity={0.65} metalness={0.68} roughness={0.25} wireframe /></mesh>
    {nodes.map((node) => <group key={node.label} position={node.position}><mesh><sphereGeometry args={[0.11, 20, 20]} /><meshStandardMaterial color={node.color} emissive={node.color} emissiveIntensity={0.68} roughness={0.28} /></mesh><mesh scale={1.9}><sphereGeometry args={[0.11, 20, 20]} /><meshBasicMaterial color={node.color} transparent opacity={0.07} /></mesh></group>)}
    <points ref={particles}><bufferGeometry><bufferAttribute attach="attributes-position" args={[particlePositions, 3]} /></bufferGeometry><pointsMaterial color="#a99aff" size={0.025} transparent opacity={0.52} sizeAttenuation /></points>
  </group>
}

export default function SkillScene() {
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return <Canvas frameloop={reducedMotion ? 'demand' : 'always'} className="skills-canvas" camera={{ position: [0, 0, 5], fov: 39 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}><ambientLight intensity={1.15} /><pointLight position={[2, 3, 3]} intensity={18} color="#977bff" /><Network /></Canvas>
}
