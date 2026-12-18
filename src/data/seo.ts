import { prices } from './site'

/** Títulos y descripciones por página (E8). Un test falla si un título pasa de 60 o una descripción de 155. */
export const seo = {
  inicio: {
    path: '/',
    title: 'Jessica Ramírez | Psicóloga en San José | Terapia en línea',
    description:
      // "desde ₡33.000": apunta a "psicólogos Costa Rica precios" y "cuánto cuesta un psicólogo en Costa Rica"
      `Psicóloga clínica en San José para adultos y parejas. Terapia presencial y en línea desde ${prices.individual}. 5,0 ★ en Google. Escríbeme por WhatsApp.`,
  },
  pareja: {
    path: '/terapia-de-pareja-san-jose',
    title: 'Terapia de pareja en San José | Psicóloga Jessica Ramírez',
    description:
      'Mejora la comunicación y resuelve conflictos con terapia de pareja presencial en San José. ₡40.000 por sesión. Agenda por WhatsApp.',
  },
  ansiedad: {
    path: '/psicologa-ansiedad-estres-san-jose',
    title: 'Ansiedad y estrés: psicóloga en San José | Jessica Ramírez',
    description:
      'Terapia para ansiedad, estrés y ataques de pánico con enfoque cognitivo conductual. Presencial en San José o en línea.',
  },
  enLinea: {
    path: '/terapia-psicologica-en-linea-costa-rica',
    // "psicólogo(s) en Costa Rica" (~1.900/mes): la página en línea es la que atiende a todo el país
    title: 'Psicóloga en línea en Costa Rica | Jessica Ramírez',
    description:
      'Sesiones de psicología en línea para todo Costa Rica. Psicóloga colegiada (10831), enfoque cognitivo conductual. Agenda por WhatsApp.',
  },
  privacidad: {
    path: '/privacidad',
    title: 'Política de privacidad | Psicóloga Jessica Ramírez',
    description:
      'Cómo se manejan tus datos en el sitio de la Dra. Jessica Ramírez Bustos, psicóloga en San José.',
  },
  notFound: {
    path: '/404',
    title: 'Página no encontrada | Psicóloga Jessica Ramírez',
    description: 'Esta página no existe. Vuelve al inicio o escribe por WhatsApp a la Dra. Jessica Ramírez.',
  },
} as const
