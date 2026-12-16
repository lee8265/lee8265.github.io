import { profile, terminalLines } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow hero-glow--violet" aria-hidden="true" />
      <div className="hero-glow hero-glow--cyan" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy" data-reveal>
          <span className="badge">
            <span className="badge-dot" /> {profile.badge}
          </span>

          <p className="hero-hi">Hi, I&apos;m</p>
          <h1 className="hero-name">
            Siphelele <span className="grad">Khumalo</span>
          </h1>

          <p className="hero-role">
            <span className="mono">{'// '}</span>
            {profile.role} · Emalahleni, South Africa
          </p>

          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-cta">
            <a className="btn" href="#projects">
              View my work
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get in touch
            </a>
            <a className="btn btn--ghost" href={profile.cv}>
              ↓ CV
            </a>
          </div>
        </div>

        <div className="hero-visual" data-reveal>
          <div className="terminal">
            <div className="terminal-bar">
              <span className="dot dot--r" />
              <span className="dot dot--y" />
              <span className="dot dot--g" />
              <span className="terminal-title">siphelele — zsh</span>
            </div>
            <div className="terminal-body mono">
              {terminalLines.map((line, i) => (
                <div key={line.cmd} className="term-line" style={{ animationDelay: `${0.3 + i * 0.35}s` }}>
                  <span className="term-prompt">➜ ~ {line.cmd}</span>
                  <br />
                  <span className="term-out">{line.out}</span>
                </div>
              ))}
              <span className="term-cursor" aria-hidden="true">
                ▍
              </span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-hint mono" aria-label="Scroll to about section">
        scroll ↓
      </a>
    </section>
  )
}
