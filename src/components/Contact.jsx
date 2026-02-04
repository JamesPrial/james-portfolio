import { profile } from '../data/content'

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get in Touch</h2>

        <p className="contact__intro">
          Let's make something weird together.
        </p>

        <div className="contact__links">
          <a href={`mailto:${profile.email}`} className="contact__link">
            <span className="contact__icon">@</span>
            <span>{profile.email}</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact__link">
            <span className="contact__icon">in</span>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      <style>{`
        .contact {
          padding-bottom: var(--space-2xl);
        }

        .contact__intro {
          font-size: 1.25rem;
          color: var(--color-text);
          margin-bottom: var(--space-xl);
          font-style: italic;
        }

        .contact__links {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }

        @media (min-width: 768px) {
          .contact__links {
            flex-direction: row;
            gap: var(--space-xl);
          }
        }

        .contact__link {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          color: var(--color-text);
          font-size: 1.1rem;
          padding: var(--space-md) var(--space-lg);
          background-color: var(--color-bg-card);
          border-radius: var(--radius-lg);
          border: 1px solid var(--color-border);
          transition: all var(--transition-normal);
        }

        .contact__link:hover {
          border-color: var(--color-primary);
          transform: translateY(-2px);
          color: var(--color-primary-light);
        }

        .contact__icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          border-radius: var(--radius-md);
          font-weight: 700;
          font-size: 1rem;
          color: var(--color-text);
        }
      `}</style>
    </section>
  )
}
