// World layout as plain data. One tile is one world unit.
// Tile (x, z) runs from 0 to GRID_W - 1 and 0 to GRID_D - 1.
// Grid lines run from 0 to GRID_W and 0 to GRID_D; walls sit on grid lines.

export const GRID_W = 18
export const GRID_D = 13

export type Tile = { x: number; z: number }

import type { RoomId } from '../content/portfolio.ts'

export type { RoomId }

export type Room = {
  id: RoomId
  label: string
  x: number
  z: number
  w: number // tiles along x
  d: number // tiles along z
  /** Where the room button sends the character. */
  entry: Tile
}

/** A box that fills whole tiles. Blocks them unless `flat` is set. */
export type Furniture = {
  id: string
  room: RoomId
  x: number
  z: number
  w: number
  d: number
  h: number // height in world units
  /** Flat things like a mat can be walked over. */
  flat?: boolean
  /** Id of the entry in content/portfolio.ts that this object opens. */
  entry?: string
}

/**
 * A thin wall on a grid line, starting at grid point (x, z).
 * dir 'x': runs along x for `len` tiles and blocks stepping between rows z - 1 and z.
 * dir 'z': runs along z for `len` tiles and blocks stepping between columns x - 1 and x.
 * Gaps between wall pieces are the doorways.
 */
export type Wall = { x: number; z: number; len: number; dir: 'x' | 'z' }

export const SPAWN: Tile = { x: 9, z: 10 }

export const ROOMS: Room[] = [
  { id: 'hallway', label: 'Hallway', x: 7, z: 6, w: 5, d: 7, entry: { x: 9, z: 9 } },
  { id: 'workshop', label: 'Workshop', x: 0, z: 0, w: 9, d: 6, entry: { x: 4, z: 3 } },
  { id: 'study', label: 'Study', x: 9, z: 0, w: 9, d: 6, entry: { x: 13, z: 3 } },
  { id: 'office', label: 'Office', x: 12, z: 6, w: 6, d: 7, entry: { x: 14, z: 9 } },
  { id: 'living', label: 'Living room', x: 0, z: 6, w: 7, d: 7, entry: { x: 4, z: 8 } },
]

export const WALLS: Wall[] = [
  // outer walls; the gap in the south wall is the front door
  { x: 0, z: 0, len: 18, dir: 'x' },
  { x: 0, z: 13, len: 9, dir: 'x' },
  { x: 10, z: 13, len: 8, dir: 'x' },
  { x: 0, z: 0, len: 13, dir: 'z' },
  { x: 18, z: 0, len: 13, dir: 'z' },
  // between the top rooms and the bottom rooms
  { x: 0, z: 6, len: 3, dir: 'x' }, // door: workshop to living room
  { x: 5, z: 6, len: 4, dir: 'x' }, // door: study to hallway
  { x: 11, z: 6, len: 3, dir: 'x' }, // door: study to office
  { x: 16, z: 6, len: 2, dir: 'x' },
  // workshop | study
  { x: 9, z: 0, len: 2, dir: 'z' },
  { x: 9, z: 4, len: 2, dir: 'z' },
  // living room | hallway
  { x: 7, z: 6, len: 3, dir: 'z' },
  { x: 7, z: 11, len: 2, dir: 'z' },
  // hallway | office
  { x: 12, z: 6, len: 3, dir: 'z' },
  { x: 12, z: 11, len: 2, dir: 'z' },
]

// Each object's footprint and height. Its model is in objects/, looked up by id.
// `entry` links an object to its text in content/portfolio.ts.
export const FURNITURE: Furniture[] = [
  { id: 'welcome-mat', room: 'hallway', x: 9, z: 11, w: 1, d: 1, h: 0.05, flat: true, entry: 'intro' },
  { id: 'coat-rack', room: 'hallway', x: 11, z: 12, w: 1, d: 1, h: 1.7, entry: 'contact' },

  { id: 'rc-car', room: 'workshop', x: 1, z: 1, w: 1, d: 1, h: 0.45, entry: 'rescue-scout' },
  { id: 'car-ramp', room: 'workshop', x: 4, z: 0, w: 3, d: 2, h: 1.25, entry: 'moddiy' },
  { id: 'robots-table', room: 'workshop', x: 0, z: 4, w: 2, d: 1, h: 1.1, entry: 'haggle' },
  { id: 'card-table', room: 'workshop', x: 6, z: 4, w: 2, d: 2, h: 0.75, entry: 'tilt' },
  { id: 'mainframe', room: 'workshop', x: 8, z: 0, w: 1, d: 1, h: 1.5, entry: 'ibm-z' },
  { id: 'tyres', room: 'workshop', x: 0, z: 2, w: 1, d: 1, h: 0.8, entry: 'cars' },

  { id: 'desk-pc', room: 'study', x: 11, z: 0, w: 2, d: 1, h: 1.25, entry: 'claude-workflows' },
  { id: 'wall-screen', room: 'study', x: 14, z: 0, w: 3, d: 1, h: 1.85, entry: 'trading-tools' },
  { id: 'trading-desk', room: 'study', x: 17, z: 2, w: 1, d: 2, h: 1.2, entry: 'trading' },

  { id: 'laptop', room: 'office', x: 17, z: 8, w: 1, d: 2, h: 0.95, entry: 'lumara' },
  { id: 'headset', room: 'office', x: 15, z: 12, w: 1, d: 1, h: 0.95, entry: 'sky' },
  { id: 'whiteboard', room: 'office', x: 12, z: 12, w: 2, d: 1, h: 1.6, entry: 'future-flow' },

  { id: 'bookshelf', room: 'living', x: 0, z: 8, w: 1, d: 2, h: 1.8, entry: 'education' },
  { id: 'trophy-shelf', room: 'living', x: 0, z: 11, w: 1, d: 1, h: 1.25, entry: 'hackathons' },
  { id: 'toolbox', room: 'living', x: 3, z: 12, w: 1, d: 1, h: 0.5, entry: 'skills' },
  { id: 'sofa', room: 'living', x: 2, z: 10, w: 2, d: 1, h: 0.75 },
]

/** World x of the centre of tile column x (same idea for z). */
export const tileX = (x: number) => x - GRID_W / 2 + 0.5
export const tileZ = (z: number) => z - GRID_D / 2 + 0.5
/** World coordinate of grid line n. */
export const lineX = (n: number) => n - GRID_W / 2
export const lineZ = (n: number) => n - GRID_D / 2

export function roomAt(t: Tile): RoomId {
  for (const r of ROOMS) if (t.x >= r.x && t.x < r.x + r.w && t.z >= r.z && t.z < r.z + r.d) return r.id
  return 'hallway'
}
