import Icon from './Icons'
import { summary } from '../data/aqualab'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="page footer__inner">
        <div className="footer__brand">
          <span className="brand__mark brand__mark--sm">
            <Icon name="sprout" size={18} />
          </span>
          <div>
            <strong>VidaVerde</strong>
            <span>Aquaponía · 2026</span>
          </div>
        </div>

        <p className="footer__note">
          Datos reales exportados de AquaLab (Firebase Realtime Database). Última lectura:{' '}
          {summary.latestDate}, {summary.latestTime}.
        </p>

        <nav className="footer__links" aria-label="Enlaces del pie">
          <a href="#datos">Datos</a>
          <a href="#acuaponeria">Acuaponería</a>
          <a href="#video">Video</a>
          <a href="#inicio">Volver arriba</a>
        </nav>
      </div>
    </footer>
  )
}
