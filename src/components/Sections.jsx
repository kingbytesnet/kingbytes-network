import { useState } from 'react'
import {
  PROBLEMS,
  FEATURES,
  DEMOS,
  STEPS,
  REPORT,
  COMPARE_COLS,
  COMPARE_ROWS,
  NICHES,
  PLANS,
  SETUP_NOTE,
  PILOT,
  GUARANTEE_THRESHOLDS,
  FAQS,
  WHATSAPP_URL,
  WHATSAPP_PILOT_URL,
  WHATSAPP_GUARANTEE_URL,
} from '../data.js'
import { SectionHead, Reveal, PrivacyNote, SoonBadge } from './ui.jsx'
import Icon from '../icons.jsx'

export function Stats() {
  return (
    <section className="section section--alt hours">
      <div className="container">
        <SectionHead
          eyebrow="La noche también cuenta"
          title="A las 11:47 p. m. su recepción está cerrada. Su WhatsApp no."
          lede="Horario de ejemplo: recepción de 8:00 a. m. a 6:00 p. m. Las otras 14 horas, sus pacientes también escriben."
        />
        <Reveal stagger className="hours-comparison">
          <div className="hours-row">
            <span className="hours-label">Su recepción</span>
            <div className="hours-bars">
              <div className="hours-track" role="img" aria-label="Su recepción atiende de 8:00 a. m. a 6:00 p. m.">
                <div
                  className="hours-fill hours-fill--partial"
                  style={{ left: '33.33%', width: '41.67%' }}
                />
                <span className="hours-now" style={{ left: '99.1%' }} />
              </div>
              <span className="hours-tag">8:00 a. m. a 6:00 p. m.</span>
            </div>
          </div>
          <div className="hours-row">
            <span className="hours-label">Su empleado digital</span>
            <div className="hours-bars">
              <div className="hours-track" role="img" aria-label="Su empleado digital atiende las 24 horas">
                <div className="hours-fill hours-fill--full" style={{ left: '0%', width: '100%' }} />
                <span className="hours-now" style={{ left: '99.1%' }} />
              </div>
              <span className="hours-tag">24 horas</span>
            </div>
          </div>
          <div className="hours-scale" aria-hidden="true">
            <span style={{ left: '0%' }}>12 a. m.</span>
            <span style={{ left: '25%' }}>6 a. m.</span>
            <span style={{ left: '50%' }}>12 m.</span>
            <span style={{ left: '75%' }}>6 p. m.</span>
            <span style={{ left: '100%' }}>12 a. m.</span>
          </div>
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
          title="¿Cuánto le cuesta no responder a tiempo?"
          lede="Cada minuto sin respuesta es un paciente que puede irse con la competencia."
        />
        <Reveal stagger className="problem-grid">
          {PROBLEMS.map((p) => (
            <div className="problem-card" key={p.title}>
              <div className="icon"><Icon name={p.icon} size={22} /></div>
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
          title="Qué hace su empleado digital"
          lede="Una persona siempre al mando: el asistente responde lo cotidiano y le escala lo que de verdad necesita a alguien de su equipo."
        />
        <Reveal stagger className="features-grid">
          {FEATURES.map((f) => (
            <div className="feature" key={f.title}>
              <div className="feature__icon">
                <Icon name={f.icon} size={22} />
              </div>
              <h3>{f.title}{f.soon && <SoonBadge version={f.soon} />}</h3>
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

  // Navegación por teclado del patrón WAI-ARIA tabs: flechas, Inicio y Fin.
  const onTabKeyDown = (e) => {
    const i = DEMOS.findIndex((d) => d.id === active)
    let next = null
    if (e.key === 'ArrowRight') next = (i + 1) % DEMOS.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + DEMOS.length) % DEMOS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = DEMOS.length - 1
    if (next === null) return
    e.preventDefault()
    setActive(DEMOS[next].id)
    document.getElementById('tab-' + DEMOS[next].id)?.focus()
  }

  return (
    <section className="section demo" id="producto">
      <div className="container">
        <SectionHead
          eyebrow="Producto en acción"
          title="Vea cómo atiende"
          lede="Tres conversaciones de ejemplo. Nada que instalar de su lado."
        />
        <div className="demo-tabs" role="tablist" aria-label="Escenarios del producto" onKeyDown={onTabKeyDown}>
          {DEMOS.map((d) => (
            <button
              key={d.id}
              type="button"
              role="tab"
              id={'tab-' + d.id}
              aria-selected={active === d.id}
              aria-controls={'panel-' + d.id}
              tabIndex={active === d.id ? 0 : -1}
              className={'demo-tab' + (active === d.id ? ' is-active' : '')}
              onClick={() => setActive(d.id)}
            >
              <Icon name={d.id === 'agendar' ? 'calendarCheck' : d.id === 'reactivar' ? 'heart' : 'clock'} size={18} />
              {d.label}
              {d.soon && <SoonBadge />}
            </button>
          ))}
        </div>

        <Reveal className="demo-panel">
          {DEMOS.map((d) => (
            <div
              role="tabpanel"
              id={'panel-' + d.id}
              aria-labelledby={'tab-' + d.id}
              tabIndex={0}
              hidden={active !== d.id}
              key={d.id}
            >
              <div className="demo-panel__head">
                <span className="demo-panel__title">{d.title}</span>
                {d.soon && <SoonBadge version={d.soon} />}
                <span className="demo-panel__example">Conversación de ejemplo</span>
              </div>
              <div className="chat">
                {d.steps.map((m, i) => (
                  <div className={'msg ' + (m.who === 'user' ? 'msg--in' : 'msg--out')} key={i}>
                    {m.who === 'bot' && <span className="meta">🤖 Empleado digital</span>}
                    {m.text}
                  </div>
                ))}
              </div>
            </div>
          ))}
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
          lede="Sin que instale nada ni aprenda tecnología. La configuración inicial toma menos de 2 días."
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

export function Report() {
  return (
    <section className="section section--alt report">
      <div className="container">
        <SectionHead
          eyebrow="Resultados medibles"
          title="Cifras que usted puede verificar"
          lede="Levantamos su línea base 7 días antes y medimos con los números de su clínica. Lo que ve abajo es solo un ejemplo del formato."
        />
        <Reveal className="report-card">
          <div className="report-card__head">
            <span>Ejemplo ilustrativo — no son resultados reales</span>
            <span className="report-card__week">Reporte semanal: próximamente (v1.1)</span>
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
          lede="Nos enfocamos en resultados que se pueden medir."
        />
        <Reveal className="compare-wrap">
          <table className="compare">
            <thead>
              <tr>
                {COMPARE_COLS.map((c) => <th scope="col" key={c}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.name} className={row.highlight ? 'highlight' : ''}>
                  <th scope="row">{row.name}</th>
                  {row.vals.map((v, i) => (
                    <td key={i} className={v} aria-label={v === 'yes' ? 'Sí' : 'No'}>{VAL_MAP[v]}</td>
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
          title="Hecho para su tipo de negocio"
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
          title="Elija su plan"
          lede="Empiece con el piloto de 30 días y luego siga con un plan mensual, sin permanencia. Precios en COP, IVA incluido."
        />
        <Reveal stagger className="pricing">
          {PLANS.map((p) => (
            <div className={'plan' + (p.featured ? ' plan--featured' : '') + (p.soonPlan ? ' plan--soon' : '')} key={p.name}>
              {p.flag && <span className="plan__flag">{p.flag}</span>}
              <h3>{p.name}</h3>
              <div className="price num">{p.price}<small>{p.period}</small></div>
              <div className="price-note">{p.note}</div>
              <ul>
                {p.items.map((it) => (
                  <li key={it.text}>
                    {it.text}
                    {it.soon && <SoonBadge version={it.soon} />}
                  </li>
                ))}
              </ul>
              <a
                className={'btn ' + (p.featured ? 'btn--teal' : 'btn--ghost')}
                href={p.ctaHref || WHATSAPP_URL}
                target="_blank"
                rel="noopener"
              >
                {p.cta}
              </a>
            </div>
          ))}
        </Reveal>
        <p className="setup-note">{SETUP_NOTE}</p>
      </div>
    </section>
  )
}

export function Pilot() {
  return (
    <section className="section section--alt" id="piloto">
      <div className="container">
        <SectionHead
          eyebrow="Para empezar"
          title="Piloto de 30 días"
          lede="Un asistente en WhatsApp que atiende a sus pacientes y deja a recepción lo que requiere una persona. Al final medimos con números de su clínica y usted decide si sigue."
        />
        <Reveal className="pilot">
          <div className="pilot__price">
            <div className="price num">{PILOT.price}</div>
            <p>{PILOT.note}</p>
            <a className="btn btn--primary" href={WHATSAPP_PILOT_URL} target="_blank" rel="noopener">
              Quiero el piloto
            </a>
          </div>
          <div className="pilot__body">
            <h3>Qué incluye</h3>
            <ul className="checklist">
              {PILOT.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <h3>Condiciones</h3>
            <ul className="plain-list">
              {PILOT.terms.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Guarantee() {
  return (
    <section className="section guarantee">
      <div className="container">
        <Reveal className="inner">
          <h2>Garantía del piloto: reembolso total si no se cumplen 2 de 3 umbrales</h2>
          <p>Durante los 30 días medimos tres umbrales. Si no se cumplen al menos dos, le reembolsamos el piloto completo.</p>
          <ol className="thresholds">
            {GUARANTEE_THRESHOLDS.map((t) => <li key={t}>{t}</li>)}
          </ol>
          <p className="guarantee__fine">
            La línea base se levanta 7 días antes del inicio. Si ambas partes lo acuerdan, puede
            extender un único mes adicional al precio del plan Starter.
          </p>
          <a className="btn btn--whatsapp" href={WHATSAPP_GUARANTEE_URL} target="_blank" rel="noopener">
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
        <SectionHead eyebrow="Preguntas frecuentes" title="Antes de que pregunte" />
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
          <h2>Su paciente le escribió hace 2 minutos.<br />¿Ya le respondió?</h2>
          <p className="lede">En 10 minutos le muestro cómo su empleado digital lo atiende.</p>
          <a className="btn btn--whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener">
            <Icon name="whatsapp" size={17} />
            Escríbanos por WhatsApp
          </a>
          <PrivacyNote />
        </Reveal>
      </div>
    </section>
  )
}
