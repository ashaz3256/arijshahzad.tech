import { entryById, SECTIONS } from '../content/portfolio.ts'
import { FURNITURE, GRID_D, GRID_W, ROOMS, WALLS } from '../world/layout.ts'
import { theme } from '../world/theme.ts'
import styles from './FloorPlan.module.css'

/**
 * The house seen from above, drawn from the same layout data as the 3D view.
 * It is the menu of the Quick view: a room jumps to its section, and a dark
 * square (an object in the house) jumps to its entry.
 */
export function FloorPlan() {
  return (
    <nav aria-label="Sections, as a plan of the house" className={styles.plan}>
      <svg viewBox={`-0.2 -0.2 ${GRID_W + 0.4} ${GRID_D + 0.4}`} role="img" aria-label="Plan of the house">
        {ROOMS.map((r) => {
          const title = SECTIONS.find((s) => s.room === r.id)?.title ?? r.label
          return (
            <a key={r.id} href={`#room-${r.id}`} aria-label={`${title} (${r.label})`}>
              <rect x={r.x} y={r.z} width={r.w} height={r.d} fill={theme.furniture[r.id]} />
              <text x={r.x + r.w / 2} y={r.z + r.d / 2} className={styles.room}>
                {r.label}
              </text>
              <text x={r.x + r.w / 2} y={r.z + r.d / 2 + 0.75} className={styles.what}>
                {title}
              </text>
            </a>
          )
        })}
        {WALLS.map((w, i) => (
          <line
            key={i}
            x1={w.x}
            y1={w.z}
            x2={w.dir === 'x' ? w.x + w.len : w.x}
            y2={w.dir === 'z' ? w.z + w.len : w.z}
            className={styles.wall}
          />
        ))}
        {FURNITURE.filter((f) => f.entry).map((f) => (
          <a key={f.id} href={`#${f.entry}`}>
            <title>{entryById(f.entry!)?.title}</title>
            <rect x={f.x + 0.14} y={f.z + 0.14} width={f.w - 0.28} height={f.d - 0.28} rx={0.08} className={styles.object} />
          </a>
        ))}
      </svg>
    </nav>
  )
}
