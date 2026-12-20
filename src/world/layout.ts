// World layout as plain data. One tile is one world unit.
// Tile (x, z) runs from 0 to GRID_W - 1 and 0 to GRID_D - 1.
// Grid lines run from 0 to GRID_W and 0 to GRID_D; walls sit on grid lines.

export const GRID_W = 12
export const GRID_D = 12

export type Tile = { x: number; z: number }

/** A box that fills whole tiles and blocks them. */
export type Furniture = {
  id: string
  x: number
  z: number
  w: number // tiles along x
  d: number // tiles along z
  h: number // height in world units
  color: string
}

/**
 * A thin wall on a grid line, starting at grid point (x, z).
 * dir 'x': runs along x for `len` tiles and blocks stepping between rows z - 1 and z.
 * dir 'z': runs along z for `len` tiles and blocks stepping between columns x - 1 and x.
 */
export type Wall = { x: number; z: number; len: number; dir: 'x' | 'z' }

export const SPAWN: Tile = { x: 2, z: 6 }

// Placeholder layout for M2. The real house replaces this in M3.
export const WALLS: Wall[] = [
  // dividing wall with a two-tile doorway at z = 5 and 6
  { x: 6, z: 0, len: 5, dir: 'z' },
  { x: 6, z: 7, len: 5, dir: 'z' },
  // sealed corner, to prove unreachable taps do nothing
  { x: 10, z: 0, len: 2, dir: 'z' },
  { x: 10, z: 2, len: 2, dir: 'x' },
]

export const FURNITURE: Furniture[] = [
  { id: 'crate-a', x: 1, z: 1, w: 1, d: 1, h: 2, color: '#c8553d' },
  { id: 'bench', x: 3, z: 9, w: 2, d: 1, h: 0.8, color: '#5b8c5a' },
  { id: 'table', x: 8, z: 5, w: 2, d: 2, h: 0.9, color: '#e0a526' },
  { id: 'crate-b', x: 8, z: 10, w: 1, d: 1, h: 1.2, color: '#3d7ea6' },
  { id: 'crate-c', x: 4, z: 4, w: 1, d: 2, h: 1, color: '#8d6aa8' },
]

/** World x of the centre of tile column x (same formula for z with GRID_D). */
export const tileX = (x: number) => x - GRID_W / 2 + 0.5
export const tileZ = (z: number) => z - GRID_D / 2 + 0.5
/** World coordinate of grid line n. */
export const lineX = (n: number) => n - GRID_W / 2
export const lineZ = (n: number) => n - GRID_D / 2
