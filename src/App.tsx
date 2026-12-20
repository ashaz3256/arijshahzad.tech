import { lazy, Suspense, useEffect, useState } from 'react'
import { SITE } from './content/portfolio.ts'
import { ErrorBoundary } from './ui/ErrorBoundary.tsx'
import { Hud } from './ui/Hud.tsx'
import { Loading } from './ui/Loading.tsx'
import { Panel } from './ui/Panel.tsx'
import { QuickView } from './ui/QuickView.tsx'
import { Welcome } from './ui/Welcome.tsx'
import { isQuick, usePath } from './ui/route.ts'
import { theme } from './world/theme.ts'

const root = document.documentElement.style
root.setProperty('--bg', theme.bg)
root.setProperty('--ink', theme.ink)
root.setProperty('--button', theme.button)
root.setProperty('--accent', theme.accent)
for (const [room, colour] of Object.entries(theme.furniture)) root.setProperty(`--room-${room}`, colour)

// The 3D bundle is the heavy part, so it loads after the page shell.
const World = lazy(() => import('./world/World.tsx'))

function hasWebGL() {
  // add ?no3d to the address to test the fallback
  if (new URLSearchParams(window.location.search).has('no3d')) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

const WEBGL = hasWebGL()

export default function App() {
  const path = usePath()
  const [crashed, setCrashed] = useState(false)
  const can3d = WEBGL && !crashed
  const quick = isQuick(path) || !can3d

  useEffect(() => {
    document.title = isQuick(path) ? `${SITE.name}: Quick view` : SITE.name
  }, [path])

  if (quick) return <QuickView has3d={can3d} />

  return (
    <ErrorBoundary onError={() => setCrashed(true)}>
      <Suspense fallback={<Loading />}>
        <World />
        <Hud />
        <Welcome />
        <Panel />
      </Suspense>
    </ErrorBoundary>
  )
}
