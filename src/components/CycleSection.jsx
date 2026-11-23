import Icon from './Icons'
import SectionHead from './SectionHead'

const steps = [
  {
    icon: 'fish',
    title: 'Los peces nutren',
    text: 'La tilapia convierte el alimento en amonio, el primer eslabón del ciclo.',
  },
  {
    icon: 'activity',
    title: 'Las bacterias transforman',
    text: 'El biofiltro transforma el amonio en nitrato, alimento disponible para las plantas.',
  },
  {
    icon: 'sprout',
    title: 'Las plantas filtran',
    text: 'La lechuga absorbe los nutrientes y devuelve agua limpia al estanque.',
  },
]

export default function CycleSection() {
  return (
    <section className="section" id="ciclo">
      <SectionHead
        eyebrow="El ciclo"
        title="Tres aliados, un mismo sistema"
        description="La acuaponía une acuicultura e hidroponía en un circuito cerrado. Nada se desperdicia: cada organismo alimenta al siguiente."
      />

      <div className="cycle-grid">
        {steps.map((step, index) => (
          <article className="cycle-card" key={step.title}>
            <span className="cycle-card__num">0{index + 1}</span>
            <span className="cycle-card__icon">
              <Icon name={step.icon} size={22} />
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
