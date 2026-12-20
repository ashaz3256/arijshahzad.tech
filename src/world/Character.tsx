import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { useWorld } from '../store.ts'
import { SPAWN, tileX, tileZ } from './layout.ts'
import { theme } from './theme.ts'

const SPEED = 4 // tiles per second
const TURN = 14

/** The walking figure. Follows the path in the store one tile at a time. */
export function Character() {
  const root = useRef<Group>(null)
  const body = useRef<Group>(null)
  const yaw = useRef(0)
  const targetYaw = useRef(0)
  const stride = useRef(0)

  useFrame((_, rawDt) => {
    const g = root.current
    const b = body.current
    if (!g || !b) return
    const dt = Math.min(rawDt, 0.1)
    let budget = SPEED * dt
    let state = useWorld.getState()
    let moved = false

    while (budget > 0 && state.path.length > 0) {
      const next = state.path[0]
      const dx = tileX(next.x) - g.position.x
      const dz = tileZ(next.z) - g.position.z
      const dist = Math.hypot(dx, dz)
      if (dist > 1e-4) {
        targetYaw.current = Math.atan2(dx, dz)
        moved = true
      }
      if (dist <= budget) {
        g.position.x = tileX(next.x)
        g.position.z = tileZ(next.z)
        budget -= dist
        state.arrive()
        state = useWorld.getState()
      } else {
        g.position.x += (dx / dist) * budget
        g.position.z += (dz / dist) * budget
        budget = 0
      }
    }

    // turn the short way round
    let diff = targetYaw.current - yaw.current
    diff = Math.atan2(Math.sin(diff), Math.cos(diff))
    yaw.current += diff * (1 - Math.exp(-dt * TURN))
    g.rotation.y = yaw.current

    // small hop while walking, settling when still
    stride.current = moved ? stride.current + dt * 14 : 0
    const hop = moved ? Math.abs(Math.sin(stride.current)) * 0.08 : 0
    b.position.y += (hop - b.position.y) * Math.min(1, dt * 20)
  })

  const c = theme.character
  return (
    <group ref={root} position={[tileX(SPAWN.x), 0, tileZ(SPAWN.z)]}>
      <group ref={body}>{c.shape === 'block' ? <BlockFigure /> : <RoundFigure />}</group>
    </group>
  )
}

function Eyes({ y, z }: { y: number; z: number }) {
  // so the facing direction reads from above
  return (
    <>
      <mesh position={[-0.08, y, z]}>
        <boxGeometry args={[0.05, 0.06, 0.02]} />
        <meshStandardMaterial color="#1c1a18" />
      </mesh>
      <mesh position={[0.08, y, z]}>
        <boxGeometry args={[0.05, 0.06, 0.02]} />
        <meshStandardMaterial color="#1c1a18" />
      </mesh>
    </>
  )
}

function BlockFigure() {
  const c = theme.character
  return (
    <>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.34, 0.4, 0.24]} />
        <meshStandardMaterial color={c.legs} />
      </mesh>
      <mesh position={[0, 0.65, 0]} castShadow>
        <boxGeometry args={[0.46, 0.52, 0.3]} />
        <meshStandardMaterial color={c.top} />
      </mesh>
      <mesh position={[0, 1.12, 0]} castShadow>
        <boxGeometry args={[0.36, 0.36, 0.34]} />
        <meshStandardMaterial color={c.skin} />
      </mesh>
      <mesh position={[0, 1.31, -0.03]} castShadow>
        <boxGeometry args={[0.4, 0.1, 0.38]} />
        <meshStandardMaterial color={c.hair} />
      </mesh>
      <Eyes y={1.14} z={0.175} />
    </>
  )
}

function RoundFigure() {
  const c = theme.character
  return (
    <>
      <mesh position={[0, 0.16, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.2, 0.32, 12]} />
        <meshStandardMaterial color={c.legs} />
      </mesh>
      <mesh position={[0, 0.6, 0]} castShadow>
        <capsuleGeometry args={[0.23, 0.3, 4, 12]} />
        <meshStandardMaterial color={c.top} />
      </mesh>
      <mesh position={[0, 1.14, 0]} castShadow>
        <sphereGeometry args={[0.24, 16, 12]} />
        <meshStandardMaterial color={c.skin} />
      </mesh>
      <mesh position={[0, 1.2, -0.03]} castShadow>
        <sphereGeometry args={[0.25, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={c.hair} />
      </mesh>
      <Eyes y={1.12} z={0.235} />
    </>
  )
}
