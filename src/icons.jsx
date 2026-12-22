// Iconos SVG de trazo (estilo consistente, 24x24, heredan currentColor).
const paths = {
  message: [
    <path key="1" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />,
  ],
  calendar: [
    <rect key="1" x="3" y="4" width="18" height="18" rx="2" />,
    <line key="2" x1="16" y1="2" x2="16" y2="6" />,
    <line key="3" x1="8" y1="2" x2="8" y2="6" />,
    <line key="4" x1="3" y1="10" x2="21" y2="10" />,
  ],
  calendarCheck: [
    <rect key="1" x="3" y="4" width="18" height="18" rx="2" />,
    <line key="2" x1="16" y1="2" x2="16" y2="6" />,
    <line key="3" x1="8" y1="2" x2="8" y2="6" />,
    <line key="4" x1="3" y1="10" x2="21" y2="10" />,
    <path key="5" d="m9 16 2 2 4-4" />,
  ],
  heart: [
    <path key="1" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />,
  ],
  userCheck: [
    <path key="1" d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />,
    <circle key="2" cx="8.5" cy="7" r="4" />,
    <polyline key="3" points="17 11 19 13 23 9" />,
  ],
  barChart: [
    <line key="1" x1="12" y1="20" x2="12" y2="10" />,
    <line key="2" x1="18" y1="20" x2="18" y2="4" />,
    <line key="3" x1="6" y1="20" x2="6" y2="16" />,
  ],
  zap: [
    <polygon key="1" points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
  ],
  workflow: [
    <line key="1" x1="6" y1="3" x2="6" y2="15" />,
    <circle key="2" cx="18" cy="6" r="3" />,
    <circle key="3" cx="6" cy="18" r="3" />,
    <path key="4" d="M18 9a9 9 0 0 1-9 9" />,
  ],
  sparkles: [
    <path key="1" d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />,
    <path key="2" d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />,
  ],
  creditCard: [
    <rect key="1" x="1" y="4" width="22" height="16" rx="2" />,
    <line key="2" x1="1" y1="10" x2="23" y2="10" />,
    <line key="3" x1="4" y1="15" x2="8" y2="15" />,
  ],
  check: [<polyline key="1" points="20 6 9 17 4 12" />],
  shield: [
    <path key="1" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    <path key="2" d="m9 12 2 2 4-4" />,
  ],
  clock: [
    <circle key="1" cx="12" cy="12" r="10" />,
    <polyline key="2" points="12 6 12 12 16 14" />,
  ],
  arrowRight: [
    <line key="1" x1="5" y1="12" x2="19" y2="12" />,
    <polyline key="2" points="12 5 19 12 12 19" />,
  ],
  whatsapp: [
    <path key="1" d="M21 11.5a8.5 8.5 0 0 1-12.2 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5z" />,
    <path key="2" d="M8.5 9.5c0 4 2.5 6 6.5 6" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" />,
  ],
  phone: [
    <path key="1" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6-19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  ],
  menu: [
    <line key="1" x1="4" y1="6" x2="20" y2="6" />,
    <line key="2" x1="4" y1="12" x2="20" y2="12" />,
    <line key="3" x1="4" y1="18" x2="20" y2="18" />,
  ],
  x: [
    <line key="1" x1="18" y1="6" x2="6" y2="18" />,
    <line key="2" x1="6" y1="6" x2="18" y2="18" />,
  ],
}

export default function Icon({ name, size = 22, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || null}
    </svg>
  )
}
