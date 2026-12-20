import type React from 'react'
import { ENTRIES, entryById, HIGHLIGHTS, SECTIONS, SITE } from '../content/portfolio.ts'
import { theme } from '../world/theme.ts'
import { linkTo } from './route.ts'
import { FloorPlan } from './FloorPlan.tsx'
import { MediaList } from './MediaList.tsx'
import { Sections } from './Sections.tsx'
import styles from './QuickView.module.css'

const external = (href: string) => (href.startsWith('mailto:') || href.startsWith('/') ? undefined : '_blank')

/**
 * The plain 2D page: every entry from the content file, set like a document.
 * It is also written into the page at build time, so it works without
 * JavaScript and search engines can read it.
 */
export function QuickView({ has3d = true }: { has3d?: boolean }) {
  const contact = (entryById('contact')?.links ?? []).filter((l) => l.href !== '/cv.pdf')
  return (
    <div className={styles.page}>
      <main className={styles.inner}>
        <header className={styles.header}>
          <h1>{SITE.name}</h1>
          <p className={styles.pitch}>{SITE.pitch}</p>
          {SITE.lookingFor && <p className={styles.looking}>{SITE.lookingFor}</p>}
          <p className={styles.contact}>
            {__HAS_CV__ && (
              <a href="/cv.pdf" download>
                Download CV
              </a>
            )}
            {contact.map((l) => (
              <a key={l.href} href={l.href} target={external(l.href)} rel="noreferrer">
                {l.label}
              </a>
            ))}
          </p>
          {has3d ? (
            <a href="/" onClick={linkTo('/')} className={styles.house}>
              Walk round the 3D house
            </a>
          ) : (
            <p className={styles.note}>The 3D house needs WebGL, which this browser does not have. Everything is on this page.</p>
          )}
          <ul className={styles.glance} aria-label="At a glance">
            {HIGHLIGHTS.map((h) => (
              <li key={h.entry}>
                <a href={`#${h.entry}`}>
                  <strong>{h.value}</strong>
                  <span>{h.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <FloorPlan />
        </header>

        {SECTIONS.map((section) => (
          <section
            key={section.room}
            id={`room-${section.room}`}
            className={styles.section}
            style={{ '--room': theme.furniture[section.room] } as React.CSSProperties}
          >
            <h2>{section.title}</h2>
            {ENTRIES.filter((e) => e.room === section.room).map((e) => (
              <article key={e.id} id={e.id} className={styles.entry}>
                {/* the object that opens this entry in the house */}
                <img className={styles.object} src={`/objects/${e.id}.png`} alt="" width={300} height={300} loading="lazy" />
                <h3>{e.title}</h3>
                {e.subtitle && <p className={styles.subtitle}>{e.subtitle}</p>}
                <p className={styles.summary}>{e.summary}</p>
                <MediaList media={e.media} />
                {e.bullets.length > 0 && (
                  <ul className={styles.bullets}>
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {e.sections && e.sections.length > 0 && (
                  <details className={styles.more}>
                    <summary>More detail</summary>
                    <Sections sections={e.sections} as="h4" />
                  </details>
                )}
                {e.tags.length > 0 && <p className={styles.tags}>{e.tags.join(' · ')}</p>}
                {e.links.length > 0 && (
                  <p className={styles.links}>
                    {e.links.map((l) => (
                      <a key={l.href} href={l.href} target={external(l.href)} rel="noreferrer">
                        {l.label}
                      </a>
                    ))}
                  </p>
                )}
              </article>
            ))}
          </section>
        ))}
      </main>
    </div>
  )
}
