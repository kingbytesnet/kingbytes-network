// Contenido y enlaces de la landing. Fuente de verdad del copy:
// ../CoreProjects/Kingbytes.Core (CONTEXT.md, brand-guidelines.md, pricing.md, catálogo).

export const WHATSAPP_URL = 'https://wa.me/573151361062'
export const EMAIL = 'hola@kingbytes.network'

export const NAV = [
  { label: 'El problema', href: '#problema' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Planes', href: '#planes' },
  { label: 'Preguntas', href: '#faq' },
]

export const STATS = [
  { value: '<5', unit: 'min', label: 'en responder, antes de que el paciente elija a otro' },
  { value: '24/7', unit: '', label: 'sin feriados, sin horario de oficina, sin huecos' },
  { value: '-80', unit: '%', label: 'de no-shows con recordatorios automáticos' },
  { value: '0', unit: '', label: 'código que instalar: vos seguís atendiendo, nosotros el resto' },
]

export const PROBLEMS = [
  { icon: '📵', title: 'El teléfono suena y nadie atiende', text: 'Fuera de horario, en el fin de semana o cuando la recepción está ocupada, la llamada se pierde.' },
  { icon: '⏳', title: 'Respondés en horas (o días)', text: 'Para cuando contestás, el paciente ya eligió a otro. Si no respondés en menos de 5 minutos, lo más probable es que lo pierdas.' },
  { icon: '🥶', title: 'Pacientes fríos que no vuelven', text: 'Los que dejaron de venir no reciben un mensaje que los traiga de vuelta. Nadie los reactiva.' },
  { icon: '📅', title: 'Agenda con huecos y no-shows', text: 'Turnos que se olvidan, cancelan a último momento y quedan vacíos que nadie llena.' },
]

export const FEATURES = [
  { title: 'Responde al instante, 24/7', text: 'Consultas de precios, horarios y ubicación, en segundos y cualquier día.' },
  { title: 'Agenda citas y manda recordatorios', text: 'Confirma turnos y avisa 24h y 2h antes, para cortar los no-shows.' },
  { title: 'Reactiva pacientes fríos', text: 'Mensajes personalizados a los que no vuelven hace tiempo, para traerlos de nuevo.' },
  { title: 'Escala a humano cuando hace falta', text: 'Lo complejo llega a vos o a tu recepción. Nada de quedarte sin saber qué pasó.' },
]

export const STEPS = [
  { step: 'Paso 1', title: 'Demo de 10 minutos', text: 'Te muestro con tu propio consultorio cómo recupera pacientes. Si no te convence, no seguimos.' },
  { step: 'Paso 2', title: 'Onboarding en menos de 2 días', text: 'Configuro todo con tus servicios, precios y horarios. Vos seguís trabajando normal.' },
  { step: 'Paso 3', title: 'Go-live y cobrás tu tiempo de vuelta', text: 'Publicamos, te capacito 30 minutos y empezás a medir pacientes recuperados y horas ahorradas.' },
]

export const COMPARE_COLS = ['Opción', 'Responde 24/7', 'Conoce tu negocio', 'Resultados medibles', 'Cercanía con el dueño']

export const COMPARE_ROWS = [
  { name: 'Recepcionista', vals: ['no', 'yes', 'no', 'yes'] },
  { name: 'Chatbot genérico', vals: ['yes', 'no', 'no', 'no'] },
  { name: 'Consultora de $50k', vals: ['no', 'no', 'no', 'no'] },
  { name: 'Kingbytes', vals: ['yes', 'yes', 'yes', 'yes'], highlight: true },
]

export const NICHES = [
  { tag: 'Foco actual', tagType: 'focus', title: 'Clínicas, dentistas y estéticas', text: 'El agente de WhatsApp que agenda, recuerda y reactiva pacientes. Nuestro producto estrella.' },
  { tag: 'Próximamente', tagType: 'soon', title: 'Restaurantes y pizzerías', text: 'Voz IA que toma pedidos por teléfono y cobra tarjeta, sin perder ticket por llamada no atendida.' },
  { tag: 'Próximamente', tagType: 'soon', title: 'Profesionales liberales', text: 'Generador de presupuestos en 5 minutos: brief → PDF profesional + follow-ups automáticos.' },
]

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

export const FAQS = [
  { q: '¿Necesito saber de tecnología?', a: 'No. Yo me encargo de todo: configuración, integración y puesta en marcha. Vos solo me pasás tus servicios, precios y horarios.' },
  { q: '¿Cuánto tarda en estar funcionando?', a: 'Menos de 2 días desde que arrancamos. La demo son 10 minutos y el resto es configuración con tus datos.' },
  { q: '¿Qué pasa si el bot responde algo mal?', a: 'Siempre hay humano en el loop. Lo complejo se te escala a vos o a tu recepción, y yo monitoreo las respuestas para que nada se escape.' },
  { q: '¿Me ato a un contrato largo?', a: 'Trabajamos con contrato anual con 10% de descuento, para que al proyecto le vaya bien a los dos. No hay encierro: si no te rinde, hay garantía.' },
  { q: '¿Y si no tengo agenda digital?', a: 'Te la configuramos nosotros (Cal.com). Si ya usás una, la integramos. No necesitás cambiar lo que ya te funciona.' },
  { q: '¿Usás mis datos de pacientes?', a: 'Tus datos son tuyos. Solo los usamos para que tu empleado digital responda y agende por vos, con privacidad y sin venderlos a nadie.' },
]

export const SOCIALS = [
  { name: 'Instagram', handle: '@kingbytesnet', href: 'https://www.instagram.com/kingbytesnet/', icon: 'instagram' },
  { name: 'X (Twitter)', handle: '@kingbytesnet', href: 'https://x.com/kingbytesnet', icon: 'x' },
  { name: 'TikTok', handle: '@kingbytesnet', href: 'https://www.tiktok.com/@kingbytesnet', icon: 'tiktok' },
  { name: 'Facebook', handle: 'Kingbytes Network', href: 'https://www.facebook.com/profile.php?id=61588649617226', icon: 'facebook' },
]
