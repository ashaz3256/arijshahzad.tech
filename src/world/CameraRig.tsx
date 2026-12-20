import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useWorld } from '../store.ts'
import { notePinch } from './input.ts'

const BASE_ANGLE = Math.PI / 4
const QUARTER = Math.PI / 2
const DISTANCE = 40 // horizontal distance from the look-at point
const HEIGHT = 32 // gives a tilt of roughly 39 degrees
const VIEW_SPAN = 22 // world units that should fit across the screen at zoom 1
const DAMPING = 8

/**
 * Angled orthographic camera. Rotation snaps to quarter turns and zoom is
 * clamped; both ease toward the values held in the store.
 * Input handled here: pinch and wheel to zoom. Rotation comes from the HUD
 * buttons and the keyboard.
 */
export function CameraRig() {
  const gl = useThree((s) => s.gl)
  const angle = useRef(BASE_ANGLE)
  const zoom = useRef(1)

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
    const k = 1 - Math.exp(-Math.min(dt, 0.1) * DAMPING)
    angle.current += (BASE_ANGLE + s.rotStep * QUARTER - angle.current) * k
    zoom.current += (s.zoom - zoom.current) * k

    camera.position.set(Math.sin(angle.current) * DISTANCE, HEIGHT, Math.cos(angle.current) * DISTANCE)
    camera.lookAt(0, 0, 0)

    const fit = Math.min(size.width, size.height * 1.5) / VIEW_SPAN
    const next = fit * zoom.current
    if (Math.abs(camera.zoom - next) > 1e-3) {
      camera.zoom = next
      camera.updateProjectionMatrix()
    }
  })

  return null
}
