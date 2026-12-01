import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../useTheme.jsx'
import { logosForTheme } from '../logos.js'

// Proporciones de los WebP (imagotipo 391x104, isotipo 65x72) para fijar width/height y evitar saltos de layout.
const RATIO = { imagotipo: 391 / 104, isotipo: 65 / 72 }

export function Logo({ variant = 'isotipo', height = 38, alt = '', className = '', eager = false }) {
  const { resolved } = useTheme()
  const set = logosForTheme(resolved)
  const src = variant === 'imagotipo' ? set.imagotipo : set.isotipo
  const width = Math.round(height * RATIO[variant])
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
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
  // Valor final por defecto: sin JS o con movimiento reducido no hay parpadeo de ceros.
  const [n, setN] = useState(value)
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
