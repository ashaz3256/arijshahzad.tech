import { lazy, Suspense } from 'react'
import { Hud } from './ui/Hud.tsx'

// The 3D bundle is the heavy part, so it loads after the page shell.
const World = lazy(() => import('./world/World.tsx'))

export default function App() {
  return (
    <>
      <Suspense fallback={<p className="loading">Loading the house…</p>}>
        <World />
      </Suspense>
      <Hud />
    </>
  )
}
