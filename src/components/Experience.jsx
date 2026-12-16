import { timeline } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function Experience() {
  return (
    <section className="section section--alt" id="experience">
      <div className="container">
        <SectionHead label="Experience & Education" title="The journey so far" />

        <div className="timeline">
          {timeline.map((item) => (
            <article className="tl-item" key={item.title + item.org} data-reveal>
              <div className="tl-marker" aria-hidden="true">
                <span className={`tl-dot tl-dot--${item.type}`} />
              </div>
              <div className="tl-card">
                <div className="tl-meta">
                  <span className={`pill pill--${item.type}`}>
                    {item.type === 'work' ? '💼 Work' : '🎓 Education'}
                  </span>
                  <span className="tl-period mono">{item.period}</span>
                </div>
                <h3 className="tl-title">{item.title}</h3>
                <p className="tl-org">{item.org}</p>
                <ul className="tl-points">
                  {item.points.map((pt) => (
                    <li key={pt.slice(0, 30)}>{pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
