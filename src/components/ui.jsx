import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../useTheme.jsx'
import { logosForTheme } from '../logos.js'

export function Logo({ variant = 'isotipo', height = 38, className = '' }) {
  const { resolved } = useTheme()
  const set = logosForTheme(resolved)
  const src = variant === 'imagotipo' ? set.imagotipo : set.isotipo
  return (
    <img
      src={src}
      alt="Kingbytes Network"
      height={height}
      style={{ height }}
      className={className}
    />
  )
}

// Observa cuándo un elemento entra al viewport (respeta prefers-reduced-motion).
function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true)
            io.disconnect()
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px', ...options }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView]
}

export function Reveal({ children, className = '', stagger = false, delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.12 })
  const cls = ['reveal', inView ? 'is-visible' : '', stagger ? 'reveal-stagger' : '', className]
    .filter(Boolean)
    .join(' ')
  return (
    <div ref={ref} className={cls} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}

// Cuenta desde 0 hasta `value` al entrar al viewport.
export function CountUp({ value, prefix = '', suffix = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setN(value)
      return
    }
    const dur = 1100
    const start = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return (
    <span ref={ref} className="num">
      {prefix}
      {n}
      {suffix ? <em>{suffix}</em> : null}
    </span>
  )
}

export function SectionHead({ eyebrow, title, lede }) {
  return (
    <Reveal className="section-head">
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2>{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </Reveal>
  )
}

export function PrivacyNote({ className = '' }) {
  return (
    <p className={'privacy-note ' + className}>
      Al escribirnos acepta nuestro <a href="./privacidad.html">aviso de privacidad</a>.
    </p>
  )
}

export function SoonBadge({ version }) {
  return (
    <span className="soon-badge">
      Próximamente{version ? ' (' + version + ')' : ''}
    </span>
  )
}
