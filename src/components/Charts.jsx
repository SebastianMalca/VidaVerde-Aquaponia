import {
  Area,
  AreaChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { series, summary } from '../data/aqualab'

const COLORS = {
  forest: '#24513a',
  leaf: '#5b8f63',
  sage: '#9dbf9a',
  aqua: '#4f9e91',
  grid: '#e5e0d3',
  axis: '#6b7c70',
}

const axisProps = {
  tickLine: false,
  axisLine: false,
  tick: { fill: COLORS.axis, fontSize: 11 },
  tickMargin: 8,
}

const legendProps = {
  iconType: 'circle',
  iconSize: 8,
  wrapperStyle: { paddingTop: 10, fontSize: 12 },
}

const units = {
  temp: ' °C',
  humidity: ' %',
  ph: '',
  tds: ' ppm',
  distance: ' cm',
}

const decimals = {
  ph: 2,
  temp: 1,
  humidity: 0,
  tds: 0,
  distance: 0,
}

const wideTickInterval = Math.max(0, Math.ceil(series.length / 8) - 1)
const compactTickInterval = Math.max(0, Math.ceil(series.length / 5) - 1)

function formatValue(value, key) {
  const number = Number(value)
  if (Number.isNaN(number)) return value
  const precision = decimals[key] ?? (Number.isInteger(number) ? 0 : 1)
  return number.toFixed(precision)
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((entry) => (
        <div className="chart-tooltip__row" key={entry.dataKey}>
          <span className="chart-tooltip__dot" style={{ background: entry.color }} />
          <span>{entry.name}</span>
          <strong>
            {formatValue(entry.value, entry.dataKey)}
            {units[entry.dataKey] ?? ''}
          </strong>
        </div>
      ))}
    </div>
  )
}

function ChartCard({ title, subtitle, badge, label, wide = false, children }) {
  return (
    <article className={`chart-card${wide ? ' chart-card--wide' : ''}`}>
      <header className="chart-card__head">
        <div>
          <h3 className="chart-card__title">{title}</h3>
          <p className="chart-card__sub">{subtitle}</p>
        </div>
        {badge && <span className="chip">{badge}</span>}
      </header>
      <div className="chart-card__body" role="img" aria-label={label ?? title}>
        {children}
      </div>
    </article>
  )
}

export function ClimateChart() {
  return (
    <ChartCard
      wide
      title="Temperatura y humedad"
      subtitle={`Aire del invernadero · última sesión del ${summary.lastSessionDate}`}
      badge={summary.lastSessionDate}
      label="Gráfica de temperatura del aire y humedad relativa durante la última sesión registrada"
    >
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={series} margin={{ top: 10, right: 4, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.aqua} stopOpacity={0.3} />
              <stop offset="100%" stopColor={COLORS.aqua} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={COLORS.grid} strokeDasharray="3 6" vertical={false} />
          <XAxis dataKey="label" interval={wideTickInterval} {...axisProps} />
          <YAxis
            yAxisId="left"
            domain={[18, 28]}
            ticks={[18, 20, 22, 24, 26, 28]}
            tickFormatter={(value) => `${value}°`}
            width={42}
            {...axisProps}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            domain={[60, 100]}
            ticks={[60, 70, 80, 90, 100]}
            tickFormatter={(value) => `${value}%`}
            width={44}
            {...axisProps}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: COLORS.sage, strokeWidth: 1, strokeDasharray: '4 4' }}
          />
          <Legend {...legendProps} />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="temp"
            name="Temperatura"
            stroke={COLORS.aqua}
            strokeWidth={2.4}
            fill="url(#tempFill)"
            activeDot={{ r: 4, stroke: '#fff', strokeWidth: 2 }}
            isAnimationActive={false}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="humidity"
            name="Humedad"
            stroke={COLORS.sage}
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            activeDot={{ r: 4, stroke: '#fff', strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function PhChart() {
  return (
    <ChartCard
      title="pH del sistema"
      subtitle="Rango ideal 6.5 – 7.5 · última sesión"
      badge={summary.lastSessionDate}
      label="Gráfica del pH del sistema durante la última sesión registrada"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 16, right: 12, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="phFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.leaf} stopOpacity={0.28} />
              <stop offset="100%" stopColor={COLORS.leaf} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={COLORS.grid} strokeDasharray="3 6" vertical={false} />
          <XAxis dataKey="label" interval={compactTickInterval} {...axisProps} />
          <YAxis
            domain={[5.8, 6.8]}
            ticks={[5.8, 6, 6.2, 6.4, 6.6, 6.8]}
            tickFormatter={(value) => value.toFixed(1)}
            width={42}
            {...axisProps}
          />
          <ReferenceLine
            y={6.5}
            stroke={COLORS.forest}
            strokeDasharray="4 5"
            strokeOpacity={0.45}
            label={{ value: 'Mín. ideal 6.5', position: 'insideBottomRight', fill: COLORS.axis, fontSize: 10 }}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: COLORS.sage, strokeWidth: 1, strokeDasharray: '4 4' }}
          />
          <Area
            type="monotone"
            dataKey="ph"
            name="pH"
            stroke={COLORS.leaf}
            strokeWidth={2.4}
            fill="url(#phFill)"
            activeDot={{ r: 4, stroke: '#fff', strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function TdsChart() {
  return (
    <ChartCard
      title="Sólidos disueltos (TDS)"
      subtitle="Zona verde: rango ideal 400 – 800 ppm"
      badge={summary.lastSessionDate}
      label="Gráfica de sólidos disueltos en partes por millón durante la última sesión registrada"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
          <defs>
            <linearGradient id="tdsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.aqua} stopOpacity={0.3} />
              <stop offset="100%" stopColor={COLORS.aqua} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={COLORS.grid} strokeDasharray="3 6" vertical={false} />
          <XAxis dataKey="label" interval={compactTickInterval} {...axisProps} />
          <YAxis
            domain={[0, 800]}
            ticks={[0, 200, 400, 600, 800]}
            width={46}
            {...axisProps}
          />
          <ReferenceArea y1={400} y2={800} fill="#dfeede" fillOpacity={0.75} />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: COLORS.sage, strokeWidth: 1, strokeDasharray: '4 4' }}
          />
          <Area
            type="monotone"
            dataKey="tds"
            name="TDS"
            stroke={COLORS.leaf}
            strokeWidth={2.4}
            fill="url(#tdsFill)"
            activeDot={{ r: 4, stroke: '#fff', strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function DistanceChart() {
  return (
    <ChartCard
      title="Distancia al agua"
      subtitle="Lectura del sensor ultrasónico · última sesión"
      badge={summary.lastSessionDate}
      label="Gráfica de la distancia entre el sensor ultrasónico y la superficie del agua"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="distanceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS.sage} stopOpacity={0.35} />
              <stop offset="100%" stopColor={COLORS.sage} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={COLORS.grid} strokeDasharray="3 6" vertical={false} />
          <XAxis dataKey="label" interval={compactTickInterval} {...axisProps} />
          <YAxis
            domain={[0, 40]}
            ticks={[0, 10, 20, 30, 40]}
            tickFormatter={(value) => `${value}`}
            width={42}
            {...axisProps}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: COLORS.sage, strokeWidth: 1, strokeDasharray: '4 4' }}
          />
          <Area
            type="monotone"
            dataKey="distance"
            name="Distancia"
            stroke={COLORS.forest}
            strokeWidth={2}
            fill="url(#distanceFill)"
            activeDot={{ r: 4, stroke: '#fff', strokeWidth: 2 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function RelayCard() {
  const { active, inactive, activePct, transitions, lastState } = summary.relay

  return (
    <article className="chart-card relay-card">
      <header className="chart-card__head">
        <div>
          <h3 className="chart-card__title">Estado del relé</h3>
          <p className="chart-card__sub">Comportamiento de todo el histórico registrado</p>
        </div>
        <span className="chip">Histórico</span>
      </header>

      <div
        className="relay-card__body"
        role="img"
        aria-label={`El relé estuvo activado el ${activePct} % del tiempo registrado`}
      >
        <div className="relay-card__value">
          {activePct} %<small>tiempo activo</small>
        </div>

        <div className="relay-meter" aria-hidden="true">
          <span style={{ width: `${activePct}%` }} />
        </div>

        <ul className="relay-stats">
          <li>
            <span className="relay-dot relay-dot--on" />
            Activado
            <strong>{active.toLocaleString('es-MX')}</strong>
          </li>
          <li>
            <span className="relay-dot" />
            Apagado
            <strong>{inactive.toLocaleString('es-MX')}</strong>
          </li>
        </ul>

        <p className="relay-card__note">
          {transitions} conmutaciones · último estado: <strong>{lastState}</strong>
        </p>
      </div>
    </article>
  )
}
