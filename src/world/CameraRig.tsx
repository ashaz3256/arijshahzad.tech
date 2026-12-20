import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useWorld } from '../store.ts'
import { REDUCED_MOTION, notePinch } from './input.ts'
import { ROOMS, lineX, lineZ, type RoomId } from './layout.ts'

const BASE_ANGLE = Math.PI / 4
const QUARTER = Math.PI / 2
const DISTANCE = 40 // horizontal distance from the look-at point
const HEIGHT = 32 // gives a tilt of roughly 39 degrees
const VIEW_SPAN = 15 // world units that should fit across the screen at zoom 1
const DAMPING = 8
const FOCUS_DAMPING = 4
const INTRO_SECONDS = 2.4

// The opening move plays once per visit, not again after coming back from Quick view.
let introPlayed = REDUCED_MOTION

// centre of each room in world units: [x, z]
const CENTRE = Object.fromEntries(
  ROOMS.map((r) => [r.id, [lineX(r.x + r.w / 2), lineZ(r.z + r.d / 2)]]),
) as Record<RoomId, [number, number]>

/**
 * Angled orthographic camera. Rotation snaps to quarter turns and zoom is
 * clamped; both ease toward the values held in the store. The camera looks
 * at the centre of the current room and glides when the room changes.
 * Input handled here: pinch and wheel to zoom. Rotation comes from the HUD
 * buttons and the keyboard.
 */
export function CameraRig() {
  const gl = useThree((s) => s.gl)
  // Intro: start pulled back and turned a little, then settle into the hallway.
  const intro = useRef(introPlayed ? 0 : INTRO_SECONDS)
  const angle = useRef(introPlayed ? BASE_ANGLE + useWorld.getState().rotStep * QUARTER : BASE_ANGLE - 0.9)
  const zoom = useRef(introPlayed ? useWorld.getState().zoom : 0.42)
  const fx = useRef(CENTRE[useWorld.getState().room][0])
  const fz = useRef(CENTRE[useWorld.getState().room][1])

  useEffect(() => {
    const el = gl.domElement
    const { zoomBy } = useWorld.getState()
    const pointers = new Map<number, { x: number; y: number }>()
    let lastDist = 0

    const pinchDist = () => {
      const [a, b] = [...pointers.values()]
      return Math.hypot(a.x - b.x, a.y - b.y)
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (pointers.size === 2) {
        lastDist = pinchDist()
        notePinch()
      }
    }
    const onMove = (e: PointerEvent) => {
      const p = pointers.get(e.pointerId)
      if (!p) return
      p.x = e.clientX
      p.y = e.clientY
      if (pointers.size !== 2) return
      const d = pinchDist()
      notePinch()
      if (lastDist > 0 && d > 0) zoomBy(d / lastDist)
      lastDist = d
    }
    const onUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId)
      lastDist = 0
    }
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      zoomBy(Math.exp(-e.deltaY * 0.0015))
    }

    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      el.removeEventListener('wheel', onWheel)
    }
  }, [gl])

  useFrame(({ camera, size }, dt) => {
    const s = useWorld.getState()
    if (intro.current > 0) {
      intro.current -= dt
      introPlayed = true
    }
    // with reduced motion the camera jumps instead of gliding; the intro glides slowly
    const damping = intro.current > 0 ? 2 : DAMPING
    const k = REDUCED_MOTION ? 1 : 1 - Math.exp(-Math.min(dt, 0.1) * damping)
    angle.current += (BASE_ANGLE + s.rotStep * QUARTER - angle.current) * k
    zoom.current += (s.zoom - zoom.current) * k

    const centre = CENTRE[s.room]
    const kf = REDUCED_MOTION ? 1 : 1 - Math.exp(-Math.min(dt, 0.1) * FOCUS_DAMPING)
    fx.current += (centre[0] - fx.current) * kf
    fz.current += (centre[1] - fz.current) * kf

    camera.position.set(
      fx.current + Math.sin(angle.current) * DISTANCE,
      HEIGHT,
      fz.current + Math.cos(angle.current) * DISTANCE,
    )
    camera.lookAt(fx.current, 0, fz.current)

    const fit = Math.min(size.width, size.height * 1.5) / VIEW_SPAN
    const next = fit * zoom.current
    if (Math.abs(camera.zoom - next) > 1e-3) {
      camera.zoom = next
      camera.updateProjectionMatrix()
    }
  })

  return null
}
