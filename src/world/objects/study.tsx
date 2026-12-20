import { theme } from '../theme.ts'
import { flicker } from './flicker.ts'
import { DARK, Parts, WHITE, WOOD, WOOD_DARK, type Animate, type Part } from './Parts.tsx'

const A = theme.furniture.study

// Claude Code agent workflows: a desk PC with code on the screen
const DESK_BOX: Part[] = [
  { p: [0, 0.6, 0], s: [1.8, 0.06, 0.78], c: WOOD },
  { p: [0.85, 0.3, 0], s: [0.06, 0.6, 0.74], c: WOOD_DARK },
  { p: [-0.85, 0.3, 0], s: [0.06, 0.6, 0.74], c: WOOD_DARK },
  { p: [-0.1, 0.68, -0.2], s: [0.2, 0.1, 0.12], c: DARK },
  { p: [-0.1, 0.98, -0.22], s: [0.8, 0.46, 0.05], c: DARK },
  { p: [-0.1, 0.64, 0.12], s: [0.5, 0.02, 0.16], c: DARK }, // keyboard
  { p: [0.6, 0.83, -0.1], s: [0.2, 0.4, 0.4], c: '#2b3350' }, // tower
]
const DESK_GLOW: Part[] = [
  { p: [-0.1, 0.98, -0.193], s: [0.72, 0.38, 0.005], c: '#1f3a4d' },
  { p: [-0.25, 1.09, -0.188], s: [0.3, 0.025, 0.005], c: A },
  { p: [-0.15, 1.03, -0.188], s: [0.5, 0.025, 0.005], c: '#f6d365' },
  { p: [-0.3, 0.97, -0.188], s: [0.2, 0.025, 0.005], c: WHITE },
  { p: [-0.2, 0.91, -0.188], s: [0.4, 0.025, 0.005], c: A },
  { p: [-0.27, 0.85, -0.188], s: [0.26, 0.025, 0.005], c: '#ef6f6c' },
  { p: [0.6, 0.95, 0.102], s: [0.04, 0.04, 0.005], c: A },
]

// the lines of code type themselves out, one after another, then start again
const typing: Animate = (t, i, o, it) => {
  if (i === 0) return
  if (i === 6) {
    o.scale.y = flicker(t, 3, 4) > 0.4 ? it.s[1] : 0.0001 // drive light
    return
  }
  const done = Math.min(1, Math.max(0, (t % 7) * 1.1 - (i - 1)))
  const w = Math.max(0.0001, it.s[0] * done)
  o.scale.x = w
  o.position.x = it.p[0] - it.s[0] / 2 + w / 2
}

export const DeskPc = () => (
  <>
    <Parts items={DESK_BOX} />
    <Parts items={DESK_GLOW} glow animate={typing} />
  </>
)

// Pre-market Briefing Bot: a wall screen showing a bar chart
const SCREEN_BOX: Part[] = [
  { p: [0, 0.2, -0.1], s: [2.6, 0.4, 0.5], c: WOOD_DARK },
  { p: [0, 1.2, -0.3], s: [2.5, 1.2, 0.07], c: DARK },
]
const BARS = [0.3, 0.45, 0.25, 0.55, 0.4, 0.7, 0.5, 0.8]
const SCREEN_GLOW: Part[] = [
  { p: [0, 1.2, -0.262], s: [2.36, 1.06, 0.005], c: '#15283a' },
  ...BARS.map<Part>((h, i) => ({
    p: [-0.95 + i * 0.27, 0.75 + h / 2, -0.256],
    s: [0.16, h, 0.005],
    c: i % 3 === 2 ? '#ef6f6c' : '#8bd17c',
  })),
]

// the bars rise and fall slowly
const bars: Animate = (t, i, o, it) => {
  if (i === 0) return
  const h = it.s[1] * (0.8 + 0.2 * Math.sin(t * 1.3 + i * 1.7))
  o.scale.y = h
  o.position.y = 0.75 + h / 2
}

export const WallScreen = () => (
  <>
    <Parts items={SCREEN_BOX} />
    <Parts items={SCREEN_GLOW} glow animate={bars} />
  </>
)

// Trading: a desk with two chart monitors. Sits against the east wall, facing the room.
const TRADE_BOX: Part[] = [
  { p: [0.05, 0.6, 0], s: [0.75, 0.06, 1.75], c: WOOD },
  { p: [0.05, 0.3, 0.84], s: [0.7, 0.6, 0.06], c: WOOD_DARK },
  { p: [0.05, 0.3, -0.84], s: [0.7, 0.6, 0.06], c: WOOD_DARK },
  { p: [0.2, 0.68, 0.36], s: [0.1, 0.1, 0.16], c: DARK },
  { p: [0.2, 0.68, -0.36], s: [0.1, 0.1, 0.16], c: DARK },
  { p: [0.2, 0.95, 0.36], s: [0.04, 0.4, 0.62], c: DARK },
  { p: [0.2, 0.95, -0.36], s: [0.04, 0.4, 0.62], c: DARK },
  { p: [-0.12, 0.64, 0], s: [0.16, 0.02, 0.46], c: DARK }, // keyboard
]
// candlesticks: [offset along the screen, centre height, body height, rising?]
const CANDLES: [number, number, number, boolean][] = [
  [-0.22, 0.88, 0.1, false],
  [-0.13, 0.9, 0.08, true],
  [-0.04, 0.95, 0.12, true],
  [0.05, 0.93, 0.07, false],
  [0.14, 0.99, 0.13, true],
  [0.23, 1.04, 0.09, true],
]
const TRADE_GLOW: Part[] = [
  { p: [0.178, 0.95, 0.36], s: [0.005, 0.34, 0.56], c: '#15283a' },
  { p: [0.178, 0.95, -0.36], s: [0.005, 0.34, 0.56], c: '#15283a' },
  ...[0.36, -0.36].flatMap((z0) =>
    CANDLES.map<Part>(([dz, y, h, up]) => ({
      p: [0.174, y, z0 + dz],
      s: [0.005, h, 0.05],
      c: up ? '#8bd17c' : '#ef6f6c',
    })),
  ),
]

// the newest candle on each screen ticks up and down, like a live price
const ticking: Animate = (t, i, o, it) => {
  if (i < 2 || (i - 2) % CANDLES.length !== CANDLES.length - 1) return
  const h = it.s[1] * (0.5 + flicker(t, i, 2.5))
  o.scale.y = h
  o.position.y = it.p[1] - it.s[1] / 2 + h / 2
}

export const TradingDesk = () => (
  <>
    <Parts items={TRADE_BOX} />
    <Parts items={TRADE_GLOW} glow animate={ticking} />
  </>
)
