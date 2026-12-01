// Contenido y enlaces de la landing. Fuente de verdad del copy:
// ../CoreProjects/Kingbytes.Core (CONTEXT.md, brand-guidelines.md, pricing.md, catálogo).
// ⚠️ STATS y REPORT contienen métricas ilustrativas (placeholders) hasta tener datos de pilotos reales.

const WHATSAPP_TEXT =
  '¡Hola! 👋 Quiero una demo de 10 minutos para mi negocio.'
export const WHATSAPP_URL = 'https://wa.me/573150993050?text=' + encodeURIComponent(WHATSAPP_TEXT)
export const EMAIL = 'contact.kingbytesnet@gmail.com'
export const PHONE = '+57 315 099 3050'

export const NAV = [
  { label: 'El problema', href: '#problema' },
  { label: 'Producto', href: '#producto' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Planes', href: '#planes' },
  { label: 'Preguntas', href: '#faq' },
]

// --- Hero ---
export const HERO_TRUST = [
  'Se paga solo en el primer mes',
  '0 código que instalar',
  'Hablás conmigo, no con un ticket',
]

// --- Métricas (animan count-up al entrar en viewport) ---
export const STATS = [
  { prefix: '<', value: 5, suffix: 'min', label: 'en responder, antes de que el paciente elija a otro' },
  { prefix: '', value: 24, suffix: '/7', label: 'de cobertura — sin feriados, sin huecos' },
  { prefix: '−', value: 80, suffix: '%', label: 'de no-shows con recordatorios automáticos' },
  { prefix: '', value: 2, suffix: 'días', label: 'para dejarlo funcionando (onboarding express)' },
]

// --- Problema ---
export const PROBLEMS = [
  { icon: '📵', title: 'El teléfono suena y nadie atiende', text: 'Fuera de horario, el fin de semana o cuando la recepción está ocupada, la llamada se pierde.' },
  { icon: '⏳', title: 'Respondés en horas (o días)', text: 'Para cuando contestás, el paciente ya eligió a otro. Si no respondés en menos de 5 minutos, lo más probable es que lo pierdas.' },
  { icon: '🥶', title: 'Pacientes fríos que no vuelven', text: 'Los que dejaron de venir no reciben un mensaje que los traiga de vuelta. Nadie los reactiva.' },
  { icon: '📅', title: 'Agenda con huecos y no-shows', text: 'Turnos que se olvidan, cancelan a último momento y quedan vacíos que nadie llena.' },
]

// --- Features (bento) ---
export const FEATURES = [
  { icon: 'message', title: 'Responde al instante, 24/7', text: 'Consultas de precios, horarios y ubicación en segundos, cualquier día y a cualquier hora.' },
  { icon: 'calendarCheck', title: 'Agenda y recordatorios', text: 'Confirma citas y avisa 24h y 2h antes, para cortar los no-shows de raíz.' },
  { icon: 'heart', title: 'Reactiva pacientes fríos', text: 'Mensajes personalizados a los que no vuelven hace tiempo. Los trae de nuevo, sin que vos toques nada.' },
  { icon: 'userCheck', title: 'Humano en el loop', text: 'Lo complejo se te escala a vos o a tu recepción. Nada se pierde en el camino.' },
  { icon: 'barChart', title: 'Resultados medibles', text: 'Reporte semanal con pacientes recuperados, citas agendadas y horas ahorradas.' },
  { icon: 'zap', title: 'Cero fricción para vos', text: 'No instalás nada ni aprendés tecnología. Nosotros orquestamos todo.' },
]

// --- Demo interactiva (pestañas) ---
export const DEMOS = [
  {
    id: 'agendar',
    label: 'Agendar cita',
    title: 'Respondé y agendá en segundos',
    steps: [
      { who: 'user', text: 'Hola, ¿tienen turno para mañana a la tarde?' },
      { who: 'bot', text: '¡Hola! 👋 Sí, mañana hay 15:30 con la Dra. Pérez. ¿Te la reservo?' },
      { who: 'user', text: 'Dale, reservámela 🙌' },
      { who: 'bot', text: 'Listo ✅ Quedó agendado. Te mando un recordatorio 24h antes y otro 2h antes.' },
    ],
  },
  {
    id: 'reactivar',
    label: 'Reactivar un frío',
    title: 'Recuperá al paciente que se fue',
    steps: [
      { who: 'bot', text: 'Hola María 👋 ¡Cuánto tiempo! Hace 6 meses que no te vemos. ¿Querés retomar?' },
      { who: 'user', text: 'Sí, justo estaba pensando en volver 🙈' },
      { who: 'bot', text: '¡Genial! Te dejo el link para elegir día y hora que te quede cómodo 📅' },
      { who: 'user', text: 'Perfecto, ya elegí. ¡Gracias!' },
    ],
  },
  {
    id: 'recordatorio',
    label: 'Recordatorio',
    title: 'No-shows bajo control',
    steps: [
      { who: 'bot', text: '🔔 Hola, te recuerdo tu turno de mañana a las 15:30. ¿Confirmás?' },
      { who: 'user', text: 'Sí, confirmo ✅' },
      { who: 'bot', text: 'Perfecto, te esperamos. Cualquier cambio, avisá por acá.' },
    ],
  },
]

// --- Pasos ---
export const STEPS = [
  { step: 'Paso 1', title: 'Demo de 10 minutos', text: 'Te muestro con tu propio consultorio cómo recupera pacientes. Si no te convence, no seguimos.' },
  { step: 'Paso 2', title: 'Onboarding en menos de 2 días', text: 'Configuro todo con tus servicios, precios y horarios. Vos seguís trabajando normal.' },
  { step: 'Paso 3', title: 'Go-live y cobrás tu tiempo', text: 'Publicamos, te capacito 30 minutos y empezás a medir pacientes recuperados y horas ahorradas.' },
]

// --- Stack / integraciones (bento) ---
export const STACK = [
  { icon: 'message', name: 'WhatsApp Cloud API', desc: 'El canal oficial de Meta, sin riesgo de baneo y con warm-up del número.' },
  { icon: 'workflow', name: 'n8n', desc: 'Automatización auto-hospedada que conecta todo el flujo sin código.' },
  { icon: 'calendar', name: 'Cal.com', desc: 'Agenda y disponibilidad real de tu equipo, integrada.' },
  { icon: 'sparkles', name: 'GPT · Claude', desc: 'Comprensión y respuestas naturales en español LATAM, con voseo.' },
  { icon: 'creditCard', name: 'MercadoPago · Stripe', desc: 'Señas y anticipos para cortar cancelaciones de último momento.' },
  { icon: 'shield', name: 'Tus datos, tuyos', desc: 'Privacidad total. No vendemos ni compartimos los datos de tus pacientes.' },
]

// --- Comparativa ---
export const COMPARE_COLS = ['Opción', 'Responde 24/7', 'Conoce tu negocio', 'Resultados medibles', 'Cercanía con el dueño']
export const COMPARE_ROWS = [
  { name: 'Recepcionista', vals: ['no', 'yes', 'no', 'yes'] },
  { name: 'Chatbot genérico', vals: ['yes', 'no', 'no', 'no'] },
  { name: 'Consultora de $50k', vals: ['no', 'no', 'no', 'no'] },
  { name: 'Kingbytes', vals: ['yes', 'yes', 'yes', 'yes'], highlight: true },
]

// --- Nichos ---
export const NICHES = [
  { tag: 'Foco actual', tagType: 'focus', title: 'Clínicas, dentistas y estéticas', text: 'El agente de WhatsApp que agenda, recuerda y reactiva pacientes. Nuestro producto estrella.' },
  { tag: 'Próximamente', tagType: 'soon', title: 'Restaurantes y pizzerías', text: 'Voz IA que toma pedidos por teléfono y cobra tarjeta, sin perder ticket por llamada no atendida.' },
  { tag: 'Próximamente', tagType: 'soon', title: 'Profesionales liberales', text: 'Generador de presupuestos en 5 minutos: brief → PDF profesional + follow-ups automáticos.' },
]

// --- Reporte semanal (placeholders ilustrativos) ---
export const REPORT = [
  { value: '+18', label: 'pacientes recuperados', hint: 'este mes' },
  { value: '142', label: 'citas agendadas por el bot', hint: 'en 30 días' },
  { value: '34h', label: 'horas ahorradas en recepción', hint: 'por semana' },
  { value: '−80%', label: 'de no-shows', hint: 'vs. mes anterior' },
]

// --- Planes ---
export const PLANS = [
  {
    name: 'Starter',
    price: '$300',
    period: '/mes',
    note: 'Para arrancar con lo esencial',
    featured: false,
    items: ['Respuesta automática 24/7', 'Agendamiento de citas', 'Recordatorios 24h y 2h', 'Escalamiento a humano'],
  },
  {
    name: 'Pro',
    price: '$500',
    period: '/mes',
    note: 'Todo Starter + reactivación y reportes',
    featured: true,
    items: ['Todo lo del plan Starter', 'Reactivación de pacientes fríos', 'Confirmar / cancelar / reprogramar', 'Reporte semanal con números reales'],
  },
  {
    name: 'Premium',
    price: '$800',
    period: '/mes',
    note: 'Para consultorios que crecen',
    featured: false,
    items: ['Todo lo del plan Pro', 'Multi-sede', 'Integración con tu CRM', 'Soporte prioritario'],
  },
]

export const SETUP_NOTE = 'Setup único de $200–500 según el tamaño de tu consultorio. Contrato anual: −10%. Precios en USD.'

// --- FAQ ---
export const FAQS = [
  { q: '¿Necesito saber de tecnología?', a: 'No. Yo me encargo de todo: configuración, integración y puesta en marcha. Vos solo me pasás tus servicios, precios y horarios. Literalmente 0 código que instalar.' },
  { q: '¿Cuánto tarda en estar funcionando?', a: 'Menos de 2 días desde que arrancamos. La demo son 10 minutos y el resto es configuración con tus datos.' },
  { q: '¿Qué pasa si el bot responde algo mal?', a: 'Siempre hay humano en el loop. Lo complejo se te escala a vos o a tu recepción, y yo monitoreo las respuestas para que nada se escape.' },
  { q: '¿Me ato a un contrato largo?', a: 'Trabajamos con contrato anual con 10% de descuento, para que al proyecto le vaya bien a los dos. No hay encierro: si no te rinde, hay garantía.' },
  { q: '¿Y si no tengo agenda digital?', a: 'Te la configuramos nosotros (Cal.com). Si ya usás una, la integramos. No necesitás cambiar lo que ya te funciona.' },
  { q: '¿Usás mis datos de pacientes?', a: 'Tus datos son tuyos. Solo los usamos para que tu empleado digital responda y agende por vos, con privacidad y sin venderlos a nadie.' },
  { q: '¿En qué países funciona?', a: 'Pensado para PYMES de LATAM, con tono voseo de la región. Si tu consultorio habla español, funciona.' },
]

// --- Social ---
export const SOCIALS = [
  { name: 'Instagram', handle: '@kingbytesnet', href: 'https://www.instagram.com/kingbytesnet/', icon: 'instagram' },
  { name: 'X (Twitter)', handle: '@kingbytesnet', href: 'https://x.com/kingbytesnet', icon: 'x' },
  { name: 'TikTok', handle: '@kingbytesnet', href: 'https://www.tiktok.com/@kingbytesnet', icon: 'tiktok' },
  { name: 'Facebook', handle: 'Kingbytes Network', href: 'https://www.facebook.com/profile.php?id=61588649617226', icon: 'facebook' },
]
