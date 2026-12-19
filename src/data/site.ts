/**
 * Fuente única de datos del negocio (A6).
 * NAP, precios, horario, redes y enlaces de WhatsApp salen SIEMPRE de aquí.
 */

export const site = {
  domain: 'https://jessicaramirezpsicologa.com',
  brand: 'Psicóloga Jessica Ramírez B.',
  shortName: 'Jessica Ramírez B.',
  description:
    'Psicóloga clínica en San José para adultos y parejas. Terapia presencial y en línea. 5,0 ★ en Google. Escríbeme por WhatsApp.',
  tagline: 'Un espacio seguro para sanar, comprenderte y volver a conectar contigo.',
  locale: 'es-CR',
  ogLocale: 'es_CR',
  themeColor: '#FAF8FC',
  privacyUpdated: '18 de diciembre de 2026',
} as const

/* ── NAP: escribir IDÉNTICO en todo el sitio ── */
export const professional = {
  /** Igual que en su perfil de Google. Es licenciada: no usar "Dra." (el logo la trae, pero es una imagen) */
  name: 'Psicóloga Jessica Ramírez B.',
  /** Nombre completo, como aparece en el Colegio: solo para textos legales y datos estructurados */
  personName: 'Jessica Ramírez Bustos',
  profession: 'Psicóloga clínica',
  degree: 'Licenciada en Psicología',
  code: '10831',
  college: 'Colegio de Profesionales en Psicología de Costa Rica',
  university: 'Universidad Católica de Costa Rica',
  /** Año en que se graduó y empezó a dar terapia, según Jessica. Se publica el año, no "X años", para que no caduque */
  since: 2017,
  approach: 'Terapia Cognitivo Conductual',
  /**
   * Nombre y año según su currículum (diciembre de 2026), de la más reciente a la más antigua.
   * `page`: página de servicio en cuya tarjeta de presentación también aparece.
   */
  certifications: [
    { name: 'Regulación emocional para pacientes con estrés postraumático o trauma', year: 2024 },
    { name: 'Intervención contextual en la ansiedad', year: 2024, page: 'ansiedad' },
    { name: 'Idoneidad mental para trabajar en centros educativos públicos y privados (EIMCAI)', year: 2024 },
    { name: 'Evaluación de idoneidad mental para solicitantes de adopción (EIMPSA)', year: 2023 },
    { name: 'Prevención, detección y tratamiento de los trastornos de la conducta alimentaria', year: 2022 },
    { name: 'Terapia focalizada en las emociones para parejas', year: 2021, page: 'pareja' },
    { name: 'Abordaje cognitivo conductual del trastorno de ansiedad generalizada', year: 2019, page: 'ansiedad' },
  ],
} as const

export const contact = {
  /** Como se muestra en textos */
  phoneDisplay: '6059-8765',
  /** Formato internacional (JSON-LD) */
  phoneIntl: '+506 6059 8765',
  /** Para enlaces tel: */
  phoneHref: 'tel:+50660598765',
  address: 'San José, Barrio González Lahmann, de la antigua Casa Matute 200 m este y 100 m sur',
  streetAddress: 'Barrio González Lahmann, de la antigua Casa Matute 200 m este y 100 m sur',
  neighborhood: 'Barrio González Lahmann',
  city: 'San José',
  region: 'San José',
  country: 'CR',
  /** Confirmado por Jessica. Sale en el pie, Ubicación y contacto, privacidad, JSON-LD y llms.txt */
  email: 'jessicaramirezpsicologa@gmail.com',
  emailHref: 'mailto:jessicaramirezpsicologa@gmail.com',
  emergencyHref: 'tel:911',
} as const

export const hours = {
  // Confirmado por Jessica
  lines: [
    { days: 'Lunes a viernes', time: '9:00 a. m. – 6:00 p. m.' },
    { days: 'Sábado', time: '9:00 a. m. – 2:00 p. m.' },
    { days: 'Domingo', time: 'cerrado' },
  ],
  schema: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '14:00' },
  ],
} as const

/* Precios como strings con punto de miles (no Intl) */
export const prices = {
  individual: '₡33.000',
  pareja: '₡40.000',
  range: '₡33.000 – ₡40.000',
} as const

export const session = {
  /** Minutos, confirmados por Jessica. TODO: confirmar si la sesión familiar dura lo mismo que la de pareja */
  duracion: { individual: 45, pareja: 90 },
  /** La que usa normalmente, según Jessica. Si es null se dice solo "videollamada" */
  plataforma: 'Google Meet' as string | null,
  /** Llegadas tarde, según Jessica: pasados estos minutos la cita se cancela y reprogramarla tiene costo */
  tardanza: { minutos: 10, costo: '₡10.000' },
}

/** Jessica confirmó que NO está afiliada a aseguradoras: el paciente paga y luego pide el reembolso */
export const insuranceNote =
  'No estoy afiliada a aseguradoras: pagas la sesión y luego solicitas el reembolso a tu seguro. Consulta la cobertura de tu plan antes de agendar.'

/**
 * Logos de las aseguradoras (public/seguros), tomados del sitio anterior de la clienta. Son solo la silueta (canal alfa) y se tiñen con CSS en el tono de la
 * paleta, para que no compitan con el diseño. Alto distinto por peso óptico: ASSA es una masa sólida, Pan-American es fino.
 * Hoy NO se muestran: Jessica trabaja por reembolso, sin afiliación, y los logos darían a entender un convenio.
 */
export const insurerLogos = [
  { name: 'ASSA Compañía de Seguros', src: '/seguros/assa.webp', ratio: '427 / 108', heightClass: 'h-6 sm:h-7' },
  { name: 'Pan-American Life Insurance de Costa Rica', src: '/seguros/pan-american-life.webp', ratio: '421 / 108', heightClass: 'h-[1.875rem] sm:h-9' },
] as const

/**
 * Perfil de Google de Jessica: es un "negocio de área de servicio" (dirección oculta, sin pin ni
 * "Cómo llegar"). Por eso las reseñas enlazan a su perfil y las indicaciones van a las coordenadas del consultorio.
 * Consultorio: edificio de Tree Armonioso San José (Plus Code WWHJ+3R7, González Lahmann), pin que dio Brandon el 17/12/2026.
 */
const consultorio = { lat: 9.9276749, lng: -84.0679643 }

export const google = {
  rating: '5,0',
  reviewCount: 33,
  mapsUrl: 'https://maps.google.com/?cid=15237655901878390056',
  /** Indicaciones en Google Maps hasta el consultorio (el perfil de Jessica no ofrece "Cómo llegar") */
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${consultorio.lat},${consultorio.lng}`,
  /** Mapa por coordenadas. Si Jessica muestra la dirección en su perfil, cambiar por "Compartir → Insertar un mapa" */
  mapEmbedUrl: `https://maps.google.com/maps?q=${consultorio.lat},${consultorio.lng}&z=17&hl=es&output=embed`,
  geo: consultorio as { lat: number; lng: number } | null,
}

export const social = {
  facebook: 'https://www.facebook.com/psicoayuda.familia.pareja',
  // Cuenta profesional, confirmada
  instagram: 'https://www.instagram.com/_psicologa.jessica_ramirez/',
  tiktok: 'https://www.tiktok.com/@jessica.ramrez.psi',
} as const

/* ── WhatsApp (E3) ── */
export const whatsapp = {
  number: '50660598765',
  messages: {
    inicio: 'Hola, me gustaría agendar una cita con la psicóloga Jessica Ramírez',
    pareja: 'Hola, me gustaría agendar una cita de terapia de pareja con la psicóloga Jessica Ramírez',
    ansiedad: 'Hola, me gustaría agendar una cita por ansiedad y estrés con la psicóloga Jessica Ramírez',
    enLinea: 'Hola, me gustaría agendar una cita de terapia en línea con la psicóloga Jessica Ramírez',
    charlas: 'Hola, me gustaría consultar por una charla o taller con la psicóloga Jessica Ramírez',
  },
  ariaLabel: 'Escribir por WhatsApp a la psicóloga Jessica Ramírez B. (se abre en una pestaña nueva)',
}

export type WaKey = keyof typeof whatsapp.messages

export const waLink = (key: WaKey = 'inicio') =>
  `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.messages[key])}`

/* ── Navegación (A7) ── */
export const nav = [
  { label: 'Sobre mí', hash: 'sobre-mi' },
  { label: 'Servicios', hash: 'servicios' },
  { label: 'Reseñas', hash: 'resenas' },
  { label: 'Preguntas', hash: 'preguntas' },
  { label: 'Contacto', hash: 'contacto' },
] as const

export const services = [
  {
    key: 'pareja',
    label: 'Terapia de pareja',
    href: '/terapia-de-pareja-san-jose',
    schemaName: 'Terapia de pareja',
  },
  {
    key: 'ansiedad',
    label: 'Ansiedad y estrés',
    href: '/psicologa-ansiedad-estres-san-jose',
    schemaName: 'Terapia para ansiedad y estrés',
  },
  {
    key: 'enLinea',
    label: 'Terapia en línea',
    href: '/terapia-psicologica-en-linea-costa-rica',
    schemaName: 'Terapia psicológica en línea',
  },
] as const

export type ServiceKey = (typeof services)[number]['key']

/* ── Imágenes (Cloudinary, f_auto,q_auto) ── */
const CLD = 'https://res.cloudinary.com/dkwvaxxdw/image/upload'

export const cld = (transform: string, path: string) => `${CLD}/${transform}/${path}`

const src = {
  jessica: 'v1797564204/jessica-ramirez-psicologa_fxde5x.jpg',
  consultorio: 'v1797564205/consultorio-jessica-ramirez_v6b2ba.jpg',
  espacio: 'v1797564206/espacio-consultorio-jessica-ramirez_k1h2gx.jpg',
  fachada: 'v1797564203/consultorio-afuera-jessica-ramirez_abaryg.jpg',
  imagotipo: 'v1797564056/imagotipojessica-ramirez-psicologa_jepabt.png',
  logotipo: 'v1797564055/logotipojessica-ramirez-psicologa_qokrqp.png',
  isotipo: 'v1797564057/isotipo-jessica-ramirez-psicologa_h08d3w.png',
  isologo: 'v1797564055/isologo-jessica-ramirez-psicologa_gx7v0c.jpg',
}

const localPhoto = (name: string) => ({
  src: `/fotos/${name}-1100.webp`,
  srcset: [560, 1100].map((w) => `/fotos/${name}-${w}.webp ${w}w`).join(', '),
})

export const images = {
  // Foto del hero: escena completa 3:4 (public/fotos), va a sangre y el recorte lo hace object-fit
  heroSrcset: (widths: number[]) => widths.map((w) => `/fotos/jessica-hero-${w}.webp ${w}w`).join(', '),
  hero: '/fotos/jessica-hero-864.webp',
  // Retrato de "Sobre mí" y de las páginas de servicio: recorte cuadrado local de la foto real en el consultorio
  sobreMiSrcset: [360, 540, 800].map((w) => `/fotos/jessica-sobre-mi-${w}.webp ${w}w`).join(', '),
  sobreMi: '/fotos/jessica-sobre-mi-540.webp',
  // Consultorio: versiones 4:3 locales, ampliadas y limpiadas a partir de los originales de Cloudinary (que son pequeños)
  consultorio: localPhoto('consultorio-sala'),
  espacio: localPhoto('consultorio-espacio'),
  fachada: localPhoto('consultorio-fachada'),
  logoHeader: cld('e_trim/c_scale,h_96/f_auto,q_auto', src.imagotipo),
  isotipoHeader: cld('e_trim/c_scale,h_80/f_auto,q_auto', src.isotipo),
  // Íconos locales (public/), hechos a partir del isotipo. /favicon.ico lo piden solos navegadores y buscadores
  favicon: '/favicon-96.png',
  appleTouch: '/apple-touch-icon.png',
  og: cld('c_fill,g_face,w_1200,h_630/f_jpg,q_auto', src.jessica),
  schemaLogo: cld('e_trim/f_png', src.isotipo),
  schemaImages: [
    cld('c_fill,g_face,w_1200,h_630/f_jpg,q_auto', src.jessica),
    cld('c_limit,w_1200/f_jpg,q_auto', src.consultorio),
    cld('c_limit,w_1200/f_jpg,q_auto', src.fachada),
  ],
}

/** Foto del hero (también se precarga desde BaseLayout en Inicio) */
export const heroImage = {
  srcset: images.heroSrcset([480, 864]),
  sizes: '(min-width: 1024px) 52vw, 100vw',
}

export const alts = {
  jessica: 'Jessica Ramírez B., psicóloga en San José',
  consultorio: 'Consultorio de la psicóloga Jessica Ramírez B. en Barrio González Lahmann, San José',
  espacio: 'Espacio de terapia del consultorio de psicología en San José',
  fachada: 'Fachada del consultorio de psicología en Barrio González Lahmann, San José',
}

export const credit = {
  label: 'Sitio web por Brandon Carrillo',
  href: 'https://brandoncarrillo.dev',
}
