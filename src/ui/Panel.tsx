import { useEffect, useRef } from 'react'
import type React from 'react'
import { entryById } from '../content/portfolio.ts'
import { useWorld } from '../store.ts'
import { MediaList } from './MediaList.tsx'
import { Sections } from './Sections.tsx'
import styles from './Panel.module.css'

/** The entry panel. Plain HTML, so screen readers and search engines can read it. */
export function Panel() {
  const id = useWorld((s) => s.openEntry)
  const close = useWorld((s) => s.closeEntry)
  const entry = id ? entryById(id) : undefined
  const closeBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!entry) return
    const before = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      before?.focus?.()
    }
  }, [entry, close])

  if (!entry) return null

  return (
    <div className={styles.backdrop} onClick={close}>
      <aside
        className={styles.panel}
        style={{ '--room': `var(--room-${entry.room})` } as React.CSSProperties}
        role="dialog"
        aria-modal="true"
        aria-labelledby="panel-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeBtn} type="button" className={styles.close} onClick={close} aria-label="Close">
          ×
        </button>
        <h2 id="panel-title">{entry.title}</h2>
        {entry.subtitle && <p className={styles.subtitle}>{entry.subtitle}</p>}
        <p className={styles.summary}>{entry.summary}</p>
        <MediaList media={entry.media} />
        {entry.bullets.length > 0 && (
          <ul className={styles.bullets}>
            {entry.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        <div className={styles.detail}>
          <Sections sections={entry.sections} />
        </div>
        {entry.tags.length > 0 && (
          <ul className={styles.tags} aria-label="Tech">
            {entry.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        {entry.links.length > 0 && (
          <ul className={styles.links}>
            {entry.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target={l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  )
}
