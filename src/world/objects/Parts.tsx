import { useLayoutEffect, useRef } from 'react'
import { Color, Object3D, type InstancedMesh } from 'three'

/**
 * One piece of a model: a box or cylinder at position `p`, scaled to size `s`
 * (for cylinders: diameter, height, diameter), in colour `c`, with an
 * optional rotation `r` in radians.
 */
export type Part = {
  p: [number, number, number]
  s: [number, number, number]
  c: string
  r?: [number, number, number]
}

const dummy = new Object3D()
const colour = new Color()
const noRaycast = () => null

/**
 * Draws a whole list of parts as one instanced mesh, so a model costs one
 * draw call per shape however many pieces it has. `glow` parts ignore the
 * lights (screens, indicator lamps). Clicks are handled by Interactable's
 * hit box, so these meshes are skipped by the raycaster.
 */
export function Parts({ items, shape = 'box', glow }: { items: Part[]; shape?: 'box' | 'cyl'; glow?: boolean }) {
  const ref = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    items.forEach((it, i) => {
      dummy.position.set(...it.p)
      dummy.scale.set(...it.s)
      dummy.rotation.set(...(it.r ?? [0, 0, 0]))
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
      m.setColorAt(i, colour.set(it.c))
    })
    m.instanceMatrix.needsUpdate = true
    if (m.instanceColor) m.instanceColor.needsUpdate = true
    m.computeBoundingSphere()
  }, [items])

  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, items.length]}
      castShadow={!glow}
      receiveShadow={!glow}
      raycast={noRaycast}
    >
      {shape === 'box' ? <boxGeometry /> : <cylinderGeometry args={[0.5, 0.5, 1, 16]} />}
      {glow ? <meshBasicMaterial toneMapped={false} /> : <meshStandardMaterial />}
    </instancedMesh>
  )
}

// shared colours for materials that are not room accents
export const WOOD = '#8a6950'
export const WOOD_DARK = '#5f4838'
export const METAL = '#9aa3bf'
export const DARK = '#161a28'
export const WHITE = '#eef1f8'
