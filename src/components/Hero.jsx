import { useId } from 'react'
import { kpis, latestReading, series, summary } from '../data/aqualab'
import Icon from './Icons'

const kpiById = Object.fromEntries(kpis.map((item) => [item.id, item]))

function Sparkline({ values }) {
  const gradientId = `spark-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const width = 320
  const height = 84
  const padX = 6
  const padY = 10
  const min = Math.min(...values) - 0.4
  const max = Math.max(...values) + 0.4
  const span = max - min || 1

  const points = values.map((value, index) => {
    const x = padX + (index / (values.length - 1)) * (width - padX * 2)
    const y = height - padY - ((value - min) / span) * (height - padY * 2)
    return [Number(x.toFixed(1)), Number(y.toFixed(1))]
  })

  const line = points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x},${y}`).join(' ')
  const area = `${line} L${width - padX},${height} L${padX},${height} Z`
  const [lastX, lastY] = points[points.length - 1]

  return (
    <svg
      className="sparkline"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Temperatura del aire durante la última sesión registrada"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4f9e91" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#4f9e91" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        fill="none"
        stroke="#4f9e91"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lastX} cy={lastY} r="4" fill="#4f9e91" stroke="#fbfaf6" strokeWidth="2" />
    </svg>
  )
}

export default function Hero() {
  const temperatures = series.map((reading) => reading.temp).filter(Number.isFinite)
  const middle = series[Math.floor(series.length / 2)]
  const last = series[series.length - 1]

  return (
    <section className="hero" id="inicio">
      <div className="hero__copy">
        <span className="eyebrow">
          <span className="pulse" />
          Sistema monitoreado · datos reales de AquaLab
        </span>

        <h1>
          Cultivamos agua,
          <br />
          <em>cosechamos vida.</em>
        </h1>

        <p className="hero__lead">
          VidaVerde conecta peces, bacterias y plantas en un mismo ciclo. Aquí puedes explorar
          las lecturas reales que registró el sistema AquaLab: pH, temperatura, nutrientes,
          humedad y nivel de agua.
        </p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#datos">
            Explorar los datos
            <Icon name="arrowRight" size={17} />
          </a>
          <a className="btn btn--pill-brand" href="#acuaponeria">
            <Icon name="fish" size={16} />
            Acuaponería
          </a>
          <a className="btn btn--ghost" href="#video">
            <Icon name="play" size={14} />
            Ver el video
          </a>
        </div>

        <dl className="hero__meta">
          <div>
            <dt>Lecturas válidas</dt>
            <dd>{summary.readings.toLocaleString('es-MX')}</dd>
          </div>
          <div>
            <dt>Variables medidas</dt>
            <dd>{summary.variables}</dd>
          </div>
          <div>
            <dt>Histórico</dt>
            <dd>{summary.historyHours} h</dd>
          </div>
        </dl>
      </div>

      <div className="hero__visual">
        <div className="hero-art">
          <img
            src="/assets/Environment-bro.svg"
            alt="Ilustración del ecosistema sustentable VidaVerde"
            className="hero-art__img"
          />
          <a
            href="https://storyset.com/nature"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-art__attribution"
          >
            Nature illustrations by Storyset
          </a>
        </div>

        <aside className="hero-panel" aria-label="Resumen de la última lectura">
          <div className="hero-panel__head">
            <span className="hero-panel__status">
              <span className="status-dot" />
              Sistema monitoreado
            </span>
            <span className="hero-panel__time">
              <Icon name="clock" size={13} />
              {summary.latestLabel}
            </span>
          </div>

          <div className="hero-panel__chart">
            <div className="hero-panel__chart-head">
              <span>Temperatura del aire</span>
              <strong>
                {latestReading.temp.toFixed(1)} <small>°C</small>
              </strong>
            </div>
            <Sparkline values={temperatures} />
            <div className="hero-panel__axis">
              <span>{series[0]?.label}</span>
              <span>{middle?.label}</span>
              <span>{last?.label}</span>
            </div>
          </div>

          <ul className="hero-panel__rows">
            <li>
              <span>pH</span>
              <strong>{latestReading.ph.toFixed(2)}</strong>
              <span className={`pill pill--${kpiById.ph.tone}`}>{kpiById.ph.status}</span>
            </li>
            <li>
              <span>TDS</span>
              <strong>
                {latestReading.tds.toFixed(0)} <small>ppm</small>
              </strong>
              <span className={`pill pill--${kpiById.tds.tone}`}>{kpiById.tds.status}</span>
            </li>
            <li>
              <span>Humedad</span>
              <strong>
                {latestReading.humidity.toFixed(0)} <small>%</small>
              </strong>
              <span className={`pill pill--${kpiById.humidity.tone}`}>
                {kpiById.humidity.status}
              </span>
            </li>
          </ul>

          <p className="hero-panel__note">
            Relé activo {summary.relay.activePct} % del tiempo · {summary.sessions} sesiones
            registradas
          </p>
        </aside>
      </div>
    </section>
  )
}
