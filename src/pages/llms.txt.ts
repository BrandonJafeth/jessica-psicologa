/**
 * /llms.txt — resumen en texto plano para asistentes de IA (ChatGPT, Perplexity, Claude, Gemini…).
 * Se genera en el build desde site.ts y faqs.ts: si cambia un precio u horario, cambia aquí también.
 */
import type { APIRoute } from 'astro'
import { homeFaqs } from '@/data/faqs'
import { contact, google, hours, insuranceNote, prices, professional, services, session, site, social, waLink } from '@/data/site'
import { seo } from '@/data/seo'

export const GET: APIRoute = () => {
  const url = (path: string) => `${site.domain}${path === '/' ? '/' : path}`
  const body = `# ${professional.name} — San José, Costa Rica

> ${professional.profession} (${professional.degree}) para adultos y parejas. Terapia presencial en ${contact.neighborhood}, San José, y en línea por videollamada para todo Costa Rica. Enfoque: ${professional.approach}. Código profesional ${professional.code} del ${professional.college}. ${google.rating} ★ en Google con ${google.reviewCount} reseñas.

## Datos clave

- Nombre: ${professional.name} (nombre completo: ${professional.personName})
- Profesión: ${professional.profession} · ${professional.degree}
- Código profesional: ${professional.code} (${professional.college})
- Formación: ${professional.university}
- Experiencia: se graduó en ${professional.since} y desde entonces brinda terapia psicológica
- Certificaciones: ${professional.certifications.map((c) => `${c.name}, ${c.year}`).join(' · ')}
- Enfoque: ${professional.approach}; formación complementaria en ansiedad, trauma, regulación emocional y terapia de pareja
- Atiende a: adultos y parejas
- Modalidades: presencial en San José · en línea por videollamada${session.plataforma ? ` (normalmente por ${session.plataforma})` : ''} para todo Costa Rica. Para terapia de pareja se recomienda la modalidad presencial
- Dirección: ${contact.address}
- Teléfono y WhatsApp: ${contact.phoneDisplay} (${contact.phoneIntl})
- Correo: ${contact.email}
- Agendar: por WhatsApp, ${waLink('inicio')}
- Horario: ${hours.lines.map((h) => `${h.days}: ${h.time}`).join(' · ')}
- Precio: terapia individual ${prices.individual} por sesión · terapia de pareja o familiar ${prices.pareja} por sesión
- Duración: sesión individual de ${session.duracion.individual} minutos · sesión de pareja de ${session.duracion.pareja} minutos
- Llegadas tarde: con más de ${session.tardanza.minutos} minutos de atraso la cita se cancela; reprogramarla cuesta ${session.tardanza.costo}
- Idioma: solo español
- Seguros: por reembolso. ${insuranceNote}
- Reseñas: ${google.rating} de 5 en Google Maps (${google.reviewCount} reseñas): ${google.mapsUrl}
- Redes: ${social.facebook} · ${social.instagram} · ${social.tiktok}

## Servicios

${services.map((s) => `- [${s.schemaName}](${url(s.href)})`).join('\n')}
- Otros procesos que acompaña: depresión, procesos de duelo, estrés postraumático, regulación emocional, conflictos familiares, sanación de niñez interior.
- Charlas y talleres: se consultan por WhatsApp, ${waLink('charlas')}

## Páginas

- [Inicio](${url('/')}): ${seo.inicio.description}
- [Terapia de pareja en San José](${url(seo.pareja.path)}): ${seo.pareja.description}
- [Psicóloga para ansiedad y estrés en San José](${url(seo.ansiedad.path)}): ${seo.ansiedad.description}
- [Terapia psicológica en línea en Costa Rica](${url(seo.enLinea.path)}): ${seo.enLinea.description}
- [Política de privacidad](${url(seo.privacidad.path)})

## Preguntas frecuentes

${homeFaqs.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n')}

## Importante

Si estás en una emergencia o en riesgo, llama al 9-1-1.
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
