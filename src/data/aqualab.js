// Lecturas reales del sistema AquaLab (export de Firebase Realtime Database).
// El archivo se procesa al cargar la app: se ordena por fecha, se descartan
// valores defectuosos del sensor y se preparan series para las gráficas.

import rawExport from '../../aqualab-b1032-default-rtdb-export.json'

const TIME_ZONE = 'America/Mexico_City'
const VALID_START_MS = Date.UTC(2000, 0, 1)
const SESSION_GAP_MS = 30 * 60 * 1000

// Rangos plausibles para descartar lecturas puntuales defectuosas del sensor.
const LIMITS = {
  ph: [4, 9],
  temp: [10, 45],
  tds: [50, 1500],
  humidity: [20, 100],
  distance: [1, 60],
}

const toNumber = (value) => {
  const number = Number(value)
  return Number.isFinite(number) ? number : null
}

const inRange = (value, [min, max]) => value !== null && value >= min && value <= max

const isPlausible = (reading) =>
  inRange(reading.ph, LIMITS.ph) &&
  inRange(reading.temp, LIMITS.temp) &&
  inRange(reading.tds, LIMITS.tds) &&
  inRange(reading.humidity, LIMITS.humidity) &&
  inRange(reading.distance, LIMITS.distance)

const round = (value, decimals = 2) => {
  const factor = 10 ** decimals
  return Math.round(value * factor) / factor
}

const average = (rows, key, decimals = 2) => {
  const values = rows.map((row) => row[key]).filter((value) => value !== null)
  if (!values.length) return null
  return round(values.reduce((total, value) => total + value, 0) / values.length, decimals)
}

const timeFormatter = new Intl.DateTimeFormat('es-MX', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: TIME_ZONE,
})

const dayFormatter = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric',
  month: 'short',
  timeZone: TIME_ZONE,
})

const fullDateFormatter = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: TIME_ZONE,
})

// Todas las lecturas con timestamp válido, ordenadas de la más antigua a la más reciente.
const allReadings = Object.entries(rawExport.sensores ?? {})
  .map(([id, value]) => {
    const timestamp = toNumber(value.timestamp)
    return {
      id,
      ts: timestamp === null ? null : timestamp * 1000,
      ph: toNumber(value.ph),
      temp: toNumber(value.temperatura_aire),
      tds: toNumber(value.tds_ppm),
      humidity: toNumber(value.humedad),
      distance: toNumber(value.distancia_cm),
      relay: value.rele_estado === 'activado' ? 'activado' : 'apagado',
    }
  })
  .filter((reading) => reading.ts !== null && reading.ts >= VALID_START_MS)
  .sort((a, b) => a.ts - b.ts)

// Lecturas completas y dentro de rangos físicos razonables.
const cleanReadings = allReadings.filter(isPlausible)

// Separa el histórico en sesiones (el equipo estuvo apagado entre ambas).
const sessions = []
for (const reading of allReadings) {
  const current = sessions[sessions.length - 1]
  if (!current || reading.ts - current[current.length - 1].ts > SESSION_GAP_MS) {
    sessions.push([reading])
  } else {
    current.push(reading)
  }
}

const lastSession = sessions[sessions.length - 1] ?? []
const lastCleanSession = lastSession.filter(isPlausible)
const latest = cleanReadings[cleanReadings.length - 1] ?? allReadings[allReadings.length - 1]

if (!latest) {
  throw new Error('El export de AquaLab no contiene lecturas válidas.')
}

const first = cleanReadings[0] ?? latest

// Serie suavizada en bloques de tiempo para que las gráficas sean legibles.
function buildSeries(readings, maxPoints = 120) {
  if (!readings.length) return []

  const start = readings[0].ts
  const end = readings[readings.length - 1].ts
  const span = Math.max(end - start, 60_000)
  const bucketMs = Math.max(60_000, Math.ceil(span / maxPoints / 60_000) * 60_000)
  const buckets = new Map()

  for (const reading of readings) {
    const key = start + Math.floor((reading.ts - start) / bucketMs) * bucketMs
    if (!buckets.has(key)) buckets.set(key, [])
    buckets.get(key).push(reading)
  }

  return [...buckets.entries()].map(([ts, rows]) => ({
    ts,
    label: timeFormatter.format(new Date(ts)),
    ph: average(rows, 'ph', 2),
    temp: average(rows, 'temp', 2),
    tds: average(rows, 'tds', 1),
    humidity: average(rows, 'humidity', 1),
    distance: average(rows, 'distance', 1),
  }))
}

// Las gráficas muestran la última sesión registrada, que es la más reciente y completa.
const series = buildSeries(lastCleanSession)

// Resumen del relé sobre todo el histórico.
const relayActive = allReadings.filter((reading) => reading.relay === 'activado').length
let relayTransitions = 0
for (let index = 1; index < allReadings.length; index += 1) {
  if (allReadings[index].relay !== allReadings[index - 1].relay) relayTransitions += 1
}

const relaySummary = {
  active: relayActive,
  inactive: allReadings.length - relayActive,
  total: allReadings.length,
  activePct: Math.round((relayActive / Math.max(allReadings.length, 1)) * 100),
  transitions: relayTransitions,
  lastState: latest.relay,
}

const formatDuration = (ms) => {
  const totalMinutes = Math.max(1, Math.round(ms / 60_000))
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (!hours) return `${minutes} min`
  return `${hours} h ${minutes} min`
}

const lastSessionStart = lastCleanSession[0] ?? latest
const lastSessionEnd = lastCleanSession[lastCleanSession.length - 1] ?? latest
const historyStart = allReadings[0]
const historyEnd = allReadings[allReadings.length - 1]

const delta = (current, start, decimals) => {
  if (current === null || start === null) return ''
  const difference = current - start
  const sign = difference > 0 ? '+' : difference < 0 ? '−' : '±'
  return `${sign}${Math.abs(difference).toFixed(decimals)}`
}

const phStatus =
  latest.ph < 6.5
    ? { label: 'Bajo', tone: 'sand' }
    : latest.ph > 7.5
      ? { label: 'Alto', tone: 'sand' }
      : { label: 'Óptimo', tone: 'leaf' }

const tempStatus =
  latest.temp >= 18 && latest.temp <= 28
    ? { label: 'Estable', tone: 'aqua' }
    : { label: 'Fuera de rango', tone: 'sand' }

const tdsStatus =
  latest.tds >= 400 && latest.tds <= 800
    ? { label: 'En rango', tone: 'leaf' }
    : { label: latest.tds < 400 ? 'Bajo' : 'Alto', tone: 'sand' }

const humidityStatus =
  latest.humidity > 80
    ? { label: 'Alta', tone: 'sand' }
    : latest.humidity < 50
      ? { label: 'Baja', tone: 'sand' }
      : { label: 'Normal', tone: 'aqua' }

export const kpis = [
  {
    id: 'ph',
    label: 'pH del agua',
    value: latest.ph.toFixed(2),
    unit: '',
    icon: 'flask',
    delta: delta(latest.ph, lastSessionStart.ph, 2),
    status: phStatus.label,
    tone: phStatus.tone,
    hint: 'Rango ideal 6.5 – 7.5',
  },
  {
    id: 'temperature',
    label: 'Temperatura del aire',
    value: latest.temp.toFixed(1),
    unit: '°C',
    icon: 'thermometer',
    delta: `${delta(latest.temp, lastSessionStart.temp, 1)} °C`,
    status: tempStatus.label,
    tone: tempStatus.tone,
    hint: 'Ideal 18 – 28 °C',
  },
  {
    id: 'tds',
    label: 'Sólidos disueltos (TDS)',
    value: latest.tds.toFixed(0),
    unit: 'ppm',
    icon: 'leaf',
    delta: `${delta(latest.tds, lastSessionStart.tds, 0)} ppm`,
    status: tdsStatus.label,
    tone: tdsStatus.tone,
    hint: 'Ideal 400 – 800 ppm',
  },
  {
    id: 'humidity',
    label: 'Humedad relativa',
    value: latest.humidity.toFixed(0),
    unit: '%',
    icon: 'droplet',
    delta: `${delta(latest.humidity, lastSessionStart.humidity, 0)} pp`,
    status: humidityStatus.label,
    tone: humidityStatus.tone,
    hint: 'Rango ideal 50 – 80 %',
  },
]

export const summary = {
  readings: cleanReadings.length,
  total: allReadings.length,
  discarded: allReadings.length - cleanReadings.length,
  variables: 5,
  sessions: sessions.length,
  latestLabel: `${dayFormatter.format(new Date(latest.ts))} · ${timeFormatter.format(new Date(latest.ts))}`,
  latestTime: timeFormatter.format(new Date(latest.ts)),
  latestDate: fullDateFormatter.format(new Date(latest.ts)),
  lastSessionDate: dayFormatter.format(new Date(lastSessionStart.ts)),
  lastSessionDuration: formatDuration(lastSessionEnd.ts - lastSessionStart.ts),
  historyLabel: `${dayFormatter.format(new Date(historyStart.ts))} – ${fullDateFormatter.format(new Date(historyEnd.ts))}`,
  historyHours: Math.round((historyEnd.ts - historyStart.ts) / 3_600_000),
  firstLabel: `${dayFormatter.format(new Date(first.ts))} · ${timeFormatter.format(new Date(first.ts))}`,
  relay: relaySummary,
}

export const latestReading = latest
export const firstReading = first
export { series }
export const lastSessionReadings = lastCleanSession
export const sessionSeries = series
