import Icon from './Icons'

const links = [
  { href: '#datos', label: 'Datos' },
  { href: '#acuaponeria', label: 'Acuaponería' },
  { href: '#video', label: 'Video' },
]

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <a className="brand" href="#inicio" aria-label="VidaVerde, ir al inicio">
          <span className="brand__mark">
            <Icon name="sprout" size={21} />
          </span>
          <span className="brand__name">
            VidaVerde
            <span>Aquaponía</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Navegación principal">
          {links.map((link) => (
            <a className="nav__link" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--primary btn--small nav__cta" href="#video">
          <Icon name="play" size={13} />
          Ver video
        </a>
      </div>
    </header>
  )
}
