import { profile } from '../data/content'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__content">
          <p className="hero__location">{profile.location}</p>
          <h1 className="hero__name">{profile.name}</h1>
          <h2 className="hero__title gradient-text">{profile.title}</h2>
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__summary">{profile.summary}</p>
          <div className="hero__cta">
            <a href={`mailto:${profile.email}`} className="btn">
              Get in Touch
            </a>
            <a href="#projects" className="btn btn--secondary">
              View Projects
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: var(--space-2xl) 0;
        }

        .hero__content {
          max-width: 700px;
        }

        .hero__location {
          color: var(--color-text-muted);
          font-size: 0.875rem;
          margin-bottom: var(--space-sm);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .hero__name {
          font-size: clamp(2.5rem, 8vw, 4.5rem);
          margin-bottom: var(--space-xs);
        }

        .hero__title {
          font-size: clamp(1.5rem, 5vw, 2.5rem);
          margin-bottom: var(--space-lg);
        }

        .hero__tagline {
          font-size: 1.25rem;
          color: var(--color-text);
          margin-bottom: var(--space-md);
          font-style: italic;
        }

        .hero__summary {
          color: var(--color-text-muted);
          font-size: 1.1rem;
          margin-bottom: var(--space-lg);
          max-width: 600px;
        }

        .hero__cta {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
        }
      `}</style>
    </section>
  )
}
