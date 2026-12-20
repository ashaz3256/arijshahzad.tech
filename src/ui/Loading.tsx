import { SITE } from '../content/portfolio.ts'
import { linkTo } from './route.ts'

/**
 * Shown while the 3D code downloads. The same markup is written into the
 * page at build time (see scripts/prerender.mjs), so it appears at once.
 * Its styles are in index.html for the same reason.
 */
export function Loading() {
  return (
    <div className="boot" role="status">
      <p className="boot-name">{SITE.name}</p>
      <div className="boot-bar" aria-hidden="true" />
      <p className="boot-text">Loading the house…</p>
      <a href="/quick" onClick={linkTo('/quick')}>
        Skip to Quick view
      </a>
    </div>
  )
}
