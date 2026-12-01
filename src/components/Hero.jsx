import { WHATSAPP_URL, HERO_TRUST } from '../data.js'
import Icon from '../icons.jsx'
import { PrivacyNote } from './ui.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__aura" aria-hidden="true" />
      <div className="container">
        <div className="hero__copy">
          <span className="eyebrow">Empleado digital para PYMES locales</span>
          <h1>
            Tu empleado digital que <span className="grad">no duerme</span>.
          </h1>
          <p className="lede">
            Responde a tus pacientes en segundos, agendá citas y recuperá los que se te escapan —
            por una fracción de lo que cuesta una recepcionista.
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#producto">
              Ver la demo en vivo
            </a>
            <a className="btn btn--whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener">
              <Icon name="whatsapp" size={17} />
              Escribime por WhatsApp
            </a>
          </div>
          <PrivacyNote />
          <ul className="hero__trust">
            {HERO_TRUST.map((t) => (
              <li key={t}>
                <Icon name="check" size={15} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="chat-head">
            <span className="chat-head__avatar">🤖</span>
            <span className="chat-head__title">
              Paciente 24/7 <em>· en línea</em>
            </span>
            <span className="dot-live" aria-hidden="true" />
          </div>
          <div className="chat">
            <div className="msg msg--out">
              <span className="meta">Empleado digital</span>
              Hola 👋 ¿Querés agendar una cita? Te confirmo horario al toque.
            </div>
            <div className="msg msg--in">Hola, ¿tienen turno para mañana a la tarde?</div>
            <div className="msg msg--out">
              ¡Sí! Mañana hay 15:30 con la Dra. Pérez, ¿te la reservo?
            </div>
            <div className="msg msg--in">Dale, reservámela 🙌</div>
            <div className="msg msg--out">
              Listo ✅ Te mandé el recordatorio y te aviso 2h antes.
              <span className="time">14:03</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
