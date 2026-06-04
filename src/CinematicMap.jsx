import { useMemo, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

/* Node layout mirrors MAP_NODES in App.jsx. Kept local so this heavy module
   stays fully self-contained and lazy-loaded (never enters the main bundle). */
const TIER = { prize: '#f0b454', start: '#7fa84a', t10: '#e0922f', t20: '#cdb07a' }
const NODES = [
  { key: 'fac_silo', x: 400, y: 300, tier: 'prize' },
  { key: 'fac_info', x: 400, y: 150, tier: 'start' },
  { key: 'fac_arsenal', x: 230, y: 203, tier: 't10' },
  { key: 'fac_merc', x: 570, y: 203, tier: 't10' },
  { key: 'fac_refinery', x: 138, y: 300, tier: 'start' },
  { key: 'fac_hospital', x: 662, y: 300, tier: 'start' },
  { key: 'fac_oilfields', x: 248, y: 400, tier: 't20' },
  { key: 'fac_tech', x: 552, y: 400, tier: 'start' },
]
const S = 40
const wx = (x) => (x - 400) / S
const wz = (y) => (y - 300) / S

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
      <circleGeometry args={[16, 64]} />
      <meshStandardMaterial color="#1a160e" roughness={1} metalness={0} />
    </mesh>
  )
}

function Rings() {
  const radii = [[6.8, 6.95], [4.5, 4.6], [2.5, 2.6]]
  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
      {radii.map((r, i) => (
        <mesh key={i}>
          <ringGeometry args={[r[0], r[1], 96]} />
          <meshBasicMaterial color={i === 2 ? '#f0b454' : '#3a3422'} transparent opacity={i === 2 ? 0.5 : 0.35} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

function Silo({ spin }) {
  const top = useRef()
  useFrame((_, dt) => { if (spin && top.current) top.current.rotation.y += dt * 0.6 })
  return (
    <group position={[wx(400), 0, wz(300)]}>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.55, 0.8, 1.8, 6]} />
        <meshStandardMaterial color="#7a5a1e" emissive="#f0a830" emissiveIntensity={0.25} roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh ref={top} position={[0, 2.1, 0]}>
        <octahedronGeometry args={[0.5]} />
        <meshStandardMaterial color="#f0b454" emissive="#f0a830" emissiveIntensity={1.4} roughness={0.3} />
      </mesh>
      <pointLight position={[0, 2.3, 0]} color="#f0a830" intensity={6} distance={9} decay={2} />
    </group>
  )
}

function Node({ x, y, tier }) {
  const c = TIER[tier]
  const h = 0.9
  return (
    <group position={[wx(x), 0, wz(y)]}>
      <mesh position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.42, 0.5, h, 6]} />
        <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.35} roughness={0.45} metalness={0.25} />
      </mesh>
      <mesh position={[0, h + 0.15, 0]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial color={c} emissive={c} emissiveIntensity={1.2} />
      </mesh>
    </group>
  )
}

function Base({ z, color }) {
  return (
    <mesh position={[0, 0.06, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[7, 1.4]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} transparent opacity={0.5} side={THREE.DoubleSide} />
    </mesh>
  )
}

function Lanes({ animate }) {
  const dots = useRef([])
  const lanes = useMemo(
    () => NODES.filter((n) => n.tier !== 'prize').slice(0, 4).map((n) => ({
      from: new THREE.Vector3(wx(n.x), 0.4, wz(n.y)),
      to: new THREE.Vector3(0, 0.7, 0),
    })),
    [],
  )
  useFrame((state) => {
    if (!animate) return
    const tt = (state.clock.elapsedTime * 0.25) % 1
    dots.current.forEach((d, i) => { if (d) d.position.lerpVectors(lanes[i].from, lanes[i].to, tt) })
  })
  return (
    <>
      {lanes.map((l, i) => (
        <mesh key={i} ref={(el) => (dots.current[i] = el)} position={l.from.toArray()}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshBasicMaterial color="#6fb7c4" />
        </mesh>
      ))}
    </>
  )
}

function Scene({ reduce }) {
  return (
    <>
      <color attach="background" args={['#0b0907']} />
      <fog attach="fog" args={['#0b0907', 14, 34]} />
      <ambientLight intensity={0.35} color="#e8d9b0" />
      <directionalLight position={[6, 10, 4]} intensity={1.1} color="#f3d79a" />
      <Ground />
      <Rings />
      <Silo spin={!reduce} />
      {NODES.filter((n) => n.tier !== 'prize').map((n) => (<Node key={n.key} {...n} />))}
      <Base z={wz(540)} color="#7fa84a" />
      <Base z={wz(40)} color="#cf4a32" />
      <Lanes animate={!reduce} />
      <OrbitControls
        enablePan={false} enableDamping dampingFactor={0.08}
        minDistance={10} maxDistance={28} maxPolarAngle={Math.PI / 2.2}
        autoRotate={!reduce} autoRotateSpeed={0.5} target={[0, 0.5, 0]}
      />
    </>
  )
}

export default function CinematicMap({ t }) {
  const [paused, setPaused] = useState(false)
  const reduce = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )
  useEffect(() => {
    const onVis = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <>
      <div className="ds-map" style={{ height: 'clamp(320px, 56vw, 560px)', overflow: 'hidden' }}>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={paused ? 'never' : reduce ? 'demand' : 'always'}
          camera={{ position: [0, 11, 17], fov: 42 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <Scene reduce={reduce} />
        </Canvas>
      </div>
      <div className="maplegend">
        <span><i style={{ borderColor: TIER.prize, background: TIER.prize + '33' }} />{t.map_prize}</span>
        <span><i style={{ borderColor: TIER.start, background: TIER.start + '33' }} />{t.unlock_start}</span>
        <span><i style={{ borderColor: TIER.t10, background: TIER.t10 + '33' }} />{t.unlock_10}</span>
        <span><i style={{ borderColor: TIER.t20, background: TIER.t20 + '33' }} />{t.unlock_20}</span>
      </div>
    </>
  )
}
