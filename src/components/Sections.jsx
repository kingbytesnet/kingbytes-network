import {
  STATS,
  PROBLEMS,
  FEATURES,
  STEPS,
  COMPARE_COLS,
  COMPARE_ROWS,
  NICHES,
  PLANS,
  FAQS,
  WHATSAPP_URL,
} from '../data.js'
import { SectionHead } from './ui.jsx'

export function Stats() {
  return (
    <section className="stats">
      <div className="container">
        {STATS.map((s, i) => (
          <div className="stat" key={i}>
            <div className="big num">
              {s.value}
              {s.unit ? <em>{s.unit}</em> : null}
            </div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Problem() {
  return (
    <section className="section" id="problema">
      <div className="container">
        <SectionHead
          eyebrow="El problema"
          title="¿Cuánto te cuesta no responder a tiempo?"
          lede="Cada minuto sin respuesta es un paciente que se va con la competencia."
        />
        <div className="problem-grid">
          {PROBLEMS.map((p) => (
            <div className="problem-card" key={p.title}>
              <div className="icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Features() {
  return (
    <section className="section section--alt features">
      <div className="container">
        <SectionHead
          eyebrow="La solución"
          title="Qué hace tu empleado digital"
          lede="Humano en el loop: responde solo lo cotidiano y te escala lo que de verdad necesita una persona."
        />
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div className="feature" key={f.title}>
              <div className="num-badge">{i + 1}</div>
              <div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section className="section" id="como-funciona">
      <div className="container">
        <SectionHead
          eyebrow="Simple, sin fricción"
          title="Cómo arrancamos"
          lede="Sin que instales nada ni aprendas tecnología. En menos de una semana está funcionando."
        />
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.step}>
              <div className="step-num">{s.step}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const VAL_MAP = { yes: '✓', no: '✕' }

export function Comparison() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHead
          eyebrow="Por qué Kingbytes"
          title="Comparado con las alternativas"
          lede="No vendemos 'IA mágica'. Vendemos resultados medibles."
        />
        <table className="compare">
          <thead>
            <tr>
              {COMPARE_COLS.map((c) => <th key={c}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map((row) => (
              <tr key={row.name} className={row.highlight ? 'highlight' : ''}>
                <td>{row.name}</td>
                {row.vals.map((v, i) => (
                  <td key={i} className={v}>{VAL_MAP[v]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function Niches() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="Para quién"
          title="Hecho para tu tipo de negocio"
          lede="Empezamos con un nicho y lo dominamos antes de pasar al siguiente."
        />
        <div className="niches">
          {NICHES.map((n) => (
            <div className="niche" key={n.title}>
              <span className={'tag tag--' + n.tagType}>{n.tag}</span>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Pricing() {
  return (
    <section className="section section--alt" id="planes">
      <div className="container">
        <SectionHead
          eyebrow="Planes"
          title="Elegí tu plan"
          lede="Setup único para dejarlo andando. Luego una cuota mensual. Contrato anual: -10% desde el día 1."
        />
        <div className="pricing">
          {PLANS.map((p) => (
            <div className={'plan' + (p.featured ? ' plan--featured' : '')} key={p.name}>
              {p.featured && <span className="plan__flag">Más elegido</span>}
              <h3>{p.name}</h3>
              <div className="price num">{p.price}<small>{p.period}</small></div>
              <div className="price-note">{p.note}</div>
              <ul>
                {p.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
              <a
                className={'btn ' + (p.featured ? 'btn--teal' : 'btn--ghost')}
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
              >
                Elegir {p.name}
              </a>
            </div>
          ))}
        </div>
        <p className="setup-note">Setup único de $200–500 según el tamaño de tu consultorio. Precios en USD.</p>
      </div>
    </section>
  )
}

export function Guarantee() {
  return (
    <section className="section guarantee">
      <div className="container">
        <div className="inner">
          <h2>Si no te rinde, no me pagás el mes siguiente</h2>
          <p>
            Si en el primer mes no recuperás al menos una cantidad de pacientes que acordamos
            juntos, el siguiente mes no lo cobro. Así de simple. Yo también pongo la piel.
          </p>
          <a className="btn btn--whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener">
            Quiero la demo de 10 min
          </a>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container">
        <SectionHead eyebrow="Preguntas frecuentes" title="Antes de que preguntes" />
        <div className="faq">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <div className="faq-body">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="section section--alt final-cta" id="demo">
      <div className="container">
        <span className="eyebrow">Empecemos</span>
        <h2>Tu paciente te escribió hace 2 minutos.<br />¿Ya le respondiste?</h2>
        <p className="lede">En 10 minutos te muestro cómo tu empleado digital lo atiende solo.</p>
        <a className="btn btn--primary" href={WHATSAPP_URL} target="_blank" rel="noopener">
          Ver demo de 10 min
        </a>
        <a className="btn btn--ghost" href={WHATSAPP_URL} target="_blank" rel="noopener">
          O escribime por WhatsApp
        </a>
      </div>
    </section>
  )
}
