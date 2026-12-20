import type { RoomId } from './layout.ts'

// Two looks to choose between. Add ?look=b to the address to see the second one.
export type Theme = {
  name: string
  bg: string
  ink: string // HUD text
  button: string // HUD button background
  buttonActive: string
  base: string // slab under the house
  wall: string
  floor: Record<RoomId, string>
  furniture: Record<RoomId, string>
  marker: string
  character: { shape: 'block' | 'round'; top: string; legs: string; skin: string; hair: string }
}

const paper: Theme = {
  name: 'Warm paper',
  bg: '#e9e4da',
  ink: '#26231f',
  button: '#fffdf8',
  buttonActive: '#2f6f73',
  base: '#8a7a63',
  wall: '#f6f1e7',
  floor: { hallway: '#d9c7a3', workshop: '#b9b7b0', study: '#c9b592', office: '#c3cbbf', living: '#dcb98f' },
  furniture: { hallway: '#b5654a', workshop: '#c8553d', study: '#3d7ea6', office: '#5b8c5a', living: '#e0a526' },
  marker: '#2f6f73',
  character: { shape: 'block', top: '#2f6f73', legs: '#39424e', skin: '#d9a47c', hair: '#2a211c' },
}

const dusk: Theme = {
  name: 'Dusk',
  bg: '#1d2233',
  ink: '#f1ece2',
  button: '#2b3350',
  buttonActive: '#f2a65a',
  base: '#11141f',
  wall: '#56607f',
  floor: { hallway: '#3b4566', workshop: '#343c52', study: '#2f4a5c', office: '#3f3f63', living: '#4a3f5e' },
  furniture: { hallway: '#f2a65a', workshop: '#ef6f6c', study: '#56c1c9', office: '#8bd17c', living: '#f6d365' },
  marker: '#f2a65a',
  character: { shape: 'round', top: '#f6d365', legs: '#1d2233', skin: '#c98f6b', hair: '#17141a' },
}

const wantsB = typeof location !== 'undefined' && new URLSearchParams(location.search).get('look') === 'b'

export const theme: Theme = wantsB ? dusk : paper
