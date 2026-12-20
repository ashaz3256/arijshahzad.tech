import type { Section } from '../content/portfolio.ts'

/** The longer detail of an entry: each section is a paragraph, a list, or both. */
export function Sections({ sections, as: H = 'h3' }: { sections?: Section[]; as?: 'h3' | 'h4' }) {
  if (!sections || sections.length === 0) return null
  return (
    <>
      {sections.map((s, i) => (
        <section key={s.heading ?? i} data-detail>
          {s.heading && <H>{s.heading}</H>}
          {s.text && <p>{s.text}</p>}
          {s.points && s.points.length > 0 && (
            <ul>
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  )
}
