import { WHATSAPP_URL, HERO_TRUST } from '../data.js'
import Icon from '../icons.jsx'
import { PrivacyNote } from './ui.jsx'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__aura" aria-hidden="true" />
      <div className="container">
        <div className="hero__copy">
          <span className="eyebrow">Empleado digital para clínicas en Colombia</span>
          <h1>
            Su empleado digital que no duerme.
          </h1>
          <p className="lede">
            Responda a sus pacientes en segundos, agende citas y atienda a quienes le escriben fuera
            de horario, con respuestas claras y un traspaso a su equipo cuando hace falta.
          </p>
          <div className="hero__cta">
            <a
              id="hero-whatsapp-btn"
              className="btn btn--whatsapp"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
            >
              <Icon name="whatsapp" size={17} />
              Escríbanos por WhatsApp
            </a>
            <a className="btn btn--ghost" href="#producto">
              Ver conversación de ejemplo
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
            <span className="chat-head__title">
              Recepción cerrada <em>Abre a las 8:00 a. m.</em>
            </span>
          </div>
          <div className="chat-container-wrap">
            <span className="chat-badge-label">Conversación de ejemplo</span>
            <div className="chat">
              <div className="msg msg--in">
                Hola, ¿tienen cita para mañana en la tarde?
                <span className="time">11:47 p. m.</span>
              </div>
              <div className="msg msg--out">
                <span className="meta">Empleado digital</span>
                ¡Hola! Sí, hay disponibilidad a las 3:30 p. m. con la Dra. Pérez, ¿se la reservo?
                <span className="time">11:47 p. m.</span>
              </div>
              <div className="msg msg--in">
                Sí, por favor
                <span className="time">11:48 p. m.</span>
              </div>
              <div className="msg msg--out">
                <span className="meta">Empleado digital</span>
                Listo ✅ Quedó agendada. Le recordaré 2 h antes.
                <span className="time">11:48 p. m.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
