import { WHATSAPP_URL } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div>
          <span className="eyebrow">Empleado digital para PYMES locales</span>
          <h1>Tu empleado digital que <span className="accent">no duerme</span>.</h1>
          <p className="lede">
            Responde a tus pacientes en segundos, agenda citas y recupera los que se te
            escapan — por una fracción de lo que cuesta una recepcionista.
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#demo">Ver demo de 10 min</a>
            <a className="btn btn--whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener">
              Escribime por WhatsApp
            </a>
          </div>
          <div className="hero__trust">
            <span><span className="dot">✓</span> Se paga solo en el primer mes</span>
            <span><span className="dot">✓</span> Sin contratos raros</span>
            <span><span className="dot">✓</span> Hablás conmigo, no con un ticket</span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="chat">
            <div className="msg msg--out">
              <span className="meta">🤖 Kingbytes · empleado digital</span>
              Hola 👋 ¿Querés agendar una cita? Te confirmo horario al toque.
            </div>
            <div className="msg msg--in">Hola, ¿tienen turno para mañana a la tarde?</div>
            <div className="msg msg--out">¡Sí! Mañana hay 15:30 con la Dra. Pérez, ¿te la reservo?</div>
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
