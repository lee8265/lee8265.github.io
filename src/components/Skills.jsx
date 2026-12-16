import { skillGroups } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section className="section section--alt" id="skills">
      <div className="container">
        <SectionHead
          label="Skills"
          title="What I work with"
          sub="From Java back-ends on Apache Tomcat to React front-ends and Azure deployments."
        />

        <div className="skills-grid">
          {skillGroups.map((g) => (
            <div className="skill-card" key={g.title} data-reveal>
              <h3 className="skill-title">
                <span className="skill-icon" aria-hidden="true">
                  {g.icon}
                </span>
                {g.title}
              </h3>
              <div className="chips">
                {g.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
