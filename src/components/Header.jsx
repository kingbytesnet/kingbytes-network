import { NAV } from '../data.js'
import { ThemeToggle } from '../useTheme.jsx'
import { Logo } from './ui.jsx'

// `base` es './' en páginas secundarias (p. ej. privacidad) para enlazar a la home.
export default function Header({ base = '' }) {
  return (
    <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="site-header">
      <div className="container">
        <a className="brand" href={base || '#top'}>
          <Logo variant="isotipo" height={36} eager />
          <span className="name">Kingbytes</span>
        </a>
        <nav className="nav" aria-label="Principal">
          {NAV.map((l) => (
            <a key={l.href} className="link" href={base + l.href}>{l.label}</a>
          ))}
          <ThemeToggle />
          <a className="btn btn--primary" href={base + '#demo'}>Ver demo de 10 min</a>
        </nav>
      </div>
    </header>
    </>
  )
}
