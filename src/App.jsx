import {
  ClimateChart,
  DistanceChart,
  PhChart,
  RelayCard,
  TdsChart,
} from './components/Charts'
import CycleSection from './components/CycleSection'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import SectionHead from './components/SectionHead'
import StatGrid from './components/StatGrid'
import VideoSection from './components/VideoSection'
import { summary } from './data/aqualab'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <Navbar />

      <main id="contenido">
        <div className="page">
          <Hero />

          <section className="section" id="datos">
            <SectionHead
              eyebrow="Telemetría"
              title="Los números del ecosistema"
              description="Lecturas reales registradas por el sistema AquaLab: pH, temperatura, sólidos disueltos, humedad y nivel de agua. Pasa el cursor sobre las gráficas para explorar cada lectura."
            />

            <div className="data-meta">
              <span className="chip">{summary.readings.toLocaleString('es-MX')} lecturas válidas</span>
              <span className="chip">Última lectura · {summary.latestLabel}</span>
              <span className="chip">{summary.historyLabel}</span>
            </div>

            <StatGrid />

            <div className="chart-grid">
              <ClimateChart />
              <PhChart />
              <TdsChart />
              <DistanceChart />
              <RelayCard />
            </div>
          </section>

          <CycleSection />
          <VideoSection />
        </div>
      </main>

      <Footer />
    </>
  )
}
