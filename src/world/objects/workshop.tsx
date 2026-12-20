import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group } from 'three'
import { REDUCED_MOTION } from '../input.ts'
import { theme } from '../theme.ts'
import { flicker } from './flicker.ts'
import { DARK, METAL, Parts, WHITE, WOOD, WOOD_DARK, type Animate, type Part } from './Parts.tsx'

const A = theme.furniture.workshop
const SIDE: [number, number, number] = [Math.PI / 2, 0, 0] // wheel lying on its axle

// Rescue Scout: a small RC car with a camera on the front
const RC_BOX: Part[] = [
  { p: [0, 0.13, 0], s: [0.55, 0.1, 0.3], c: A },
  { p: [-0.05, 0.22, 0], s: [0.26, 0.1, 0.24], c: '#b94d4b' },
  { p: [0.2, 0.24, 0], s: [0.1, 0.1, 0.12], c: DARK }, // camera
  { p: [-0.22, 0.4, 0.1], s: [0.015, 0.4, 0.015], c: METAL }, // aerial
]
const RC_CYL: Part[] = [
  { p: [0.18, 0.09, 0.17], s: [0.18, 0.07, 0.18], r: SIDE, c: DARK },
  { p: [0.18, 0.09, -0.17], s: [0.18, 0.07, 0.18], r: SIDE, c: DARK },
  { p: [-0.18, 0.09, 0.17], s: [0.18, 0.07, 0.18], r: SIDE, c: DARK },
  { p: [-0.18, 0.09, -0.17], s: [0.18, 0.07, 0.18], r: SIDE, c: DARK },
]
const RC_GLOW: Part[] = [{ p: [0.252, 0.24, 0], s: [0.005, 0.05, 0.05], c: '#56c1c9' }]

// It creeps forward, stops to look, and backs up, like it does when it searches.
export function RcCar() {
  const car = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!car.current || REDUCED_MOTION) return
    const t = clock.elapsedTime
    car.current.position.x = Math.sin(t * 0.9) * 0.1
    car.current.rotation.y = Math.sin(t * 0.45) * 0.18
  })
  return (
    <group ref={car}>
      <Parts items={RC_BOX} />
      <Parts items={RC_CYL} shape="cyl" />
      <Parts items={RC_GLOW} glow />
    </group>
  )
}

// ModDIY: a car up on a ramp
const RAMP_BOX: Part[] = [
  { p: [1.05, 0.25, 0.55], s: [0.1, 0.5, 0.1], c: METAL },
  { p: [1.05, 0.25, -0.55], s: [0.1, 0.5, 0.1], c: METAL },
  { p: [-1.05, 0.25, 0.55], s: [0.1, 0.5, 0.1], c: METAL },
  { p: [-1.05, 0.25, -0.55], s: [0.1, 0.5, 0.1], c: METAL },
  { p: [0, 0.52, 0.4], s: [2.5, 0.06, 0.3], c: '#f2a65a' },
  { p: [0, 0.52, -0.4], s: [2.5, 0.06, 0.3], c: '#f2a65a' },
  { p: [0, 0.84, 0], s: [1.8, 0.3, 0.85], c: A }, // body
  { p: [-0.1, 1.09, 0], s: [0.95, 0.22, 0.75], c: '#2b3350' }, // cabin
  { p: [0.905, 0.86, 0.28], s: [0.02, 0.08, 0.16], c: '#fff3c4' },
  { p: [0.905, 0.86, -0.28], s: [0.02, 0.08, 0.16], c: '#fff3c4' },
]
const RAMP_CYL: Part[] = [
  { p: [0.58, 0.7, 0.42], s: [0.34, 0.14, 0.34], r: SIDE, c: DARK },
  { p: [0.58, 0.7, -0.42], s: [0.34, 0.14, 0.34], r: SIDE, c: DARK },
  { p: [-0.58, 0.7, 0.42], s: [0.34, 0.14, 0.34], r: SIDE, c: DARK },
  { p: [-0.58, 0.7, -0.42], s: [0.34, 0.14, 0.34], r: SIDE, c: DARK },
]

// the lift raises and lowers the car slowly; the four posts stay put
const lift = (t: number) => 0.06 + Math.sin(t * 0.5) * 0.06
const liftBox: Animate = (t, i, o) => {
  if (i >= 4) o.position.y += lift(t)
}
const liftCyl: Animate = (t, _i, o) => {
  o.position.y += lift(t)
}

export const CarRamp = () => (
  <>
    <Parts items={RAMP_BOX} animate={liftBox} />
    <Parts items={RAMP_CYL} shape="cyl" animate={liftCyl} />
  </>
)

// Haggle: two robots facing each other across a table
const ROBOT_BOX: Part[] = [
  { p: [0, 0.55, 0], s: [1.75, 0.06, 0.75], c: WOOD },
  { p: [0.78, 0.26, 0.3], s: [0.07, 0.52, 0.07], c: WOOD_DARK },
  { p: [0.78, 0.26, -0.3], s: [0.07, 0.52, 0.07], c: WOOD_DARK },
  { p: [-0.78, 0.26, 0.3], s: [0.07, 0.52, 0.07], c: WOOD_DARK },
  { p: [-0.78, 0.26, -0.3], s: [0.07, 0.52, 0.07], c: WOOD_DARK },
  { p: [-0.45, 0.72, 0], s: [0.22, 0.26, 0.2], c: '#56c1c9' },
  { p: [-0.45, 0.93, 0], s: [0.18, 0.14, 0.18], c: WHITE },
  { p: [-0.45, 1.05, 0], s: [0.015, 0.1, 0.015], c: METAL },
  { p: [0.45, 0.72, 0], s: [0.22, 0.26, 0.2], c: A },
  { p: [0.45, 0.93, 0], s: [0.18, 0.14, 0.18], c: WHITE },
  { p: [0.45, 1.05, 0], s: [0.015, 0.1, 0.015], c: METAL },
  { p: [0, 0.59, 0], s: [0.18, 0.015, 0.24], c: WHITE }, // the deal on the table
]
const ROBOT_GLOW: Part[] = [
  { p: [-0.357, 0.94, 0], s: [0.005, 0.04, 0.12], c: '#56c1c9' },
  { p: [0.357, 0.94, 0], s: [0.005, 0.04, 0.12], c: A },
]

// The two take turns to talk: the speaker's face light flickers and its head nods.
const speaker = (t: number) => Math.floor(t / 2.2) % 2
const talkGlow: Animate = (t, i, o, it) => {
  if (speaker(t) === i) o.scale.y = it.s[1] * (0.4 + flicker(t, i, 9) * 1.2)
}
const talkHeads: Animate = (t, i, o) => {
  // pieces 5 to 7 are the left robot, 8 to 10 the right; the head and aerial nod
  const who = i === 6 || i === 7 ? 0 : i === 9 || i === 10 ? 1 : -1
  if (who === speaker(t)) o.position.y += Math.abs(Math.sin(t * 7)) * 0.02
}

export const RobotsTable = () => (
  <>
    <Parts items={ROBOT_BOX} animate={talkHeads} />
    <Parts items={ROBOT_GLOW} glow animate={talkGlow} />
  </>
)

// Tilt: a round card table
const CARD_CYL: Part[] = [
  { p: [0, 0.03, 0], s: [0.8, 0.06, 0.8], c: WOOD_DARK },
  { p: [0, 0.3, 0], s: [0.2, 0.56, 0.2], c: WOOD_DARK },
  { p: [0, 0.6, 0], s: [1.6, 0.08, 1.6], c: WOOD },
  { p: [0, 0.645, 0], s: [1.42, 0.02, 1.42], c: '#3f8f6b' },
  { p: [0.3, 0.69, 0.25], s: [0.12, 0.07, 0.12], c: A },
  { p: [0.45, 0.68, 0.1], s: [0.12, 0.05, 0.12], c: WHITE },
  { p: [-0.4, 0.69, -0.2], s: [0.12, 0.07, 0.12], c: '#f6d365' },
]
const CARD_BOX: Part[] = [
  { p: [-0.15, 0.66, 0.3], s: [0.14, 0.008, 0.2], r: [0, 0.3, 0], c: WHITE },
  { p: [0.02, 0.662, 0.33], s: [0.14, 0.008, 0.2], r: [0, -0.2, 0], c: WHITE },
  { p: [0.2, 0.66, -0.35], s: [0.14, 0.008, 0.2], r: [0, 1.2, 0], c: WHITE },
  { p: [-0.3, 0.66, -0.42], s: [0.14, 0.008, 0.2], r: [0, 0.8, 0], c: A },
]

export const CardTable = () => (
  <>
    <Parts items={CARD_CYL} shape="cyl" />
    <Parts items={CARD_BOX} />
  </>
)

// IBM Z Datathon: a mainframe cabinet
const FRAME_BOX: Part[] = [
  { p: [0, 0.75, 0], s: [0.7, 1.5, 0.7], c: DARK },
  { p: [0, 1.52, 0], s: [0.74, 0.04, 0.74], c: METAL },
  { p: [0, 0.75, 0.352], s: [0.5, 1.3, 0.01], c: '#2b3350' },
]
const FRAME_GLOW: Part[] = [
  { p: [0, 1.3, 0.36], s: [0.4, 0.03, 0.005], c: '#56c1c9' },
  { p: [0, 1.15, 0.36], s: [0.4, 0.03, 0.005], c: '#56c1c9' },
  { p: [-0.1, 1.0, 0.36], s: [0.2, 0.03, 0.005], c: '#8bd17c' },
  { p: [0, 0.85, 0.36], s: [0.4, 0.03, 0.005], c: '#56c1c9' },
  { p: [0.12, 0.7, 0.36], s: [0.16, 0.03, 0.005], c: A },
  { p: [0, 0.55, 0.36], s: [0.4, 0.03, 0.005], c: '#56c1c9' },
  { p: [0, 0.4, 0.36], s: [0.4, 0.03, 0.005], c: '#8bd17c' },
]

// the status lights change length as it works
const lights: Animate = (t, i, o, it) => {
  const w = it.s[0] * (0.35 + 0.65 * flicker(t, i, 1.5 + (i % 3)))
  o.scale.x = w
  o.position.x = it.p[0] - it.s[0] / 2 + w / 2
}

export const Mainframe = () => (
  <>
    <Parts items={FRAME_BOX} />
    <Parts items={FRAME_GLOW} glow animate={lights} />
  </>
)

// Cars: a stack of tyres with a spare wheel leaning on it and a jack beside
const TYRE = '#1c2030'
const TYRE_CYL: Part[] = [
  { p: [-0.08, 0.1, -0.05], s: [0.62, 0.2, 0.62], c: TYRE },
  { p: [-0.08, 0.31, -0.05], s: [0.62, 0.2, 0.62], c: TYRE },
  { p: [-0.08, 0.52, -0.05], s: [0.62, 0.2, 0.62], c: TYRE },
  { p: [-0.08, 0.625, -0.05], s: [0.34, 0.01, 0.34], c: METAL }, // alloy on the top tyre
  { p: [-0.08, 0.632, -0.05], s: [0.1, 0.01, 0.1], c: DARK },
  // spare wheel leaning against the stack
  { p: [0.3, 0.3, 0.05], s: [0.6, 0.18, 0.6], r: [0, 0, 1.2], c: TYRE },
  { p: [0.385, 0.333, 0.05], s: [0.32, 0.01, 0.32], r: [0, 0, 1.2], c: A },
]
const TYRE_BOX: Part[] = [
  { p: [0.05, 0.06, 0.38], s: [0.4, 0.12, 0.14], c: A }, // jack
  { p: [0.3, 0.14, 0.38], s: [0.3, 0.03, 0.03], r: [0, 0, 0.5], c: METAL },
]

export const Tyres = () => (
  <>
    <Parts items={TYRE_CYL} shape="cyl" />
    <Parts items={TYRE_BOX} />
  </>
)
