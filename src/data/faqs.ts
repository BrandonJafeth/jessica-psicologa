import { contact, prices, session } from './site'

export interface Faq {
  question: string
  answer: string
  /** Abierta por defecto (precio visible sin hacer clic) */
  open?: boolean
  /** Fragmento exacto de la respuesta que se convierte en enlace directo a WhatsApp */
  waLinkText?: string
}

/* Inicio (/) — la 3 solo existe si hay duración de sesión */
export const homeFaqs: Faq[] = [
  {
    question: '¿Necesito saber exactamente qué me pasa para ir a terapia?',
    answer:
      'No. Puedes acudir aunque no tengas claro qué está ocurriendo. Parte del proceso consiste precisamente en comprender tu situación y definir qué necesitas trabajar.',
  },
  {
    question: '¿La terapia es presencial o en línea?',
    answer: 'Ofrezco atención presencial en mi consultorio en San José y en línea, según disponibilidad.',
  },
  ...(session.duracionSesion != null
    ? [
        {
          question: '¿Cuánto dura una sesión?',
          answer: `Cada sesión dura ${session.duracionSesion} minutos.`,
        },
      ]
    : []),
  {
    // Redactada como se busca: "cuánto cuesta un psicólogo en Costa Rica" (va también al JSON-LD FAQPage y a llms.txt)
    question: '¿Cuánto cuesta una consulta con psicóloga en Costa Rica?',
    answer: `La terapia individual tiene un valor de ${prices.individual} por sesión. Las sesiones de pareja o familiares, ${prices.pareja} por sesión.`,
    open: true,
  },
  {
    question: '¿Aceptan seguros médicos?',
    answer: 'Sí, trabajo con ASSA y Pan-American Life. Consulta la cobertura de tu plan antes de agendar.',
    open: true,
  },
  {
    question: '¿La primera sesión es diferente?',
    answer:
      'La primera sesión permite conocer el motivo de consulta, explorar tu situación actual y comenzar a establecer los objetivos del proceso terapéutico.',
  },
  {
    question: '¿Puedo asistir a terapia de pareja?',
    answer:
      'Sí. La terapia de pareja ofrece un espacio profesional y neutral para trabajar aspectos de la relación, la comunicación y los conflictos recurrentes.',
  },
  {
    question: '¿Cómo puedo agendar?',
    answer: `Escríbeme directamente por WhatsApp al ${contact.phoneDisplay} para consultar disponibilidad y coordinar tu primera sesión.`,
    waLinkText: `WhatsApp al ${contact.phoneDisplay}`,
  },
]

export const parejaFaqs: Faq[] = [
  {
    question: '¿Tenemos que asistir los dos a todas las sesiones?',
    answer:
      'Lo habitual es que asistan ambos. Según el proceso, algunas sesiones pueden ser individuales; lo conversamos al definir la ruta de trabajo.',
  },
  {
    question: '¿Y si mi pareja no quiere ir a terapia?',
    answer:
      'Puedes empezar en terapia individual para trabajar cómo te sientes en la relación y cómo te comunicas. Escríbeme y vemos la mejor opción para tu caso.',
  },
  {
    question: '¿La terapia de pareja se puede hacer en línea?',
    answer: 'Sí. Ofrezco sesiones de pareja en línea por videollamada, según disponibilidad.',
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
    question: '¿Atiendes a personas fuera de San José?',
    answer: 'Sí. En línea atiendo a personas de todo Costa Rica.',
  },
  {
    question: '¿Puedo hacer terapia de pareja en línea?',
    answer: 'Sí. Ofrezco sesiones de pareja en línea por videollamada, según disponibilidad.',
  },
]
