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
            Su empleado digital que <span className="accent">no duerme</span>.
          </h1>
          <p className="lede">
            Responda a sus pacientes en segundos, agende citas y atienda a quienes le escriben fuera
            de horario, con respuestas claras y un traspaso a su equipo cuando hace falta.
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#producto">
              Ver conversación de ejemplo
            </a>
            <a className="btn btn--whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener">
              <Icon name="whatsapp" size={17} />
              Escríbanos por WhatsApp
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
              Asistente 24/7 <em>· en línea</em>
            </span>
            <span className="dot-live" aria-hidden="true" />
          </div>
          <div className="chat">
            <div className="msg msg--out">
              <span className="meta">Empleado digital</span>
              Hola 👋 ¿Desea agendar una cita? Le confirmo el horario en un momento.
            </div>
            <div className="msg msg--in">Hola, ¿tienen cita para mañana en la tarde?</div>
            <div className="msg msg--out">
              ¡Sí! Mañana hay disponibilidad a las 3:30 p. m. con la Dra. Pérez, ¿se la reservo?
            </div>
            <div className="msg msg--in">Sí, por favor 🙌</div>
            <div className="msg msg--out">
              Listo ✅ Le envié el recordatorio y le aviso 2 h antes.
              <span className="time">14:03</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
