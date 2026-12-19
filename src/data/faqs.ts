import { contact, insuranceNote, prices, session } from './site'

export interface Faq {
  question: string
  answer: string
  /** Abierta por defecto (precio visible sin hacer clic) */
  open?: boolean
  /** Fragmento exacto de la respuesta que se convierte en enlace directo a WhatsApp */
  waLinkText?: string
}

/* Inicio (/) */
export const homeFaqs: Faq[] = [
  {
    question: '¿Necesito saber exactamente qué me pasa para ir a terapia?',
    answer:
      'No. Puedes acudir aunque no tengas claro qué está ocurriendo. Parte del proceso consiste precisamente en comprender tu situación y definir qué necesitas trabajar.',
  },
  {
    question: '¿La terapia es presencial o en línea?',
    answer:
      'Ofrezco atención presencial en mi consultorio en San José y en línea, según disponibilidad. Para terapia de pareja recomiendo la modalidad presencial.',
  },
  {
    question: '¿Cuánto dura una sesión?',
    answer: `La sesión individual dura ${session.duracion.individual} minutos y la de pareja, ${session.duracion.pareja} minutos.`,
  },
  {
    // Redactada como se busca: "cuánto cuesta un psicólogo en Costa Rica" (va también al JSON-LD FAQPage y a llms.txt)
    question: '¿Cuánto cuesta una consulta con psicóloga en Costa Rica?',
    answer: `La terapia individual tiene un valor de ${prices.individual} por sesión. Las sesiones de pareja o familiares, ${prices.pareja} por sesión.`,
    open: true,
  },
  {
    question: '¿Aceptan seguros médicos?',
    answer: `Trabajo por reembolso. ${insuranceNote}`,
    open: true,
  },
  {
    question: '¿La primera sesión es diferente?',
    answer:
      'Sí. Primero nos presentamos y te leo el consentimiento informado, que es como un contrato: explica mi forma de trabajo y las normas de las sesiones. Después conversamos sobre la razón por la que decidiste iniciar el proceso.',
  },
  {
    question: '¿Puedo asistir a terapia de pareja?',
    answer:
      'Sí. La terapia de pareja ofrece un espacio profesional y neutral para trabajar aspectos de la relación, la comunicación y los conflictos recurrentes.',
  },
  {
    question: '¿Qué pasa si llego tarde? ¿Hay política de cancelación?',
    answer: `Si llegas más de ${session.tardanza.minutos} minutos tarde, la cita se cancela y hay que reprogramarla, con un costo de ${session.tardanza.costo}. La política completa te la explico en la primera sesión, cuando leemos el consentimiento informado, y luego te la envío por correo.`,
  },
  {
    question: '¿Cómo puedo agendar?',
    answer: `Escríbeme directamente por WhatsApp al ${contact.phoneDisplay} para consultar disponibilidad y coordinar tu primera sesión.`,
    waLinkText: `WhatsApp al ${contact.phoneDisplay}`,
  },
]

export const parejaFaqs: Faq[] = [
  {
    question: '¿Cuánto dura una sesión de pareja?',
    answer: `La sesión de pareja dura ${session.duracion.pareja} minutos.`,
  },
  {
    question: '¿Tenemos que asistir los dos a todas las sesiones?',
    answer:
      'Lo habitual es que asistan ambos. Si en el proceso hace falta alguna sesión individual, se los indico.',
  },
  {
    question: '¿Y si mi pareja no quiere ir a terapia?',
    answer:
      'Puedes empezar en terapia individual para trabajar cómo te sientes en la relación y cómo te comunicas. Escríbeme y vemos la mejor opción para tu caso.',
  },
  {
    question: '¿La terapia de pareja se puede hacer en línea?',
    answer:
      'No es lo más recomendable. Para terapia de pareja recomiendo las sesiones presenciales, en mi consultorio en Barrio González Lahmann, San José.',
  },
]

export const ansiedadFaqs: Faq[] = [
  {
    question: '¿Cuántas sesiones necesito?',
    answer:
      'Depende de cada persona y de lo que estés viviendo. En las primeras sesiones definimos juntos los objetivos y una ruta de trabajo, y la vamos revisando en el camino.',
  },
  {
    question: '¿La terapia para la ansiedad se puede hacer en línea?',
    answer: 'Sí. Las sesiones en línea siguen el mismo enfoque y son igual de confidenciales.',
  },
  {
    question: '¿Recetas medicamentos?',
    answer:
      'No. Como psicóloga no receto medicamentos. Si en el proceso vemos que es necesario, te oriento para consultar con un médico o psiquiatra.',
  },
]

export const enLineaFaqs: Faq[] = [
  {
    question: '¿La terapia en línea funciona igual que la presencial?',
    answer:
      'Usamos el mismo enfoque y las mismas herramientas. Lo importante es contar con un espacio privado y una buena conexión.',
  },
  {
    question: '¿Por cuál plataforma son las sesiones en línea?',
    answer: `Normalmente por ${session.plataforma ?? 'videollamada'}. Antes de la sesión te comparto los datos para conectarte.`,
  },
  {
    question: '¿Cuánto dura una sesión en línea?',
    answer: `La sesión individual dura ${session.duracion.individual} minutos.`,
  },
  {
    question: '¿En qué idioma son las sesiones?',
    answer: 'Atiendo solo en español.',
  },
  {
    question: '¿Atiendes a personas fuera de San José?',
    answer: 'Sí. En línea atiendo a personas de todo Costa Rica.',
  },
  {
    question: '¿Puedo hacer terapia de pareja en línea?',
    answer:
      'No es lo más recomendable. Para terapia de pareja recomiendo las sesiones presenciales, en mi consultorio en San José. La terapia individual sí puede ser en línea.',
  },
]
