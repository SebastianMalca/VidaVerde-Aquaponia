import { kpis } from '../data/aqualab'
import Icon from './Icons'

export default function StatGrid() {
  return (
    <div className="stat-grid">
      {kpis.map((kpi) => (
        <article className="stat-card" key={kpi.id}>
          <div className="stat-card__top">
            <span className={`stat-card__icon tone--${kpi.tone}`}>
              <Icon name={kpi.icon} size={19} />
            </span>
            <span className={`pill pill--${kpi.tone}`}>{kpi.status}</span>
          </div>

          <div className="stat-card__value">
            {kpi.value}
            {kpi.unit && <small>{kpi.unit}</small>}
          </div>

          <div className="stat-card__footer">
            <span className="stat-card__label">{kpi.label}</span>
            <span className="stat-card__delta">{kpi.delta}</span>
          </div>

          <p className="stat-card__hint">{kpi.hint}</p>
        </article>
      ))}
    </div>
  )
}
