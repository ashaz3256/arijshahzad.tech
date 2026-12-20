import { Canvas, type ThreeEvent } from '@react-three/fiber'
import { useWorld } from '../store.ts'
import { CameraRig } from './CameraRig.tsx'
import { Character } from './Character.tsx'
import { FURNITURE, GRID_D, GRID_W, ROOMS, WALLS, tileX, tileZ, type Furniture } from './layout.ts'
import { RoomFloor, WallBox } from './Room.tsx'
import { theme } from './theme.ts'

const block = (e: ThreeEvent<MouseEvent>) => e.stopPropagation()

/** Placeholder box for a piece of furniture. Real models replace these in M6. */
function FurnitureBox({ f }: { f: Furniture }) {
  return (
    <mesh
      position={[tileX(f.x) + (f.w - 1) / 2, f.h / 2 + 0.001, tileZ(f.z) + (f.d - 1) / 2]}
      castShadow={!f.flat}
      receiveShadow
      onClick={f.flat ? undefined : block}
      raycast={f.flat ? () => null : undefined}
    >
      <boxGeometry args={[f.w - 0.16, f.h, f.d - 0.16]} />
      <meshStandardMaterial color={theme.furniture[f.room]} />
    </mesh>
  )
}

/** Ring on the tile the character is walking to. */
function GoalMarker() {
  const goal = useWorld((s) => (s.path.length > 0 ? s.path[s.path.length - 1] : null))
  if (!goal) return null
  return (
    <mesh position={[tileX(goal.x), 0.08, tileZ(goal.z)]} rotation-x={-Math.PI / 2}>
      <ringGeometry args={[0.26, 0.36, 24]} />
      <meshBasicMaterial color={theme.marker} transparent opacity={0.85} />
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
      <color attach="background" args={[theme.bg]} />
      <hemisphereLight args={['#ffffff', theme.base, 1.1]} />
      <directionalLight
        position={[9, 18, 5]}
        intensity={2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
      />
      <mesh position-y={-0.26} receiveShadow>
        <boxGeometry args={[GRID_W + 0.4, 0.5, GRID_D + 0.4]} />
        <meshStandardMaterial color={theme.base} />
      </mesh>
      {ROOMS.map((r) => (
        <RoomFloor key={r.id} room={r} />
      ))}
      {WALLS.map((w, i) => (
        <WallBox key={i} wall={w} />
      ))}
      {FURNITURE.map((f) => (
        <FurnitureBox key={f.id} f={f} />
      ))}
      <GoalMarker />
      <Character />
      <CameraRig />
    </Canvas>
  )
}
