import { theme } from '../theme.ts'
import { DARK, METAL, Parts, WOOD, WOOD_DARK, type Part } from './Parts.tsx'

const A = theme.furniture.living

// Education: a bookshelf against the west wall, facing the room
const BOOK_COLOURS = ['#ef6f6c', '#56c1c9', '#f6d365', '#8bd17c', '#f2a65a', '#b39ddb']
const BOOK_WIDTHS = [0.09, 0.07, 0.11, 0.08, 0.1]
const BOOK_HEIGHTS = [0.38, 0.44, 0.34, 0.4, 0.3, 0.42]

function books(): Part[] {
  const out: Part[] = []
  let n = 0
  for (const shelfY of [0.075, 0.625, 1.175]) {
    let z = -0.8
    while (z < 0.72) {
      const w = BOOK_WIDTHS[n % BOOK_WIDTHS.length]
      const h = BOOK_HEIGHTS[(n * 5) % BOOK_HEIGHTS.length]
      out.push({ p: [-0.08, shelfY + h / 2, z + w / 2], s: [0.3, h, w - 0.01], c: BOOK_COLOURS[(n * 7) % BOOK_COLOURS.length] })
      z += w
      n++
    }
  }
  return out
}

const SHELF_BOX: Part[] = [
  { p: [-0.3, 0.9, 0], s: [0.06, 1.8, 1.75], c: WOOD_DARK },
  { p: [-0.1, 0.9, 0.86], s: [0.46, 1.8, 0.05], c: WOOD },
  { p: [-0.1, 0.9, -0.86], s: [0.46, 1.8, 0.05], c: WOOD },
  ...[0.05, 0.6, 1.15, 1.775].map<Part>((y) => ({ p: [-0.1, y, 0], s: [0.46, 0.05, 1.75], c: WOOD })),
  ...books(),
]

export const Bookshelf = () => <Parts items={SHELF_BOX} />

// Hackathons: a cabinet with trophies on top
const TROPHY_BOX: Part[] = [
  { p: [-0.1, 0.4, 0], s: [0.5, 0.8, 0.8], c: WOOD },
  { p: [-0.1, 0.82, 0], s: [0.56, 0.04, 0.86], c: WOOD_DARK },
  { p: [0.152, 0.45, 0.2], s: [0.01, 0.5, 0.3], c: WOOD_DARK },
  { p: [0.152, 0.45, -0.2], s: [0.01, 0.5, 0.3], c: WOOD_DARK },
]
const SILVER = '#c9d1e6'
const TROPHY_CYL: Part[] = [
  { p: [-0.1, 0.87, 0], s: [0.16, 0.06, 0.16], c: DARK },
  { p: [-0.1, 0.95, 0], s: [0.04, 0.1, 0.04], c: SILVER },
  { p: [-0.1, 1.09, 0], s: [0.2, 0.2, 0.2], c: SILVER },
  { p: [-0.1, 0.9, 0.28], s: [0.1, 0.12, 0.1], c: A },
  { p: [-0.1, 0.9, -0.28], s: [0.1, 0.12, 0.1], c: '#d08a5b' },
]

export const TrophyShelf = () => (
  <>
    <Parts items={TROPHY_BOX} />
    <Parts items={TROPHY_CYL} shape="cyl" />
  </>
)

// Skills: a toolbox with a spanner beside it
const TOOLBOX: Part[] = [
  { p: [0, 0.16, 0], s: [0.62, 0.3, 0.32], c: '#ef6f6c' },
  { p: [0, 0.33, 0], s: [0.64, 0.05, 0.34], c: '#c9514f' },
  { p: [0, 0.43, 0], s: [0.3, 0.03, 0.04], c: DARK },
  { p: [0.14, 0.39, 0], s: [0.03, 0.08, 0.04], c: DARK },
  { p: [-0.14, 0.39, 0], s: [0.03, 0.08, 0.04], c: DARK },
  { p: [0, 0.24, 0.163], s: [0.1, 0.06, 0.01], c: A },
  { p: [0.08, 0.02, 0.32], s: [0.4, 0.03, 0.06], r: [0, 0.4, 0], c: METAL },
]

export const Toolbox = () => <Parts items={TOOLBOX} />

// Not clickable: a sofa
const SOFA: Part[] = [
  { p: [0, 0.2, 0], s: [1.8, 0.3, 0.8], c: theme.plain },
  { p: [0.42, 0.4, -0.05], s: [0.78, 0.12, 0.6], c: '#7d86a8' },
  { p: [-0.42, 0.4, -0.05], s: [0.78, 0.12, 0.6], c: '#7d86a8' },
  { p: [0, 0.5, 0.32], s: [1.8, 0.5, 0.18], c: theme.plain },
  { p: [0.86, 0.38, 0], s: [0.14, 0.36, 0.8], c: theme.plain },
  { p: [-0.86, 0.38, 0], s: [0.14, 0.36, 0.8], c: theme.plain },
]

export const Sofa = () => <Parts items={SOFA} />
