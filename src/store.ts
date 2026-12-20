import { create } from 'zustand'

export const MIN_ZOOM = 0.7
export const MAX_ZOOM = 2.2

type WorldState = {
  /** Camera rotation in quarter turns. Unbounded so it always turns the short way. */
  rotStep: number
  /** User zoom multiplier on top of the fit-to-screen zoom. */
  zoom: number
  rotate: (dir: 1 | -1) => void
  zoomBy: (factor: number) => void
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export const useWorld = create<WorldState>((set) => ({
  rotStep: 0,
  zoom: 1,
  rotate: (dir) => set((s) => ({ rotStep: s.rotStep + dir })),
  zoomBy: (factor) => set((s) => ({ zoom: clamp(s.zoom * factor, MIN_ZOOM, MAX_ZOOM) })),
}))
