import { experience } from '../data/content'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience__list">
          {experience.map((job, index) => (
            <article key={index} className="card experience__card">
              <div className="experience__header">
                <h3 className="experience__title">{job.title}</h3>
                {job.company && (
                  <span className="experience__company">{job.company}</span>
                )}
              </div>
              <p className="experience__period">{job.period}</p>
              <p className="experience__description">{job.description}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .experience__list {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .experience__card {
          position: relative;
        }

        .experience__card::before {
          content: '';
          position: absolute;
          left: -24px;
          top: 0;
          bottom: 0;
          width: 3px;
          background: linear-gradient(180deg, var(--color-primary), var(--color-secondary));
          border-radius: var(--radius-full);
          opacity: 0;
          transition: opacity var(--transition-normal);
        }

        .experience__card:hover::before {
          opacity: 1;
        }

        .experience__header {
          display: flex;
          align-items: baseline;
          gap: var(--space-sm);
          flex-wrap: wrap;
          margin-bottom: var(--space-xs);
        }

        .experience__title {
          font-size: 1.25rem;
          color: var(--color-text);
        }

        .experience__company {
          color: var(--color-secondary);
          font-size: 1rem;
        }

        .experience__period {
          color: var(--color-text-muted);
          font-size: 0.875rem;
          margin-bottom: var(--space-sm);
        }

        .experience__description {
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        @media (min-width: 768px) {
          .experience__card {
            margin-left: 24px;
          }
        }
      `}</style>
    </section>
  )
}
