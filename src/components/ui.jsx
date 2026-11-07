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

export function SectionHead({ eyebrow, title, lede }) {
  return (
    <div className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </div>
  )
}
