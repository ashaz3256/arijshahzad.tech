import { useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import type { Mesh } from 'three'
import { useWorld } from '../store.ts'
import { REDUCED_MOTION, pinchedRecently } from './input.ts'
import { GRID_D, GRID_W, lineX, lineZ, type Room, type Wall } from './layout.ts'
import { theme } from './theme.ts'

const WALL_FULL = 2.2
const WALL_CUT = 0.3
const WALL_T = 0.14
const TAP_SLOP = 8 // px the pointer may move and still count as a tap

const block = (e: ThreeEvent<MouseEvent>) => e.stopPropagation()

export function RoomFloor({ room }: { room: Room }) {
  const walkTo = useWorld((s) => s.walkTo)
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (e.delta > TAP_SLOP || pinchedRecently()) return
    walkTo({ x: Math.floor(e.point.x + GRID_W / 2), z: Math.floor(e.point.z + GRID_D / 2) })
  }
  return (
    <mesh
      position={[lineX(room.x + room.w / 2), 0, lineZ(room.z + room.d / 2)]}
      rotation-x={-Math.PI / 2}
      receiveShadow
      onClick={onClick}
    >
      <planeGeometry args={[room.w, room.d]} />
      <meshStandardMaterial color={theme.floor[room.id]} />
    </mesh>
  )
}

type Side = 'n' | 's' | 'e' | 'w' | 'inner'

function sideOf(w: Wall): Side {
  if (w.dir === 'x') return w.z === 0 ? 'n' : w.z === GRID_D ? 's' : 'inner'
  return w.x === 0 ? 'w' : w.x === GRID_W ? 'e' : 'inner'
}

// Which two outer walls face the camera at each quarter turn.
const NEAR: [Side, Side][] = [
  ['e', 's'],
  ['e', 'n'],
  ['w', 'n'],
  ['w', 's'],
]

/**
 * Cut-away wall. Inner walls and the two outer walls nearest the camera are
 * cut down to a low stub so nothing hides behind them; the two far outer
 * walls stand at full height. Heights ease when the camera turns.
 */
export function WallBox({ wall }: { wall: Wall }) {
  const mesh = useRef<Mesh>(null)
  const side = sideOf(wall)
  const alongX = wall.dir === 'x'

  useFrame((_, dt) => {
    const m = mesh.current
    if (!m) return
    const step = ((useWorld.getState().rotStep % 4) + 4) % 4
    const near = NEAR[step]
    const target = side === 'inner' || side === near[0] || side === near[1] ? WALL_CUT : WALL_FULL
    const h = REDUCED_MOTION ? target : m.scale.y + (target - m.scale.y) * (1 - Math.exp(-Math.min(dt, 0.1) * 10))
    m.scale.y = h
    m.position.y = h / 2
  })

  return (
    <mesh
      ref={mesh}
      position={[
        lineX(wall.x) + (alongX ? wall.len / 2 : 0),
        WALL_CUT / 2,
        lineZ(wall.z) + (alongX ? 0 : wall.len / 2),
      ]}
      scale-y={WALL_CUT}
      receiveShadow
      onClick={block}
    >
      <boxGeometry args={[alongX ? wall.len + WALL_T : WALL_T, 1, alongX ? WALL_T : wall.len + WALL_T]} />
      <meshStandardMaterial color={theme.wall} />
    </mesh>
  )
}
