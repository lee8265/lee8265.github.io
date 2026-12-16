import { about } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead label="About me" title="A bit about me" />

        <div className="about-grid">
          <div className="about-text" data-reveal>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="about-fun">{about.fun}</p>

            <div className="about-stats">
              {about.stats.map((s) => (
                <div className="stat" key={s.l}>
                  <span className="stat-n grad">{s.n}</span>
                  <span className="stat-l">{s.l}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-facts" data-reveal>
            {about.facts.map((f) => (
              <div className="fact" key={f.k}>
                <span className="fact-k mono">{f.k}</span>
                <span className="fact-v">{f.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
