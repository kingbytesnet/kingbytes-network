import { SOCIALS, WHATSAPP_URL, EMAIL } from '../data.js'
import { Logo } from './ui.jsx'

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zM17.6 20.66h2.04L6.49 3.24H4.3l13.3 17.42z" />
    </svg>
  )
}
function TikTokIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  )
}
function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.03 4.39 11.02 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.8-4.7 4.55-4.7 1.32 0 2.7.24 2.7.24v2.97h-1.52c-1.5 0-1.97.93-1.97 1.89v2.26h3.35l-.54 3.49h-2.81V24C19.61 23.09 24 18.1 24 12.07z" />
    </svg>
  )
}
function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.03 0C5.39 0 0 5.39 0 12.03c0 2.12.56 4.19 1.62 6.02L0 24l6.18-1.62a11.99 11.99 0 0 0 5.85 1.5h.01c6.63 0 12.03-5.39 12.03-12.03C24.07 5.39 18.67 0 12.03 0zm0 22.02c-1.79 0-3.54-.48-5.07-1.39l-.36-.21-3.67.96.98-3.58-.24-.37a9.95 9.95 0 0 1-1.53-5.3C2.14 6.57 6.58 2.14 12.04 2.14a9.9 9.9 0 0 1 7.01 2.9 9.88 9.88 0 0 1 2.9 7.01c0 5.46-4.44 9.9-9.9 9.9zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.64-.93-2.25-.24-.58-.49-.5-.68-.51l-.58-.01c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.63.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35z" />
    </svg>
  )
}

const ICONS = {
  instagram: InstagramIcon,
  x: XIcon,
  tiktok: TikTokIcon,
  facebook: FacebookIcon,
}

export default function Footer({ base = '' }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-brand">
          <Logo variant="imagotipo" height={52} alt="Kingbytes Network, logotipo con corona" />
          <p>
            Su empleado digital que no duerme. IA aplicada a clínicas en Colombia: responde,
            agenda y da seguimiento a sus pacientes.
          </p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><a href={base + '#problema'}>El problema</a></li>
            <li><a href={base + '#como-funciona'}>Cómo funciona</a></li>
            <li><a href={base + '#planes'}>Planes</a></li>
            <li><a href={base + '#faq'}>Preguntas</a></li>
            <li><a href="./privacidad.html">Aviso de privacidad</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Síganos</h4>
          <div className="socials">
            {SOCIALS.map((s) => {
              const Icon = ICONS[s.icon]
              return (
                <a
                  key={s.name}
                  className="social-btn"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${s.name} — ${s.handle}`}
                >
                  <Icon />
                  <span>{s.name}</span>
                </a>
              )
            })}
            <a
              className="social-btn"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="WhatsApp"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="footer-bottom">
          <span>© 2026 Kingbytes Network · <a href={'mailto:' + EMAIL}>{EMAIL}</a></span>
          <span>Resultados medibles, no IA mágica.</span>
        </div>
      </div>
    </footer>
  )
}
