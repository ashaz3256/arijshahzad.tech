import { Canvas, type ThreeEvent } from '@react-three/fiber'
import { useWorld } from '../store.ts'
import { CameraRig } from './CameraRig.tsx'
import { Character } from './Character.tsx'
import { pinchedRecently } from './input.ts'
import { FURNITURE, GRID_D, GRID_W, WALLS, lineX, lineZ, tileX, tileZ, type Furniture, type Wall } from './layout.ts'

const WALL_H = 1.1
const WALL_T = 0.14
const TAP_SLOP = 8 // px the pointer may move and still count as a tap

const block = (e: ThreeEvent<MouseEvent>) => e.stopPropagation()

function Floor() {
  const walkTo = useWorld((s) => s.walkTo)
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (e.delta > TAP_SLOP || pinchedRecently()) return
    const x = Math.floor(e.point.x + GRID_W / 2)
    const z = Math.floor(e.point.z + GRID_D / 2)
    walkTo({ x, z })
  }
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow onClick={onClick}>
        <planeGeometry args={[GRID_W, GRID_D]} />
        <meshStandardMaterial color="#d8c9a8" />
      </mesh>
      <gridHelper args={[GRID_W, GRID_W, '#b3a383', '#c4b594']} position-y={0.005} />
      <mesh position-y={-0.26} receiveShadow>
        <boxGeometry args={[GRID_W + 0.4, 0.5, GRID_D + 0.4]} />
        <meshStandardMaterial color="#8a7a63" />
      </mesh>
    </group>
  )
}

function FurnitureBox({ f }: { f: Furniture }) {
  return (
    <mesh
      position={[tileX(f.x) + (f.w - 1) / 2, f.h / 2, tileZ(f.z) + (f.d - 1) / 2]}
      castShadow
      receiveShadow
      onClick={block}
    >
      <boxGeometry args={[f.w - 0.12, f.h, f.d - 0.12]} />
      <meshStandardMaterial color={f.color} />
    </mesh>
  )
}

function WallBox({ w }: { w: Wall }) {
  const alongX = w.dir === 'x'
  return (
    <mesh
      position={[lineX(w.x) + (alongX ? w.len / 2 : 0), WALL_H / 2, lineZ(w.z) + (alongX ? 0 : w.len / 2)]}
      castShadow
      receiveShadow
      onClick={block}
    >
      <boxGeometry args={[alongX ? w.len + WALL_T : WALL_T, WALL_H, alongX ? WALL_T : w.len + WALL_T]} />
      <meshStandardMaterial color="#f3eee4" />
    </mesh>
  )
}

/** Ring on the tile the character is walking to. */
function GoalMarker() {
  const goal = useWorld((s) => (s.path.length > 0 ? s.path[s.path.length - 1] : null))
  if (!goal) return null
  return (
    <mesh position={[tileX(goal.x), 0.02, tileZ(goal.z)]} rotation-x={-Math.PI / 2}>
      <ringGeometry args={[0.26, 0.36, 24]} />
      <meshBasicMaterial color="#2f6f73" transparent opacity={0.8} />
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
      {WALLS.map((w, i) => (
        <WallBox key={i} w={w} />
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
