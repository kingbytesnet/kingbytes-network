import { useState } from 'react'
import {
  STATS,
  PROBLEMS,
  FEATURES,
  DEMOS,
  STEPS,
  STACK,
  REPORT,
  COMPARE_COLS,
  COMPARE_ROWS,
  NICHES,
  PLANS,
  SETUP_NOTE,
  FAQS,
  WHATSAPP_URL,
} from '../data.js'
import { SectionHead, Reveal, CountUp, PrivacyNote } from './ui.jsx'
import Icon from '../icons.jsx'

export function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <Reveal stagger className="stats-grid">
          {STATS.map((s, i) => (
            <div className="stat" key={i}>
              <div className="big">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="label">{s.label}</div>
            </div>
          ))}
        </Reveal>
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
        <Reveal stagger className="problem-grid">
          {PROBLEMS.map((p) => (
            <div className="problem-card" key={p.title}>
              <div className="icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </Reveal>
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
        <Reveal stagger className="features-grid">
          {FEATURES.map((f) => (
            <div className="feature" key={f.title}>
              <div className="feature__icon">
                <Icon name={f.icon} size={22} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Demo() {
  const [active, setActive] = useState(DEMOS[0].id)
  const demo = DEMOS.find((d) => d.id === active)

  return (
    <section className="section demo" id="producto">
      <div className="container">
        <SectionHead
          eyebrow="Producto en acción"
          title="Mirá lo que hace en vivo"
          lede="Tres escenarios reales. Ni una línea de código que instalar de tu lado."
        />
        <div className="demo-tabs" role="tablist" aria-label="Escenarios del producto">
          {DEMOS.map((d) => (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={active === d.id}
              className={'demo-tab' + (active === d.id ? ' is-active' : '')}
              onClick={() => setActive(d.id)}
            >
              <Icon name={d.id === 'agendar' ? 'calendarCheck' : d.id === 'reactivar' ? 'heart' : 'clock'} size={18} />
              {d.label}
            </button>
          ))}
        </div>

        <Reveal className="demo-panel">
          <div className="demo-panel__head">
            <span className="demo-panel__title">{demo.title}</span>
          </div>
          <div className="chat" key={active}>
            {demo.steps.map((m, i) => (
              <div className={'msg ' + (m.who === 'user' ? 'msg--in' : 'msg--out')} key={i}>
                {m.who === 'bot' && <span className="meta">🤖 Empleado digital</span>}
                {m.text}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section className="section section--alt" id="como-funciona">
      <div className="container">
        <SectionHead
          eyebrow="Simple, sin fricción"
          title="Cómo arrancamos"
          lede="Sin que instales nada ni aprendas tecnología. En menos de una semana está funcionando."
        />
        <Reveal stagger className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.step}>
              <div className="step-num">{s.step}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Stack() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="Tecnología confiable"
          title="Orquestamos herramientas líderes"
          lede="Sin código propio. Conectamos lo mejor de cada pieza para que sea robusto y barato de operar."
        />
        <Reveal stagger className="stack-grid">
          {STACK.map((t) => (
            <div className="stack-item" key={t.name}>
              <div className="stack-item__icon">
                <Icon name={t.icon} size={22} />
              </div>
              <h3>{t.name}</h3>
              <p>{t.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Report() {
  return (
    <section className="section section--alt report">
      <div className="container">
        <SectionHead
          eyebrow="Resultados medibles"
          title="Números que podés tocar"
          lede="Cada semana te mando un reporte con lo que tu empleado digital recuperó y ahorró."
        />
        <Reveal className="report-card">
          <div className="report-card__head">
            <span>Reporte semanal — tu consultorio</span>
            <span className="report-card__week">Semana 16–22 nov</span>
          </div>
          <div className="report-grid">
            {REPORT.map((r) => (
              <div className="report-item" key={r.label}>
                <div className="report-item__value">{r.value}</div>
                <div className="report-item__label">{r.label}</div>
                <div className="report-item__hint">{r.hint}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const VAL_MAP = { yes: '✓', no: '✕' }

export function Comparison() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="Por qué Kingbytes"
          title="Comparado con las alternativas"
          lede="No vendemos 'IA mágica'. Vendemos resultados medibles."
        />
        <Reveal className="compare-wrap">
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
        </Reveal>
      </div>
    </section>
  )
}

export function Niches() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHead
          eyebrow="Para quién"
          title="Hecho para tu tipo de negocio"
          lede="Empezamos con un nicho y lo dominamos antes de pasar al siguiente."
        />
        <Reveal stagger className="niches">
          {NICHES.map((n) => (
            <div className="niche" key={n.title}>
              <span className={'tag tag--' + n.tagType}>{n.tag}</span>
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function Pricing() {
  return (
    <section className="section" id="planes">
      <div className="container">
        <SectionHead
          eyebrow="Planes"
          title="Elegí tu plan"
          lede="Setup único para dejarlo andando. Luego una cuota mensual. Contrato anual: −10% desde el día 1."
        />
        <Reveal stagger className="pricing">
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
        </Reveal>
        <p className="setup-note">{SETUP_NOTE}</p>
      </div>
    </section>
  )
}

export function Guarantee() {
  return (
    <section className="section guarantee">
      <div className="container">
        <Reveal className="inner">
          <h2>Si no te rinde, no me pagás el mes siguiente</h2>
          <p>
            Si en el primer mes no recuperás al menos una cantidad de pacientes que acordamos
            juntos, el siguiente mes no lo cobro. Así de simple. Yo también pongo la piel.
          </p>
          <a className="btn btn--whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener">
            Quiero la demo de 10 min
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container">
        <SectionHead eyebrow="Preguntas frecuentes" title="Antes de que preguntes" />
        <Reveal className="faq">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <div className="faq-body">{f.a}</div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="section section--alt final-cta" id="demo">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Empecemos</span>
          <h2>Tu paciente te escribió hace 2 minutos.<br />¿Ya le respondiste?</h2>
          <p className="lede">En 10 minutos te muestro cómo tu empleado digital lo atiende solo.</p>
          <a className="btn btn--primary" href={WHATSAPP_URL} target="_blank" rel="noopener">
            Ver demo de 10 min
          </a>
          <a className="btn btn--ghost" href={WHATSAPP_URL} target="_blank" rel="noopener">
            O escribime por WhatsApp
          </a>
          <PrivacyNote />
        </Reveal>
      </div>
    </section>
  )
}
