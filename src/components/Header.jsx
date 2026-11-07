import { NAV } from '../data.js'
import { ThemeToggle } from '../useTheme.jsx'
import { Logo } from './ui.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <a className="brand" href="#top">
          <Logo variant="isotipo" height={38} />
          <span className="name">Kingbytes</span>
        </a>
        <nav className="nav">
          {NAV.map((l) => (
            <a key={l.href} className="link" href={l.href}>{l.label}</a>
          ))}
          <ThemeToggle />
          <a className="btn btn--primary" href="#demo">Ver demo de 10 min</a>
        </nav>
      </div>
    </header>
  )
}
