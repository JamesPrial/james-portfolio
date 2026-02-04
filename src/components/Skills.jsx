import { skills } from '../data/content'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>

        <div className="skills__grid">
          <div className="skills__category">
            <h3 className="skills__category-title">Tech</h3>
            <div className="skills__tags">
              {skills.tech.map((skill, index) => (
                <span key={index} className="tag tag--tech">{skill}</span>
              ))}
            </div>
          </div>

          <div className="skills__category">
            <h3 className="skills__category-title">Canine Sciences</h3>
            <div className="skills__tags">
              {skills.canine.map((skill, index) => (
                <span key={index} className="tag tag--fun">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .skills__grid {
          display: grid;
          gap: var(--space-xl);
        }

        @media (min-width: 768px) {
          .skills__grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .skills__category-title {
          font-size: 1rem;
          color: var(--color-text-muted);
          margin-bottom: var(--space-md);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .skills__tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-sm);
        }
      `}</style>
    </section>
  )
}
