import { projects } from '../data/content'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <article key={index} className="card projects__card">
              <h3 className="projects__title">{project.title}</h3>
              <p className="projects__description">{project.description}</p>

              {project.tags.length > 0 && (
                <div className="projects__tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">{tag}</span>
                  ))}
                </div>
              )}

              {(project.link || project.github) && (
                <div className="projects__links">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn">
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="projects__note">
          More projects in the works. The AI is still generating them.
        </p>
      </div>

      <style>{`
        .projects__grid {
          display: grid;
          gap: var(--space-lg);
        }

        @media (min-width: 768px) {
          .projects__grid {
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          }
        }

        .projects__card {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        .projects__title {
          font-size: 1.25rem;
          color: var(--color-text);
        }

        .projects__description {
          color: var(--color-text-muted);
          flex-grow: 1;
        }

        .projects__tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-xs);
        }

        .projects__links {
          display: flex;
          gap: var(--space-sm);
          flex-wrap: wrap;
        }

        .projects__note {
          text-align: center;
          color: var(--color-text-muted);
          font-style: italic;
          margin-top: var(--space-xl);
        }
      `}</style>
    </section>
  )
}
