// Draws one object from the house on a clear background, for scripts/shots.ts
// to photograph. Open /tools/shot.html?id=rc-car in `npm run dev` to see one.
// Not part of the built site.
import { createRoot } from 'react-dom/client'
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Bounds } from '@react-three/drei'
import { MODELS } from '../src/world/objects/index.ts'
import { theme } from '../src/world/theme.ts'

const q = new URLSearchParams(location.search)
const id = q.get('id') ?? 'rc-car'
const Model = MODELS[id]

// Objects that sit facing a wall in the house are turned to face the camera.
const TURN: Record<string, number> = { 'trading-desk': Math.PI, laptop: Math.PI, headset: Math.PI, whiteboard: Math.PI }

/** Once the picture has settled, hand it to scripts/shots.ts, which saves it. */
function Send() {
  const frames = useRef(0)
  useFrame(({ gl }) => {
    frames.current += 1
    if (frames.current !== 40 || !q.get('save')) return
    gl.domElement.toBlob((png) => {
      if (png) void fetch(`/__shot?name=${q.get('save')}`, { method: 'POST', body: png }).then(() => (document.title = 'saved'))
    })
  })
  return null
}

createRoot(document.getElementById('root')!).render(
  <Canvas orthographic shadows="percentage" dpr={1} camera={{ near: 0.1, far: 100, position: [10, 9, 10] }} gl={{ alpha: true, preserveDrawingBuffer: true }}>
    <Send />
    <hemisphereLight args={['#ffffff', theme.base, 1.3]} />
    <directionalLight position={[4, 10, 3]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} shadow-radius={5} />
    <Bounds fit clip margin={1.15}>
      <group rotation-y={TURN[id] ?? 0}>{Model && <Model />}</group>
    </Bounds>
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <shadowMaterial transparent opacity={0.22} />
    </mesh>
  </Canvas>,
)
