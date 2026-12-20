import { ENTRIES, entryById, HIGHLIGHTS, SECTIONS, SITE } from '../content/portfolio.ts'
import { linkTo } from './route.ts'
import { MediaList } from './MediaList.tsx'
import { Sections } from './Sections.tsx'
import styles from './QuickView.module.css'

/**
 * The plain 2D page: every entry from the content file, as normal HTML.
 * It is also written into the page at build time, so it works without
 * JavaScript and search engines can read it.
 */
export function QuickView({ has3d = true }: { has3d?: boolean }) {
  return (
    <div className={styles.page}>
      <main className={styles.inner}>
        <header className={styles.header}>
          <h1>{SITE.name}</h1>
          <p>{SITE.pitch}</p>
          {SITE.lookingFor && <p className={styles.looking}>{SITE.lookingFor}</p>}
          <div className={styles.actions}>
            {has3d ? (
              <a href="/" onClick={linkTo('/')} className={styles.primary}>
                Explore the 3D house
              </a>
            ) : (
              <p className={styles.note}>The 3D house needs WebGL, which this browser does not have. Everything is on this page.</p>
            )}
            {__HAS_CV__ && (
              <a href="/cv.pdf" download className={has3d ? styles.secondary : styles.primary}>
                Download CV
              </a>
            )}
            {(entryById('contact')?.links ?? [])
              .filter((l) => l.href !== '/cv.pdf')
              .map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className={styles.secondary}
                  target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  {l.label}
                </a>
              ))}
          </div>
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
        </header>

        {SECTIONS.map((section) => (
          <section key={section.room} className={styles.section}>
            <h2>{section.title}</h2>
            {ENTRIES.filter((e) => e.room === section.room).map((e) => (
              <article key={e.id} id={e.id} className={styles.card}>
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
                {e.tags.length > 0 && (
                  <ul className={styles.tags}>
                    {e.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                {e.links.length > 0 && (
                  <ul className={styles.links}>
                    {e.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} target={l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </section>
        ))}
      </main>
    </div>
  )
}
