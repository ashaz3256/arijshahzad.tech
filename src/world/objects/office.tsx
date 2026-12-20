import { theme } from '../theme.ts'
import { DARK, METAL, Parts, WHITE, WOOD, WOOD_DARK, type Part } from './Parts.tsx'

const A = theme.furniture.office
const FLAT: [number, number, number] = [0, 0, Math.PI / 2] // cylinder lying along x

// Lumara: a laptop showing a site mockup. Sits against the east wall, facing the room.
const LAPTOP_BOX: Part[] = [
  { p: [0.05, 0.6, 0], s: [0.75, 0.06, 1.75], c: WOOD },
  { p: [0.35, 0.3, 0.8], s: [0.06, 0.6, 0.06], c: WOOD_DARK },
  { p: [0.35, 0.3, -0.8], s: [0.06, 0.6, 0.06], c: WOOD_DARK },
  { p: [-0.25, 0.3, 0.8], s: [0.06, 0.6, 0.06], c: WOOD_DARK },
  { p: [-0.25, 0.3, -0.8], s: [0.06, 0.6, 0.06], c: WOOD_DARK },
  { p: [0, 0.64, 0], s: [0.3, 0.02, 0.44], c: METAL },
  { p: [0.16, 0.78, 0], s: [0.02, 0.28, 0.44], c: METAL },
  { p: [0, 0.635, -0.5], s: [0.3, 0.01, 0.22], c: WHITE }, // papers
]
const LAPTOP_CYL: Part[] = [{ p: [0, 0.69, 0.5], s: [0.1, 0.12, 0.1], c: A }]
const LAPTOP_GLOW: Part[] = [
  { p: [0.148, 0.78, 0], s: [0.005, 0.24, 0.4], c: WHITE },
  { p: [0.144, 0.87, 0], s: [0.005, 0.04, 0.36], c: A },
  { p: [0.144, 0.77, -0.1], s: [0.005, 0.1, 0.14], c: '#f2a65a' },
  { p: [0.144, 0.77, 0.09], s: [0.005, 0.1, 0.16], c: '#56c1c9' },
]

export const Laptop = () => (
  <>
    <Parts items={LAPTOP_BOX} />
    <Parts items={LAPTOP_CYL} shape="cyl" />
    <Parts items={LAPTOP_GLOW} glow />
  </>
)

// Sky: a headset on a stand
const HEADSET_CYL: Part[] = [
  { p: [0, 0.25, 0], s: [0.6, 0.5, 0.6], c: WOOD_DARK },
  { p: [0, 0.52, 0], s: [0.7, 0.04, 0.7], c: WOOD },
  { p: [0, 0.7, 0], s: [0.04, 0.34, 0.04], c: METAL },
  { p: [0.17, 0.72, 0], s: [0.16, 0.07, 0.16], r: FLAT, c: A },
  { p: [-0.17, 0.72, 0], s: [0.16, 0.07, 0.16], r: FLAT, c: A },
]
const HEADSET_BOX: Part[] = [
  { p: [0, 0.9, 0], s: [0.38, 0.04, 0.08], c: DARK },
  { p: [0.17, 0.81, 0], s: [0.04, 0.2, 0.06], c: DARK },
  { p: [-0.17, 0.81, 0], s: [0.04, 0.2, 0.06], c: DARK },
  { p: [0.17, 0.66, -0.12], s: [0.02, 0.02, 0.22], c: DARK }, // microphone
]

export const Headset = () => (
  <>
    <Parts items={HEADSET_CYL} shape="cyl" />
    <Parts items={HEADSET_BOX} />
  </>
)

// Future Flow Tuition: a whiteboard. Sits against the south wall, facing the room.
const BOARD_BOX: Part[] = [
  { p: [0.75, 0.75, 0.15], s: [0.06, 1.5, 0.06], c: METAL },
  { p: [-0.75, 0.75, 0.15], s: [0.06, 1.5, 0.06], c: METAL },
  { p: [0.75, 0.03, 0.15], s: [0.08, 0.06, 0.5], c: METAL },
  { p: [-0.75, 0.03, 0.15], s: [0.08, 0.06, 0.5], c: METAL },
  { p: [0, 1.1, 0.15], s: [1.7, 0.9, 0.05], c: METAL },
  { p: [0, 0.64, 0.1], s: [1, 0.03, 0.08], c: METAL },
]
const BOARD_GLOW: Part[] = [
  { p: [0, 1.1, 0.122], s: [1.6, 0.8, 0.005], c: WHITE },
  { p: [-0.4, 1.32, 0.117], s: [0.5, 0.03, 0.005], c: '#3d5a80' },
  { p: [-0.3, 1.2, 0.117], s: [0.7, 0.03, 0.005], c: '#3d5a80' },
  { p: [-0.45, 1.08, 0.117], s: [0.4, 0.03, 0.005], c: '#ef6f6c' },
  // a small graph
  { p: [0.2, 1.05, 0.117], s: [0.02, 0.4, 0.005], c: DARK },
  { p: [0.45, 0.86, 0.117], s: [0.5, 0.02, 0.005], c: DARK },
  { p: [0.45, 1.03, 0.117], s: [0.5, 0.025, 0.005], r: [0, 0, -0.5], c: '#3f8f6b' },
]

export const Whiteboard = () => (
  <>
    <Parts items={BOARD_BOX} />
    <Parts items={BOARD_GLOW} glow />
  </>
)
