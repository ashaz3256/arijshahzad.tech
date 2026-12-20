import { useRef, type ReactNode } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { BackSide, type Mesh } from 'three'
import { entryById } from '../content/portfolio.ts'
import { useWorld } from '../store.ts'
import { REDUCED_MOTION, pinchedRecently } from './input.ts'
import { tileX, tileZ, type Furniture } from './layout.ts'
import { theme } from './theme.ts'
import styles from './Interactable.module.css'

const TAP_SLOP = 8
const OUTLINE = 0.1
// Phones have no hover, so labels there show for the whole current room.
const NO_HOVER = typeof matchMedia !== 'undefined' && matchMedia('(hover: none)').matches

/**
 * Wraps the mesh for one clickable object. Adds the hit box, the outline,
 * the floating label and the marker, and starts the walk-then-open on tap.
 * `children` is the visible model; swapping it changes nothing here.
 */
export function Interactable({ f, children }: { f: Furniture; children?: ReactNode }) {
  const id = f.entry!
  const entry = entryById(id)
  const active = useWorld((s) => s.hovered === id || s.pending === id || s.openEntry === id)
  const inRoom = useWorld((s) => s.room === f.room)
  const seen = useWorld((s) => s.visited.includes(id))
  const marker = useRef<Mesh>(null)
  const h = Math.max(f.h, 0.3)

  useFrame(({ clock }) => {
    const m = marker.current
    if (!m || REDUCED_MOTION) return
    m.position.y = h + 0.45 + Math.sin(clock.elapsedTime * 2 + f.x) * 0.06
    m.rotation.y = clock.elapsedTime
  })

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (e.delta > TAP_SLOP || pinchedRecently()) return
    useWorld.getState().interact(id)
  }
  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    useWorld.getState().setHovered(id)
    document.body.style.cursor = 'pointer'
  }
  const onOut = () => {
    if (useWorld.getState().hovered === id) useWorld.getState().setHovered(null)
    document.body.style.cursor = ''
  }

  const showLabel = active || (NO_HOVER && inRoom)

  return (
    <group position={[tileX(f.x) + (f.w - 1) / 2, 0, tileZ(f.z) + (f.d - 1) / 2]}>
      {/* hit box and placeholder model in one */}
      <mesh
        position-y={h / 2 + 0.001}
        castShadow={!f.flat}
        receiveShadow
        onClick={onClick}
        onPointerOver={onOver}
        onPointerOut={onOut}
      >
        <boxGeometry args={[f.w - 0.16, f.flat ? f.h : h, f.d - 0.16]} />
        <meshStandardMaterial color={theme.furniture[f.room]} />
      </mesh>
      {/* outline: a slightly larger shell drawn inside-out */}
      {active && (
        <mesh position-y={h / 2 + 0.001}>
          <boxGeometry args={[f.w - 0.16 + OUTLINE, (f.flat ? f.h : h) + OUTLINE, f.d - 0.16 + OUTLINE]} />
          <meshBasicMaterial color={theme.outline} side={BackSide} />
        </mesh>
      )}
      {children}
      {!seen && (
        <mesh ref={marker} position-y={h + 0.45}>
          <octahedronGeometry args={[0.15]} />
          <meshBasicMaterial color={theme.accent} />
        </mesh>
      )}
      {showLabel && entry && (
        <Html position={[0, h + 0.8, 0]} center pointerEvents="none" zIndexRange={[5, 0]}>
          <span className={active ? `${styles.label} ${styles.active}` : styles.label}>{entry.title}</span>
        </Html>
      )}
    </group>
  )
}
