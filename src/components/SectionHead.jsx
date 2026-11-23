export default function SectionHead({ eyebrow, title, description }) {
  return (
    <header className="section__head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="section__title">{title}</h2>
      </div>
      {description && <p className="section__desc">{description}</p>}
    </header>
  )
}
