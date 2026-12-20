// Shared between the camera rig and floor taps, so the end of a pinch is not read as a tap.
let lastPinch = 0

export const notePinch = () => {
  lastPinch = performance.now()
}

export const pinchedRecently = () => performance.now() - lastPinch < 350

/** True when the visitor has asked their device for less motion. */
export const REDUCED_MOTION =
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
