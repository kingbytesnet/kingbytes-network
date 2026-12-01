// Contenido y enlaces de la landing. Fuente de verdad del copy:
// Core Projects/C.C Kingbytes (decisiones-2026-11-30.md, pricing.md, brand-guidelines.md, oferta-piloto.md).
// Trato de "usted", mercado Colombia, precios en COP con IVA incluido.
// REPORT es un ejemplo ilustrativo (no son resultados reales) hasta tener datos de pilotos.

const WHATSAPP_TEXT =
  '¡Hola! 👋 Quiero una demo de 10 minutos para mi negocio.'
export const WHATSAPP_URL = 'https://wa.me/573150993050?text=' + encodeURIComponent(WHATSAPP_TEXT)
export const NOTIFY_PREMIUM_URL =
  'https://wa.me/573150993050?text=' +
  encodeURIComponent('¡Hola! 👋 Quiero que me avisen cuando el plan Premium esté disponible.')
export const EMAIL = 'contact.kingbytesnet@gmail.com'
export const PHONE = '+57 315 099 3050'

export const NAV = [
  { label: 'El problema', href: '#problema' },
  { label: 'Producto', href: '#producto' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Piloto', href: '#piloto' },
  { label: 'Planes', href: '#planes' },
  { label: 'Preguntas', href: '#faq' },
]

// --- Hero ---
export const HERO_TRUST = [
  'Piloto de 30 días, sin permanencia',
  'Nada que instalar de su lado',
  'Hable con una persona, no con un ticket',
]

// --- Compromisos del servicio (animan count-up al entrar en viewport) ---
// Son términos de la oferta y de la garantía del piloto, no resultados obtenidos.
export const STATS = [
  { prefix: '', value: 24, suffix: '/7', label: 'de cobertura, sin feriados ni huecos' },
  { prefix: '<', value: 1, suffix: 'min', label: 'meta de respuesta, que medimos en el piloto con su línea base' },
  { prefix: '<', value: 2, suffix: 'días', label: 'de configuración inicial (onboarding)' },
  { prefix: '', value: 30, suffix: 'días', label: 'de piloto, con garantía de reembolso medible' },
]

// --- Problema ---
export const PROBLEMS = [
  { icon: '📵', title: 'El teléfono suena y nadie atiende', text: 'Fuera de horario, el fin de semana o cuando la recepción está ocupada, el mensaje o la llamada se pierden.' },
  { icon: '⏳', title: 'Responde en horas (o días)', text: 'Para cuando usted contesta, el paciente puede haber escrito a otra clínica.' },
  { icon: '🥶', title: 'Pacientes que no vuelven', text: 'Los que dejaron de venir no reciben un mensaje que los invite a regresar. Nadie les hace seguimiento.' },
  { icon: '📅', title: 'Agenda con huecos', text: 'Citas que se olvidan o se cancelan a último momento y quedan vacíos que nadie llena.' },
]

// --- Features (bento). soon: true => aún no está operativo ---
export const FEATURES = [
  { icon: 'message', title: 'Responde al instante, 24/7', text: 'Consultas de precios, horarios y ubicación en segundos, cualquier día y a cualquier hora, solo con la información que su clínica nos entrega.' },
  { icon: 'calendarCheck', title: 'Agenda y recordatorios', text: 'Agenda citas con confirmación y avisa 24 h y 2 h antes para ayudar a reducir las inasistencias.' },
  { icon: 'heart', title: 'Reactivación de pacientes', text: 'Mensajes a los pacientes que hace tiempo no vuelven, para invitarlos a retomar su cita.', soon: 'v1.1' },
  { icon: 'userCheck', title: 'Una persona siempre al mando', text: 'Lo complejo se escala a usted o a su recepción: consultas médicas, reclamos o cuando el paciente pide hablar con alguien.' },
  { icon: 'barChart', title: 'Reporte semanal', text: 'Citas agendadas, consultas atendidas y escalamientos de la semana, en un solo resumen.', soon: 'v1.1' },
  { icon: 'zap', title: 'Cero fricción para usted', text: 'No instala nada ni aprende tecnología. Nosotros nos encargamos de todo.' },
]

// --- Demo interactiva (pestañas) ---
export const DEMOS = [
  {
    id: 'agendar',
    label: 'Agendar cita',
    title: 'Responde y agenda en segundos',
    steps: [
      { who: 'user', text: 'Hola, ¿tienen cita para mañana en la tarde?' },
      { who: 'bot', text: '¡Hola! 👋 Sí, mañana hay disponibilidad a las 3:30 p. m. con la Dra. Pérez. ¿Se la reservo?' },
      { who: 'user', text: 'Sí, por favor 🙌' },
      { who: 'bot', text: 'Listo ✅ Quedó agendada. Le enviaré un recordatorio 24 h antes y otro 2 h antes.' },
    ],
  },
  {
    id: 'recordatorio',
    label: 'Recordatorio',
    title: 'Recordatorios antes de la cita',
    steps: [
      { who: 'bot', text: '🔔 Hola, le recordamos su cita de mañana a las 3:30 p. m. con la Dra. Pérez.' },
      { who: 'user', text: 'Gracias, ahí estaré.' },
      { who: 'bot', text: 'Con gusto. Si necesita algo más, escríbanos por aquí o le pasamos con recepción.' },
    ],
  },
  {
    id: 'reactivar',
    label: 'Reactivar pacientes',
    title: 'Invite de nuevo a quien dejó de venir',
    soon: 'v1.1',
    steps: [
      { who: 'bot', text: 'Hola María 👋 Hace unos meses que no nos visita. ¿Quiere retomar su control?' },
      { who: 'user', text: 'Sí, justo estaba pensando en volver.' },
      { who: 'bot', text: '¡Con gusto! Le dejo el enlace para elegir el día y la hora que le queden cómodos 📅' },
    ],
  },
]

// --- Pasos ---
export const STEPS = [
  { step: 'Paso 1', title: 'Demo de 10 minutos', text: 'Le muestro con su propia clínica cómo atiende el asistente. Si no le convence, no seguimos.' },
  { step: 'Paso 2', title: 'Onboarding en menos de 2 días', text: 'Configuramos todo con sus servicios, precios y horarios. Usted sigue trabajando normal.' },
  { step: 'Paso 3', title: 'Go-live y medición', text: 'Publicamos, capacitamos a su equipo 30 minutos y empezamos a medir respuestas, citas agendadas y escalamientos.' },
]

// --- Stack / integraciones (bento) ---
export const STACK = [
  { icon: 'message', name: 'WhatsApp Cloud API', desc: 'El canal oficial de Meta, sobre un número de WhatsApp Business dedicado.' },
  { icon: 'workflow', name: 'n8n', desc: 'Automatización auto-hospedada que conecta todo el flujo sin código.' },
  { icon: 'calendar', name: 'Cal.com', desc: 'Agenda y disponibilidad real de su equipo, integrada.' },
  { icon: 'sparkles', name: 'Modelo de lenguaje (IA)', desc: 'Respuestas naturales en español, con trato de usted por defecto. Usamos APIs de pago cuyos términos excluyen el entrenamiento con sus datos.' },
  { icon: 'zap', name: 'Cloudflare', desc: 'Procesamiento en la nube para atender 24/7, sin depender de un computador encendido.' },
  { icon: 'shield', name: 'Sus datos, suyos', desc: 'El asistente no recibe ni guarda historia clínica ni diagnósticos: solo datos de agenda. No vendemos sus datos.' },
]

// --- Comparativa ---
export const COMPARE_COLS = ['Opción', 'Responde 24/7', 'Conoce su negocio', 'Resultados medibles', 'Cercanía con el dueño']
export const COMPARE_ROWS = [
  { name: 'Recepcionista', vals: ['no', 'yes', 'no', 'yes'] },
  { name: 'Chatbot genérico', vals: ['yes', 'no', 'no', 'no'] },
  { name: 'Consultoría a medida', vals: ['no', 'no', 'no', 'no'] },
  { name: 'Kingbytes', vals: ['yes', 'yes', 'yes', 'yes'], highlight: true },
]

// --- Nichos ---
export const NICHES = [
  { tag: 'Foco actual', tagType: 'focus', title: 'Clínicas, dentistas y estéticas', text: 'El agente de WhatsApp que responde, agenda y envía recordatorios. La reactivación de pacientes llega próximamente.' },
  { tag: 'Próximamente', tagType: 'soon', title: 'Restaurantes y pizzerías', text: 'Voz con IA que toma pedidos por teléfono, sin perder una venta por llamada no atendida.' },
  { tag: 'Próximamente', tagType: 'soon', title: 'Profesionales independientes', text: 'Generador de propuestas: del brief a un PDF profesional, con seguimiento automático.' },
]

// --- Reporte (EJEMPLO ILUSTRATIVO: cifras inventadas, no son resultados reales) ---
export const REPORT = [
  { value: '96%', label: 'mensajes respondidos en menos de 1 min', hint: 'cifra de ejemplo' },
  { value: '74%', label: 'conversaciones sin intervención humana', hint: 'cifra de ejemplo' },
  { value: '38', label: 'citas agendadas por el asistente', hint: 'cifra de ejemplo' },
  { value: '12', label: 'escalamientos a recepción', hint: 'cifra de ejemplo' },
]

// --- Piloto (oferta-piloto.md) ---
export const PILOT = {
  price: 'COP 800.000',
  note: 'en total, IVA incluido, con la configuración inicial (setup) incluida',
  items: [
    'Respuesta automática 24/7 a preguntas frecuentes',
    'Agendamiento de citas con confirmación (Cal.com)',
    'Recordatorios automáticos 24 h y 2 h antes',
    'Escalamiento a una persona cuando el asistente no puede resolver',
    'Panel simple de citas agendadas y consultas',
    'Capacitación de 30 minutos y soporte por WhatsApp',
    'WhatsApp incluido hasta 1.000 conversaciones al mes',
  ],
  terms: [
    'Dura 30 días corridos desde el go-live. Sin permanencia.',
    'Si continúa en un plan mensual, los COP 800.000 se descuentan del primer mes y no hay cargo de setup adicional.',
    'El excedente de conversaciones de WhatsApp se factura al costo de Meta.',
  ],
}

// --- Garantía única del piloto (decisiones 4 y 16) ---
export const GUARANTEE_THRESHOLDS = [
  '95% de los mensajes respondidos en menos de 1 minuto, 24/7.',
  'Al menos 70% de las conversaciones resueltas sin intervención humana.',
  'Citas agendadas por el asistente registradas y verificables en el calendario.',
]

// --- Planes (pricing.md). Precios en COP, IVA incluido ---
export const PLANS = [
  {
    name: 'Starter',
    price: 'COP 1.200.000',
    period: '/mes',
    note: 'Lo esencial para atender y agendar',
    featured: true,
    flag: 'Disponible hoy',
    items: [
      { text: 'Respuesta automática 24/7' },
      { text: 'Agendamiento de citas' },
      { text: 'Recordatorios 24 h y 2 h' },
      { text: 'Escalamiento a una persona' },
      { text: 'Panel simple de citas y consultas' },
    ],
    cta: 'Elegir Starter',
  },
  {
    name: 'Pro',
    price: 'COP 2.000.000',
    period: '/mes',
    note: 'Todo Starter + reactivación y reportes',
    items: [
      { text: 'Todo lo del plan Starter' },
      { text: 'Reactivación de pacientes', soon: 'v1.1' },
      { text: 'Confirmar, cancelar o reprogramar por WhatsApp', soon: 'v1.1' },
      { text: 'Reporte semanal', soon: 'v1.1' },
    ],
    cta: 'Consultar Pro',
  },
  {
    name: 'Premium',
    price: 'COP 3.200.000',
    period: '/mes',
    note: 'Para clínicas con varias sedes. Precio de referencia, aún no se vende.',
    flag: 'Próximamente (v1.2)',
    soonPlan: true,
    items: [
      { text: 'Todo lo del plan Pro', soon: 'v1.2' },
      { text: 'Soporte prioritario', soon: 'v1.2' },
      { text: 'Multi-sede', soon: 'v1.2' },
      { text: 'Integración con CRM', soon: 'v1.2' },
      { text: 'Encuesta post-cita', soon: 'v1.2' },
    ],
    cta: 'Avisarme cuando esté',
    ctaHref: NOTIFY_PREMIUM_URL,
  },
]

export const SETUP_NOTE =
  'Setup único de COP 800.000, incluido en el piloto. Precios en COP, IVA incluido. WhatsApp incluido hasta 1.000 conversaciones al mes. Sin permanencia; contrato anual con 10% de descuento. Las funciones marcadas como “Próximamente” aún no están operativas y no se ofrecen como incluidas.'

// --- FAQ ---
export const FAQS = [
  { q: '¿Necesito saber de tecnología?', a: 'No. Nos encargamos de la configuración, la integración y la puesta en marcha. Usted solo nos entrega sus servicios, precios y horarios. No hay nada que instalar de su lado.' },
  { q: '¿Cuánto tarda en estar funcionando?', a: 'Menos de 2 días de onboarding desde que arrancamos. La demo son 10 minutos y el resto es configuración con sus datos.' },
  { q: '¿Qué pasa si el asistente responde algo mal?', a: 'Cuando no puede resolver una consulta (temas médicos, reclamos, datos que no tiene o si el paciente pide hablar con alguien), la escala a su recepción o a usted. El asistente no da consejos médicos ni diagnósticos.' },
  { q: '¿Me ato a un contrato largo?', a: 'No. El piloto dura 30 días y los planes mensuales no tienen permanencia. Si prefiere contrato anual, tiene 10% de descuento. Además, el piloto tiene garantía de reembolso medible, descrita arriba.' },
  { q: '¿Y si no tengo agenda digital?', a: 'Se la configuramos nosotros con Cal.com. Si ya usa una, vemos cómo integrarla. No necesita cambiar lo que ya le funciona.' },
  { q: '¿Qué datos de mis pacientes se usan?', a: 'Solo datos de agenda: nombre, teléfono, servicio y fecha de la cita. El asistente no recibe ni guarda historia clínica ni diagnósticos, y no vendemos datos a nadie. Puede leer más en nuestro aviso de privacidad.' },
  { q: '¿Cuántas conversaciones de WhatsApp incluye?', a: 'Hasta 1.000 conversaciones al mes. Si se pasa, el excedente se factura al costo de Meta.' },
  { q: '¿Dónde funciona?', a: 'Hoy atendemos clínicas, dentistas y centros estéticos en Colombia, en español y con trato de usted por defecto; el tono hacia los pacientes se configura por clínica.' },
]

// --- Social ---
export const SOCIALS = [
  { name: 'Instagram', handle: '@kingbytesnet', href: 'https://www.instagram.com/kingbytesnet/', icon: 'instagram' },
  { name: 'X (Twitter)', handle: '@kingbytesnet', href: 'https://x.com/kingbytesnet', icon: 'x' },
  { name: 'TikTok', handle: '@kingbytesnet', href: 'https://www.tiktok.com/@kingbytesnet', icon: 'tiktok' },
  { name: 'Facebook', handle: 'Kingbytes Network', href: 'https://www.facebook.com/profile.php?id=61588649617226', icon: 'facebook' },
]
