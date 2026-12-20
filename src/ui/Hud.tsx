import { useEffect } from 'react'
import type React from 'react'
import { ENTRIES, SITE } from '../content/portfolio.ts'
import { useWorld } from '../store.ts'
import { ROOMS } from '../world/layout.ts'
import { linkTo } from './route.ts'
import styles from './Hud.module.css'

export function Hud() {
  const rotate = useWorld((s) => s.rotate)
  const zoomBy = useWorld((s) => s.zoomBy)
  const goToRoom = useWorld((s) => s.goToRoom)
  const room = useWorld((s) => s.room)
  const interact = useWorld((s) => s.interact)
  const setHovered = useWorld((s) => s.setHovered)
  const visited = useWorld((s) => s.visited.length)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (useWorld.getState().openEntry) return
      if (e.key === 'q' || e.key === 'Q') rotate(-1)
      else if (e.key === 'e' || e.key === 'E') rotate(1)
      else if (e.key === '+' || e.key === '=') zoomBy(1.25)
      else if (e.key === '-') zoomBy(0.8)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [rotate, zoomBy])

  return (
    <div className={styles.hud}>
      <header className={styles.title}>
        <h1>{SITE.name}</h1>
        <p>{SITE.tagline}</p>
      </header>
      <div className={styles.top}>
        <a href="/quick" onClick={linkTo('/quick')}>
          Quick view
        </a>
        {__HAS_CV__ && (
          <a href="/cv.pdf" download>
            CV
          </a>
        )}
        <p className={styles.counter} aria-live="polite">
          Visited {visited} of {ENTRIES.length}
        </p>
      </div>
      <ul className={styles.objects} aria-label="Things in the house">
        {ENTRIES.map((e) => (
          <li key={e.id}>
            <button
              type="button"
              onFocus={() => setHovered(e.id)}
              onBlur={() => setHovered(null)}
              onClick={() => interact(e.id)}
            >
              Open: {e.title}
            </button>
          </li>
        ))}
      </ul>
      <div className={styles.controls} role="group" aria-label="Camera">
        <button type="button" onClick={() => rotate(-1)} aria-label="Rotate left">
          ⟲
        </button>
        <button type="button" onClick={() => rotate(1)} aria-label="Rotate right">
          ⟳
        </button>
        <button type="button" onClick={() => zoomBy(1.25)} aria-label="Zoom in">
          +
        </button>
        <button type="button" onClick={() => zoomBy(0.8)} aria-label="Zoom out">
          −
        </button>
      </div>
      <nav className={styles.rooms} aria-label="Rooms">
        {ROOMS.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => goToRoom(r.id)}
            style={{ '--room': `var(--room-${r.id})` } as React.CSSProperties}
            aria-current={room === r.id ? 'true' : undefined}
          >
            {r.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
