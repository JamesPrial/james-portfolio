import Hero from './components/Hero'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  return (
    <main>
      <Hero />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <Contact />

      <footer className="footer">
        <div className="container">
          <p>Built with questionable AI assistance.</p>
        </div>
      </footer>

      <style>{`
        .footer {
          padding: var(--space-lg) 0;
          border-top: 1px solid var(--color-border);
          text-align: center;
        }

        .footer p {
          color: var(--color-text-muted);
          font-size: 0.875rem;
          font-style: italic;
        }
      `}</style>
    </main>
  )
}
