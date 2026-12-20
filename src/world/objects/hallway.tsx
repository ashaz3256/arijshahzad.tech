import { theme } from '../theme.ts'
import { Parts, WOOD, WOOD_DARK, type Part } from './Parts.tsx'

const A = theme.furniture.hallway

const MAT: Part[] = [
  { p: [0, 0.025, 0], s: [0.85, 0.05, 0.6], c: A },
  { p: [0, 0.055, 0], s: [0.65, 0.012, 0.4], c: '#ffd9a8' },
]

export const WelcomeMat = () => <Parts items={MAT} />

const RACK_CYL: Part[] = [
  { p: [0, 0.03, 0], s: [0.5, 0.06, 0.5], c: WOOD_DARK },
  { p: [0, 0.85, 0], s: [0.07, 1.6, 0.07], c: WOOD },
  { p: [0, 1.68, 0], s: [0.12, 0.08, 0.12], c: WOOD_DARK },
]
const RACK_BOX: Part[] = [
  { p: [0, 1.5, 0], s: [0.5, 0.04, 0.04], c: WOOD_DARK },
  { p: [0, 1.5, 0], s: [0.04, 0.04, 0.5], c: WOOD_DARK },
  { p: [0.2, 1.15, 0], s: [0.14, 0.7, 0.34], c: A }, // coat
  { p: [-0.2, 1.25, 0], s: [0.08, 0.5, 0.14], c: '#56c1c9' }, // scarf
]

export const CoatRack = () => (
  <>
    <Parts items={RACK_CYL} shape="cyl" />
    <Parts items={RACK_BOX} />
  </>
)
