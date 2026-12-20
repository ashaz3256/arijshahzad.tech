import type { Section } from '../content/portfolio.ts'

/** The longer detail of an entry, one heading and list per section. */
export function Sections({ sections, as: H = 'h3' }: { sections?: Section[]; as?: 'h3' | 'h4' }) {
  if (!sections || sections.length === 0) return null
  return (
    <>
      {sections.map((s) => (
        <section key={s.heading} data-detail>
          <H>{s.heading}</H>
          <ul>
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
