import { create } from 'zustand'
import { findPath, grid, standTiles } from './world/grid.ts'
import { FURNITURE, ROOMS, SPAWN, roomAt, tileX, tileZ, type RoomId, type Tile } from './world/layout.ts'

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
  /** World point [x, z] the character turns to face when standing still. */
  face: [number, number] | null
  /** Entry the character is walking towards; opens on arrival. */
  pending: string | null
  /** Entry whose panel is open. */
  openEntry: string | null
  /** Entry under the pointer or keyboard focus. */
  hovered: string | null
  /** Ids of entries that have been opened. */
  visited: string[]
  rotate: (dir: 1 | -1) => void
  zoomBy: (factor: number) => void
  /** Walk to a tile. Returns false, and changes nothing, when it cannot be reached. */
  walkTo: (goal: Tile) => boolean
  goToRoom: (id: RoomId) => void
  /** Walk to the object for an entry, face it, then open its panel. */
  interact: (entryId: string) => void
  closeEntry: () => void
  setHovered: (entryId: string | null) => void
  /** Called by the character each time it reaches the next tile in the path. */
  arrive: () => void
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const withVisit = (visited: string[], id: string) => (visited.includes(id) ? visited : [...visited, id])

export const useWorld = create<WorldState>((set, get) => ({
  rotStep: 0,
  zoom: 1,
  charTile: SPAWN,
  path: [],
  room: roomAt(SPAWN),
  face: null,
  pending: null,
  openEntry: null,
  hovered: null,
  visited: [],
  rotate: (dir) => set((s) => ({ rotStep: s.rotStep + dir })),
  zoomBy: (factor) => set((s) => ({ zoom: clamp(s.zoom * factor, MIN_ZOOM, MAX_ZOOM) })),
  walkTo: (goal) => {
    const { charTile, path } = get()
    // Mid-step, the character first finishes the tile it is heading for,
    // so a new route can never cut a corner through a wall.
    const heading = path[0]
    const route = findPath(grid, heading ?? charTile, goal)
    if (!route) return false
    set({ path: heading ? route : route.slice(1), room: roomAt(goal), face: null, pending: null })
    return true
  },
  goToRoom: (id) => {
    const room = ROOMS.find((r) => r.id === id)
    if (room) get().walkTo(room.entry)
  },
  interact: (entryId) => {
    const f = FURNITURE.find((x) => x.entry === entryId)
    if (!f) return
    const { charTile, path, visited } = get()
    const heading = path[0]
    let best: Tile[] | null = null
    for (const t of standTiles(grid, f)) {
      const route = findPath(grid, heading ?? charTile, t)
      if (route && (!best || route.length < best.length)) best = route
    }
    if (!best) return
    const next = heading ? best : best.slice(1)
    const face: [number, number] | null = f.flat
      ? null
      : [tileX(f.x) + (f.w - 1) / 2, tileZ(f.z) + (f.d - 1) / 2]
    if (next.length === 0) {
      set({ path: next, room: f.room, face, pending: null, openEntry: entryId, visited: withVisit(visited, entryId) })
    } else {
      set({ path: next, room: f.room, face, pending: entryId })
    }
  },
  closeEntry: () => set({ openEntry: null }),
  setHovered: (hovered) => set({ hovered }),
  arrive: () =>
    set((s) => {
      if (s.path.length === 0) return s
      const path = s.path.slice(1)
      const next: Partial<WorldState> = { charTile: s.path[0], path }
      if (path.length === 0 && s.pending) {
        next.pending = null
        next.openEntry = s.pending
        next.visited = withVisit(s.visited, s.pending)
      }
      return next
    }),
}))
