import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Media } from '../content/portfolio.ts'
import styles from './MediaList.module.css'

type Picture = Extract<Media, { kind: 'image' }>

/** Pictures, diagrams and videos for one entry. Used by the panel and the Quick view. */
export function MediaList({ media }: { media?: Media[] }) {
  const [big, setBig] = useState<Picture | null>(null)

  useEffect(() => {
    if (!big) return
    // Capture phase, and stop there, so Escape closes the picture and not the panel behind it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopImmediatePropagation()
      setBig(null)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [big])

  if (!media || media.length === 0) return null
  return (
    <div className={styles.list}>
      {media.map((m) => (
        <figure key={m.kind === 'youtube' ? m.id : m.src} className={styles.item}>
          {m.kind === 'image' && (
            <button type="button" className={styles.zoom} onClick={() => setBig(m)} aria-label={`Enlarge: ${m.alt}`}>
              <img src={m.src} alt={m.alt} loading="lazy" className={m.whole ? styles.whole : undefined} />
            </button>
          )}
          {m.kind === 'video' && (
            // preload="none": nothing downloads until the visitor presses play
            <video src={m.src} poster={m.poster} controls playsInline preload={m.poster ? 'none' : 'metadata'} />
          )}
          {m.kind === 'youtube' && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${m.id}`}
              title={m.title}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
          {m.caption && <figcaption>{m.caption}</figcaption>}
        </figure>
      ))}
      {big &&
        createPortal(
          <button
            type="button"
            className={styles.lightbox}
            autoFocus
            aria-label="Close enlarged picture"
            onClick={(e) => {
              e.stopPropagation()
              setBig(null)
            }}
          >
            <img src={big.src} alt={big.alt} />
          </button>,
          document.body,
        )}
    </div>
  )
}
