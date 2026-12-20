import { lazy, Suspense } from 'react'
import { Hud } from './ui/Hud.tsx'
import { Panel } from './ui/Panel.tsx'
import { theme } from './world/theme.ts'

const root = document.documentElement.style
root.setProperty('--bg', theme.bg)
root.setProperty('--ink', theme.ink)
root.setProperty('--button', theme.button)
root.setProperty('--accent', theme.accent)

// The 3D bundle is the heavy part, so it loads after the page shell.
const World = lazy(() => import('./world/World.tsx'))

export default function App() {
  return (
    <>
      <Suspense fallback={<p className="loading">Loading the house…</p>}>
        <World />
      </Suspense>
      <Hud />
      <Panel />
    </>
  )
}
