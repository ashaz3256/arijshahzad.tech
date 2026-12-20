import { create } from 'zustand'
import { findPath, grid } from './world/grid.ts'
import { ROOMS, SPAWN, roomAt, type RoomId, type Tile } from './world/layout.ts'

export const MIN_ZOOM = 0.5
export const MAX_ZOOM = 2.2

type WorldState = {
  /** Camera rotation in quarter turns. Unbounded so it always turns the short way. */
  rotStep: number
  /** User zoom multiplier on top of the fit-to-screen zoom. */
  zoom: number
  /** The last tile the character fully reached. */
  charTile: Tile
  /** Tiles still to walk, next one first. Empty when standing still. */
  path: Tile[]
  /** The room the camera looks at: where the character is, or is heading. */
  room: RoomId
  rotate: (dir: 1 | -1) => void
  zoomBy: (factor: number) => void
  /** Walk to a tile. Returns false, and changes nothing, when it cannot be reached. */
  walkTo: (goal: Tile) => boolean
  goToRoom: (id: RoomId) => void
  /** Called by the character each time it reaches the next tile in the path. */
  arrive: () => void
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export const useWorld = create<WorldState>((set, get) => ({
  rotStep: 0,
  zoom: 1,
  charTile: SPAWN,
  path: [],
  room: roomAt(SPAWN),
  rotate: (dir) => set((s) => ({ rotStep: s.rotStep + dir })),
  zoomBy: (factor) => set((s) => ({ zoom: clamp(s.zoom * factor, MIN_ZOOM, MAX_ZOOM) })),
  walkTo: (goal) => {
    const { charTile, path } = get()
    // Mid-step, the character first finishes the tile it is heading for,
    // so a new route can never cut a corner through a wall.
    const heading = path[0]
    const route = findPath(grid, heading ?? charTile, goal)
    if (!route) return false
    set({ path: heading ? route : route.slice(1), room: roomAt(goal) })
    return true
  },
  goToRoom: (id) => {
    const room = ROOMS.find((r) => r.id === id)
    if (room) get().walkTo(room.entry)
  },
  arrive: () =>
    set((s) => (s.path.length === 0 ? s : { charTile: s.path[0], path: s.path.slice(1) })),
}))
