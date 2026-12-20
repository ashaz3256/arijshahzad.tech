import { FURNITURE, GRID_D, GRID_W, WALLS, roomAt, type Furniture, type Tile, type Wall } from './layout.ts'

const N = GRID_W * GRID_D
const idx = (x: number, z: number) => z * GRID_W + x

export type Grid = {
  /** 1 where a tile is filled by furniture. */
  blocked: Uint8Array
  /** 1 where a wall sits on the east edge of the tile (between x and x + 1). */
  wallE: Uint8Array
  /** 1 where a wall sits on the south edge of the tile (between z and z + 1). */
  wallS: Uint8Array
}

export function buildGrid(furniture: Furniture[], walls: Wall[]): Grid {
  const g: Grid = { blocked: new Uint8Array(N), wallE: new Uint8Array(N), wallS: new Uint8Array(N) }
  for (const f of furniture) {
    if (f.flat) continue
    for (let z = f.z; z < f.z + f.d; z++) for (let x = f.x; x < f.x + f.w; x++) g.blocked[idx(x, z)] = 1
  }
  for (const w of walls) {
    for (let i = 0; i < w.len; i++) {
      if (w.dir === 'z') {
        if (w.x >= 1 && w.x <= GRID_W - 1) g.wallE[idx(w.x - 1, w.z + i)] = 1
      } else if (w.z >= 1 && w.z <= GRID_D - 1) {
        g.wallS[idx(w.x + i, w.z - 1)] = 1
      }
    }
  }
  return g
}

export const grid = buildGrid(FURNITURE, WALLS)

export const inBounds = (x: number, z: number) => x >= 0 && z >= 0 && x < GRID_W && z < GRID_D

export const isWalkable = (g: Grid, x: number, z: number) => inBounds(x, z) && g.blocked[idx(x, z)] === 0

/** Can the character take one straight step from (x, z) by (dx, dz)? Exactly one of dx, dz is non-zero. */
function canStepStraight(g: Grid, x: number, z: number, dx: number, dz: number) {
  const nx = x + dx
  const nz = z + dz
  if (!isWalkable(g, nx, nz)) return false
  if (dx === 1) return g.wallE[idx(x, z)] === 0
  if (dx === -1) return g.wallE[idx(nx, z)] === 0
  if (dz === 1) return g.wallS[idx(x, z)] === 0
  return g.wallS[idx(x, nz)] === 0
}

/** One step in any of the 8 directions. Diagonals are only allowed when both ways round the corner are open. */
export function canStep(g: Grid, x: number, z: number, dx: number, dz: number) {
  if (dx === 0 || dz === 0) return canStepStraight(g, x, z, dx, dz)
  return (
    canStepStraight(g, x, z, dx, 0) &&
    canStepStraight(g, x + dx, z, 0, dz) &&
    canStepStraight(g, x, z, 0, dz) &&
    canStepStraight(g, x, z + dz, dx, 0)
  )
}

const DIRS = [
  [1, 0], [-1, 0], [0, 1], [0, -1],
  [1, 1], [1, -1], [-1, 1], [-1, -1],
] as const
const DIAG = Math.SQRT2

/**
 * A* over the tile grid. Returns the tiles from start to goal inclusive,
 * or null when the goal is blocked or cannot be reached.
 */
export function findPath(g: Grid, start: Tile, goal: Tile): Tile[] | null {
  if (!isWalkable(g, start.x, start.z) || !isWalkable(g, goal.x, goal.z)) return null
  const s = idx(start.x, start.z)
  const t = idx(goal.x, goal.z)
  if (s === t) return [{ x: start.x, z: start.z }]

  const cost = new Float32Array(N).fill(Infinity)
  const score = new Float32Array(N).fill(Infinity)
  const from = new Int16Array(N).fill(-1)
  const closed = new Uint8Array(N)
  const open: number[] = [s]
  const h = (x: number, z: number) => {
    const ax = Math.abs(x - goal.x)
    const az = Math.abs(z - goal.z)
    return Math.max(ax, az) + (DIAG - 1) * Math.min(ax, az)
  }
  cost[s] = 0
  score[s] = h(start.x, start.z)

  while (open.length > 0) {
    let best = 0
    for (let i = 1; i < open.length; i++) if (score[open[i]] < score[open[best]]) best = i
    const cur = open[best]
    open[best] = open[open.length - 1]
    open.pop()
    if (cur === t) break
    if (closed[cur]) continue
    closed[cur] = 1
    const cx = cur % GRID_W
    const cz = (cur - cx) / GRID_W
    for (const [dx, dz] of DIRS) {
      if (!canStep(g, cx, cz, dx, dz)) continue
      const n = idx(cx + dx, cz + dz)
      if (closed[n]) continue
      const c = cost[cur] + (dx !== 0 && dz !== 0 ? DIAG : 1)
      if (c < cost[n]) {
        cost[n] = c
        score[n] = c + h(cx + dx, cz + dz)
        from[n] = cur
        open.push(n)
      }
    }
  }

  if (from[t] === -1) return null
  const path: Tile[] = []
  for (let n = t; n !== -1; n = from[n]) path.push({ x: n % GRID_W, z: Math.floor(n / GRID_W) })
  return path.reverse()
}

/**
 * Tiles the character can stand on to use a piece of furniture: the tile
 * itself for flat things, otherwise the free tiles touching its sides in
 * the same room.
 */
export function standTiles(g: Grid, f: Furniture): Tile[] {
  if (f.flat) return [{ x: f.x, z: f.z }]
  const out: Tile[] = []
  const add = (x: number, z: number) => {
    if (isWalkable(g, x, z) && roomAt({ x, z }) === f.room) out.push({ x, z })
  }
  for (let x = f.x; x < f.x + f.w; x++) {
    add(x, f.z - 1)
    add(x, f.z + f.d)
  }
  for (let z = f.z; z < f.z + f.d; z++) {
    add(f.x - 1, z)
    add(f.x + f.w, z)
  }
  return out
}
