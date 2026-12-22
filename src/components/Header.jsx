import { useState, useEffect, useRef } from 'react'
import { NAV, WHATSAPP_URL } from '../data.js'
import { ThemeToggle } from '../useTheme.jsx'
import { Logo } from './ui.jsx'
import Icon from '../icons.jsx'

export default function Header({ base = '' }) {
  const [isOpen, setIsOpen] = useState(false)
  const [barra, setBarra] = useState(false)
  const btnRef = useRef(null)

  const toggleMenu = () => setIsOpen(!isOpen)

  useEffect(() => {
    if (!isOpen) return
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        btnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen])

  useEffect(() => {
    const heroBtn = document.getElementById('hero-whatsapp-btn')
    const demo = document.querySelector('#demo')
    const footer = document.querySelector('.site-footer')
    if (!heroBtn) return
    const enPantalla = (el) => {
      const r = el.getBoundingClientRect()
      return r.top < window.innerHeight && r.bottom > 0
    }
    const observer = new IntersectionObserver(() => {
      const btnSalio = heroBtn.getBoundingClientRect().bottom < 0
      setBarra(btnSalio && !enPantalla(demo) && !enPantalla(footer))
    }, { threshold: 0 })
    observer.observe(heroBtn)
    if (demo) observer.observe(demo)
    if (footer) observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="site-header">
        <div className="container">
          <a className="brand" href={base || '#top'}>
            <Logo variant="isotipo" height={36} eager />
            <span className="name">Kingbytes</span>
          </a>
          <nav id="menu-principal" className={`nav ${isOpen ? 'is-open' : ''}`} aria-label="Principal">
            {NAV.map((l) => (
              <a key={l.href} className="link" href={base + l.href} onClick={() => setIsOpen(false)}>
                {l.label}
              </a>
            ))}
            <div className="nav__theme">
              <ThemeToggle />
            </div>
            <a className="btn btn--primary" href={base + '#demo'} onClick={() => setIsOpen(false)}>
              Ver demo de 10 min
            </a>
          </nav>
          <button 
            ref={btnRef}
            type="button"
            className="menu-toggle" 
            onClick={toggleMenu} 
            aria-expanded={isOpen} 
            aria-controls="menu-principal"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <Icon name={isOpen ? 'x' : 'menu'} />
          </button>
        </div>
      </header>
      
      <a 
        href={WHATSAPP_URL} 
        className={`whatsapp-sticky${barra ? ' is-visible' : ''}`}
        target="_blank" 
        rel="noopener"
        tabIndex={barra ? 0 : -1}
        aria-hidden={barra ? undefined : true}
      >
        <Icon name="whatsapp" size={20} />
        Escríbanos por WhatsApp
      </a>
    </>
  )
}
