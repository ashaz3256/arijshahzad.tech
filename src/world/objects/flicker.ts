/** A steady 0 to 1 number that changes `rate` times a second, different for each `seed`. */
export const flicker = (t: number, seed: number, rate = 1) => {
  const n = Math.sin((Math.floor(t * rate) + seed * 7.13) * 12.9898) * 43758.5453
  return n - Math.floor(n)
}
