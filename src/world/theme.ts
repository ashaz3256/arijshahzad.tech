import type { RoomId } from './layout.ts'

// The "Dusk" look. All colours used by the 3D world and the HUD live here.
export const theme = {
  bg: '#1d2233',
  ink: '#f1ece2', // text
  button: '#2b3350',
  accent: '#f2a65a',
  base: '#11141f', // slab under the house
  wall: '#56607f',
  floor: {
    hallway: '#3b4566',
    workshop: '#343c52',
    study: '#2f4a5c',
    office: '#3f3f63',
    living: '#4a3f5e',
  } as Record<RoomId, string>,
  furniture: {
    hallway: '#f2a65a',
    workshop: '#ef6f6c',
    study: '#56c1c9',
    office: '#8bd17c',
    living: '#f6d365',
  } as Record<RoomId, string>,
  plain: '#6b7391', // furniture that is not clickable
  outline: '#ffffff',
  // black jacket, dark trousers and a beard, as in Arij's own photos
  character: { top: '#2a2d38', legs: '#14161c', shoes: '#0c0d11', skin: '#c98f6b', hair: '#17141a' },
}
