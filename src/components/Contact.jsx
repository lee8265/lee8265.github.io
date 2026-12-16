import { profile } from '../data.js'
import SectionHead from './SectionHead.jsx'

const channels = [
  { icon: '✉', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: '☎', label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: 'in', label: 'LinkedIn', value: 'siphelele-khumalo', href: profile.linkedin },
  { icon: '⌥', label: 'GitHub', value: 'lee8265', href: profile.github },
]

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHead
          label="Contact"
          title="Let's build something together"
          sub="Open to internships, junior developer roles and freelance projects. I usually reply within a day."
        />

        <div className="contact-cta" data-reveal>
          <a className="btn btn--big" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>

        <div className="contact-grid">
          {channels.map((c) => (
            <a className="contact-card" key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" data-reveal>
              <span className="contact-icon mono" aria-hidden="true">
                {c.icon}
              </span>
              <span className="contact-label">{c.label}</span>
              <span className="contact-value">{c.value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
