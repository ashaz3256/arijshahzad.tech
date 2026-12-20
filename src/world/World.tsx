import { Canvas } from '@react-three/fiber'
import { CameraRig } from './CameraRig.tsx'

const FLOOR = 12 // tiles per side, one tile = one world unit

/** Placeholder scene for M1: one floor and a few blocks so rotation is easy to read. */
function Floor() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[FLOOR, FLOOR]} />
        <meshStandardMaterial color="#d8c9a8" />
      </mesh>
      <gridHelper args={[FLOOR, FLOOR, '#b3a383', '#c4b594']} position-y={0.005} />
      <mesh position-y={-0.26} receiveShadow>
        <boxGeometry args={[FLOOR + 0.4, 0.5, FLOOR + 0.4]} />
        <meshStandardMaterial color="#8a7a63" />
      </mesh>
    </group>
  )
}

function Block({ x, z, h, color }: { x: number; z: number; h: number; color: string }) {
  return (
    <mesh position={[x, h / 2, z]} castShadow receiveShadow>
      <boxGeometry args={[1, h, 1]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

export default function World() {
  return (
    <Canvas
      orthographic
      shadows="percentage"
      dpr={[1, 2]}
      camera={{ near: 0.1, far: 200, position: [28, 32, 28] }}
      style={{ position: 'fixed', inset: 0, touchAction: 'none' }}
    >
      <color attach="background" args={['#e9e4da']} />
      <hemisphereLight args={['#ffffff', '#b9a98c', 1.1]} />
      <directionalLight
        position={[8, 16, 4]}
        intensity={2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <Floor />
      <Block x={-4.5} z={-4.5} h={2} color="#c8553d" />
      <Block x={4.5} z={-4.5} h={1.2} color="#3d7ea6" />
      <Block x={-4.5} z={4.5} h={0.8} color="#5b8c5a" />
      <Block x={0.5} z={0.5} h={1.5} color="#e0a526" />
      <CameraRig />
    </Canvas>
  )
}
