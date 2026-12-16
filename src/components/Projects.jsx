import { featuredProject, projects } from '../data.js'
import SectionHead from './SectionHead.jsx'

function StatusPill({ children }) {
  return <span className="pill pill--status">{children}</span>
}

function UnistayMock() {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-bar">
        <span className="dot dot--r" />
        <span className="dot dot--y" />
        <span className="dot dot--g" />
        <span className="mock-url mono">unistay.co.za</span>
      </div>
      <div className="mock-body">
        <div className="mock-search">
          <span className="mock-search-icon">⌕</span>
          <span>Search near TUT, UJ, Wits…</span>
          <span className="mock-search-btn">Search</span>
        </div>
        <div className="mock-cards">
          <div className="mock-card">
            <div className="mock-img mock-img--a" />
            <div className="mock-line w80" />
            <div className="mock-line w50" />
            <div className="mock-price">R3&nbsp;200<span>/mo</span></div>
          </div>
          <div className="mock-card">
            <div className="mock-img mock-img--b" />
            <div className="mock-line w70" />
            <div className="mock-line w40" />
            <div className="mock-price">R2&nbsp;750<span>/mo</span></div>
          </div>
          <div className="mock-card">
            <div className="mock-img mock-img--c" />
            <div className="mock-line w60" />
            <div className="mock-line w45" />
            <div className="mock-price">R4&nbsp;100<span>/mo</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHead
          label="Projects"
          title="Things I've built"
          sub="One I'm building right now, one I ship at work, and two that taught me the stack."
        />

        {/* ── Featured: Unistay ─────────────────────────────────── */}
        <div className="featured" data-reveal>
          <div className="featured-copy">
            <div className="featured-top">
              <span className="pill pill--featured">★ Featured</span>
              <StatusPill>🚧 {featuredProject.status}</StatusPill>
            </div>
            <h3 className="featured-title">{featuredProject.title}</h3>
            <p className="featured-tagline grad">{featuredProject.tagline}</p>
            <p className="featured-desc">{featuredProject.description}</p>

            <ul className="featured-list">
              {featuredProject.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <div className="chips">
              {featuredProject.tech.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>

            <div className="featured-links">
              <span className="coming-soon mono">live demo coming soon →</span>
            </div>
          </div>
          <div className="featured-visual">
            <UnistayMock />
          </div>
        </div>

        {/* ── Other projects ────────────────────────────────────── */}
        <div className="projects-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.title} data-reveal>
              <div className="project-head">
                <span className="project-index mono">0{projects.indexOf(p) + 1}</span>
                <div className="chips">
                  {p.tech.slice(0, 3).map((t) => (
                    <span className="chip chip--mini" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="project-title">{p.title}</h3>
              <p className="project-subtitle">{p.subtitle}</p>
              <p className="project-desc">{p.description}</p>

              <ul className="project-list">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="chips chips--all">
                {p.tech.map((t) => (
                  <span className="chip chip--mini" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
