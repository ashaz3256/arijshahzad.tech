import { ENTRIES, SECTIONS, SITE } from '../content/portfolio.ts'
import { linkTo } from './route.ts'
import { MediaList } from './MediaList.tsx'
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
          <p>{SITE.tagline}</p>
          <div className={styles.actions}>
            {has3d ? (
              <a href="/" onClick={linkTo('/')} className={styles.primary}>
                Explore the 3D house
              </a>
            ) : (
              <p className={styles.note}>The 3D house needs WebGL, which this browser does not have. Everything is on this page.</p>
            )}
            {__HAS_CV__ && (
              <a href="/cv.pdf" download className={styles.secondary}>
                Download CV
              </a>
            )}
          </div>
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
