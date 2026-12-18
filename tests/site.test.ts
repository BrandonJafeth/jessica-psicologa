import { describe, expect, it } from 'vitest'
import { waLink, whatsapp, prices, contact, session } from '../src/data/site'
import { seo } from '../src/data/seo'
import { homeFaqs } from '../src/data/faqs'

const BRIEF_LINK =
  'https://wa.me/50660598765?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20cita%20con%20la%20psic%C3%B3loga%20Jessica%20Ram%C3%ADrez'

describe('WhatsApp (E3)', () => {
  it('el mensaje de inicio produce exactamente el enlace del brief', () => {
    expect(waLink('inicio')).toBe(BRIEF_LINK)
    expect(waLink()).toBe(BRIEF_LINK)
  })

  it('todos los enlaces van directo a wa.me con el número correcto', () => {
    for (const key of Object.keys(whatsapp.messages) as (keyof typeof whatsapp.messages)[]) {
      expect(waLink(key).startsWith('https://wa.me/50660598765?text=')).toBe(true)
      expect(decodeURIComponent(waLink(key).split('text=')[1])).toBe(whatsapp.messages[key])
    }
  })
})

describe('SEO (E8)', () => {
  for (const [key, page] of Object.entries(seo)) {
    it(`${key}: título ≤ 60 y descripción ≤ 155`, () => {
      expect(page.title.length).toBeLessThanOrEqual(60)
      expect(page.description.length).toBeLessThanOrEqual(155)
    })
  }
})

describe('Datos del negocio', () => {
  it('precios con punto de miles', () => {
    expect(prices.individual).toBe('₡33.000')
    expect(prices.pareja).toBe('₡40.000')
  })
  it('teléfono coherente', () => {
    expect(contact.phoneHref).toBe('tel:+50660598765')
    expect(contact.phoneDisplay).toBe('6059-8765')
  })
  it('correo coherente', () => {
    expect(contact.email).toBe('jessicaramirezpsicologa@gmail.com')
    expect(contact.emailHref).toBe(`mailto:${contact.email}`)
  })
  it('la pregunta de duración dice las dos duraciones', () => {
    expect(session.duracion).toEqual({ individual: 45, pareja: 90 })
    const faq = homeFaqs.find((f) => f.question === '¿Cuánto dura una sesión?')
    expect(faq?.answer).toContain('45 minutos')
    expect(faq?.answer).toContain('90 minutos')
  })
  it('las preguntas de precio y seguros están abiertas por defecto', () => {
    const open = homeFaqs.filter((f) => f.open).map((f) => f.question)
    expect(open).toEqual(['¿Cuánto cuesta una consulta con psicóloga en Costa Rica?', '¿Aceptan seguros médicos?'])
  })
})
