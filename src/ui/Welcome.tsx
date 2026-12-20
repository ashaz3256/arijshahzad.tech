import { useState } from 'react'
import { SITE } from '../content/portfolio.ts'
import { useWorld } from '../store.ts'
import { linkTo } from './route.ts'
import styles from './Welcome.module.css'

const KEY = 'welcomed'

function seen() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/** A short card shown once per visit, so someone in a hurry sees the one-page version first. */
export function Welcome() {
  const [open, setOpen] = useState(() => !seen())
  const started = useWorld((s) => s.visited.length > 0 || s.openEntry !== null)

  const close = () => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      // private browsing: the card just shows again next time
    }
    setOpen(false)
  }

  if (!open || started) return null

  return (
    <aside className={styles.card} aria-label="Welcome">
      <p>{SITE.welcome}</p>
      <div className={styles.actions}>
        <a href="/quick" onClick={linkTo('/quick')} className={styles.primary}>
          Read it on one page
        </a>
        {__HAS_CV__ && (
          <a href="/cv.pdf" download className={styles.secondary}>
            CV
          </a>
        )}
        <button type="button" onClick={close} className={styles.secondary}>
          Explore
        </button>
      </div>
    </aside>
  )
}
