import { education } from '../data/content'

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <article className="card education__card">
          <h3 className="education__school">{education.school}</h3>
          <p className="education__degree">
            {education.degree} in {education.field}
          </p>
          <p className="education__period">{education.period}</p>
        </article>
      </div>

      <style>{`
        .education__card {
          max-width: 500px;
        }

        .education__school {
          font-size: 1.25rem;
          color: var(--color-text);
          margin-bottom: var(--space-xs);
        }

        .education__degree {
          color: var(--color-primary-light);
          font-size: 1rem;
          margin-bottom: var(--space-xs);
        }

        .education__period {
          color: var(--color-text-muted);
          font-size: 0.875rem;
        }
      `}</style>
    </section>
  )
}
