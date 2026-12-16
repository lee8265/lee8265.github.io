export default function SectionHead({ label, title, sub }) {
  return (
    <div className="section-head" data-reveal>
      <span className="section-label mono">{'// ' + label}</span>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
      <span className="section-line" aria-hidden="true" />
    </div>
  )
}
