import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { useWorld } from '../store.ts'
import { REDUCED_MOTION } from './input.ts'
import { tileX, tileZ } from './layout.ts'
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
  const swing = useRef(0)
  const legL = useRef<Group>(null)
  const legR = useRef<Group>(null)
  const armL = useRef<Group>(null)
  const armR = useRef<Group>(null)
  const idle = useRef(0)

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

    // standing still next to an object: turn to face it
    if (!moved && state.face) {
      const fx = state.face[0] - g.position.x
      const fz = state.face[1] - g.position.z
      if (Math.hypot(fx, fz) > 0.05) targetYaw.current = Math.atan2(fx, fz)
    }

    // turn the short way round
    let diff = targetYaw.current - yaw.current
    diff = Math.atan2(Math.sin(diff), Math.cos(diff))
    yaw.current += diff * (1 - Math.exp(-dt * TURN))
    g.rotation.y = yaw.current

    // small hop while walking, settling when still
    stride.current = moved ? stride.current + dt * 14 : 0
    const hop = moved && !REDUCED_MOTION ? Math.abs(Math.sin(stride.current)) * 0.08 : 0
    b.position.y += (hop - b.position.y) * Math.min(1, dt * 20)

    // arms and legs swing in step while walking and come to rest when it stops
    const want = moved && !REDUCED_MOTION ? Math.sin(stride.current) * 0.7 : 0
    swing.current += (want - swing.current) * Math.min(1, dt * 18)
    if (legL.current) legL.current.rotation.x = swing.current
    if (legR.current) legR.current.rotation.x = -swing.current
    if (armL.current) armL.current.rotation.x = -swing.current * 0.8
    if (armR.current) armR.current.rotation.x = swing.current * 0.8

    // idle: breathe and glance from side to side
    idle.current = moved || REDUCED_MOTION ? 0 : idle.current + dt
    const settle = Math.min(1, idle.current) // ease in over the first second
    b.scale.y = 1 + Math.sin(idle.current * 2.2) * 0.02 * settle
    b.rotation.y = Math.sin(idle.current * 0.8) * 0.25 * settle
  })

  const c = theme.character
  // start where the store says, so coming back from Quick view keeps your place
  const start = useWorld.getState().charTile
  return (
    <group ref={root} position={[tileX(start.x), 0, tileZ(start.z)]}>
      <group ref={body}>
        {/* legs and arms hang from the hip and the shoulder, so they can swing */}
        {[-1, 1].map((side) => (
          <group key={side} ref={side < 0 ? legL : legR} position={[side * 0.1, 0.36, 0]}>
            <mesh position={[0, -0.17, 0]} castShadow>
              <boxGeometry args={[0.15, 0.34, 0.17]} />
              <meshStandardMaterial color={c.legs} />
            </mesh>
            <mesh position={[0, -0.33, 0.03]} castShadow>
              <boxGeometry args={[0.16, 0.07, 0.24]} />
              <meshStandardMaterial color={c.shoes} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.62, 0]} castShadow>
          <capsuleGeometry args={[0.21, 0.26, 4, 12]} />
          <meshStandardMaterial color={c.top} />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side} ref={side < 0 ? armL : armR} position={[side * 0.27, 0.84, 0]} rotation-z={side * 0.12}>
            <mesh position={[0, -0.17, 0]} castShadow>
              <capsuleGeometry args={[0.065, 0.24, 4, 8]} />
              <meshStandardMaterial color={c.top} />
            </mesh>
            <mesh position={[0, -0.36, 0]} castShadow>
              <sphereGeometry args={[0.07, 10, 8]} />
              <meshStandardMaterial color={c.skin} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 1.14, 0]} castShadow>
          <sphereGeometry args={[0.24, 16, 12]} />
          <meshStandardMaterial color={c.skin} />
        </mesh>
        <mesh position={[0, 1.2, -0.03]} castShadow>
          <sphereGeometry args={[0.25, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={c.hair} />
        </mesh>
        {/* beard */}
        <mesh position={[0, 1.0, 0.07]} scale={[1, 0.5, 1]}>
          <sphereGeometry args={[0.2, 14, 10]} />
          <meshStandardMaterial color={c.hair} />
        </mesh>
        {/* eyes, so the facing direction reads from above */}
        <mesh position={[-0.08, 1.15, 0.23]}>
          <boxGeometry args={[0.05, 0.06, 0.02]} />
          <meshStandardMaterial color="#1c1a18" />
        </mesh>
        <mesh position={[0.08, 1.15, 0.23]}>
          <boxGeometry args={[0.05, 0.06, 0.02]} />
          <meshStandardMaterial color="#1c1a18" />
        </mesh>
      </group>
    </group>
  )
}
