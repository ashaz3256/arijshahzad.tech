import type { Media } from '../content/portfolio.ts'
import styles from './MediaList.module.css'

/** Pictures, diagrams and videos for one entry. Used by the panel and the Quick view. */
export function MediaList({ media }: { media?: Media[] }) {
  if (!media || media.length === 0) return null
  return (
    <div className={styles.list}>
      {media.map((m) => (
        <figure key={m.kind === 'youtube' ? m.id : m.src} className={styles.item}>
          {m.kind === 'image' && <img src={m.src} alt={m.alt} loading="lazy" />}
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
    </div>
  )
}
