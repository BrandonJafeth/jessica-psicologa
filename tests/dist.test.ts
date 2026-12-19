/**
 * Pruebas sobre el HTML generado (correr después de `npm run build`).
 * E12: un solo <h1>, sin href="#" ni /agendar, enlaces internos y anclas válidos,
 * WhatsApp directo con el mensaje de cada página, combinaciones de color prohibidas, JSON-LD y sitemap.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parse, type HTMLElement } from 'node-html-parser'
import { seo } from '../src/data/seo'
import { waLink } from '../src/data/site'

const DIST = join(__dirname, '..', 'dist')
const hasDist = existsSync(join(DIST, 'index.html'))

const pages = readdirSync(hasDist ? DIST : __dirname).filter((f) => f.endsWith('.html'))
const docs = Object.fromEntries(pages.map((f) => [f, parse(readFileSync(join(DIST, f), 'utf-8'))]))

const routeOf = (file: string) => (file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`)
const fileOf = (path: string) => (path === '/' ? 'index.html' : `${path.replace(/^\//, '')}.html`)

const waKeyByFile: Record<string, Parameters<typeof waLink>[0]> = {
  'index.html': 'inicio',
  'terapia-de-pareja-san-jose.html': 'pareja',
  'psicologa-ansiedad-estres-san-jose.html': 'ansiedad',
  'terapia-psicologica-en-linea-costa-rica.html': 'enLinea',
  'privacidad.html': 'inicio',
  '404.html': 'inicio',
}

describe.skipIf(!hasDist)('HTML generado en dist/', () => {
  it('existen las 6 páginas', () => {
    expect(pages.sort()).toEqual(Object.keys(waKeyByFile).sort())
  })

  for (const file of Object.keys(waKeyByFile)) {
    describe(file, () => {
      const doc = () => docs[file]

      it('tiene exactamente un <h1>', () => {
        expect(doc().querySelectorAll('h1')).toHaveLength(1)
      })

      it('título y descripción de seo.ts', () => {
        const entry = Object.values(seo).find((s) => fileOf(s.path) === file)!
        expect(doc().querySelector('title')?.text).toBe(entry.title)
        expect(doc().querySelector('meta[name="description"]')?.getAttribute('content')).toBe(entry.description)
      })

      it('sin href vacíos, "#" ni /agendar', () => {
        for (const a of doc().querySelectorAll('a')) {
          const href = a.getAttribute('href')
          expect(href, a.outerHTML.slice(0, 120)).toBeTruthy()
          expect(href).not.toBe('#')
          expect(href).not.toMatch(/^(https?:\/\/[^/]*)?\/agendar/)
        }
      })

      it('enlaces internos y anclas apuntan a destinos reales', () => {
        for (const a of doc().querySelectorAll('a')) {
          const href = a.getAttribute('href')!
          if (!href.startsWith('/') && !href.startsWith('#')) continue
          const [path, hash] = href.startsWith('#') ? [routeOf(file), href.slice(1)] : href.split('#')
          const target = fileOf(path || '/')
          expect(docs[target], `${href} en ${file}`).toBeDefined()
          if (hash) expect(docs[target].getElementById(hash), `#${hash} en ${target}`).not.toBeNull()
        }
      })

      it('todos los enlaces de WhatsApp abren wa.me directo con el mensaje de la página', () => {
        const wa = doc()
          .querySelectorAll('a')
          .filter((a) => /wa\.me|whatsapp\.com/.test(a.getAttribute('href') ?? ''))
        expect(wa.length).toBeGreaterThan(0)
        for (const a of wa) {
          const href = a.getAttribute('href')
          if (!(file === 'index.html' && href === waLink('charlas'))) expect(href).toBe(waLink(waKeyByFile[file]))
          expect(a.getAttribute('target')).toBe('_blank')
          expect(a.getAttribute('rel')).toContain('noopener')
        }
      })

      it('charlas y talleres tiene su propio enlace de WhatsApp, solo en Inicio', () => {
        const n = doc().querySelectorAll('a').filter((a) => a.getAttribute('href') === waLink('charlas')).length
        expect(n).toBe(file === 'index.html' ? 1 : 0)
      })

      it('imágenes con alt y dimensiones', () => {
        for (const img of doc().querySelectorAll('img')) {
          expect(img.hasAttribute('alt'), img.outerHTML.slice(0, 120)).toBe(true)
          expect(img.getAttribute('width')).toBeTruthy()
          expect(img.getAttribute('height')).toBeTruthy()
        }
      })

      it('no usa text-primary ni text-muted directamente sobre lavanda/menta/rosa/vainilla', () => {
        const pastel = /(^|\s)(bg-lavender|bg-mint|bg-pink|bg-yellow)(\/\d+)?(\s|$)/
        const solid = /(^|\s)(card|bg-surface|bg-background|btn-secondary)(\s|$)/
        const bad: string[] = []
        for (const el of doc().querySelectorAll('[class]')) {
          const cls = ` ${el.getAttribute('class')} `
          if (!/ text-(primary|muted) /.test(cls)) continue
          if (el.tagName === 'svg' || el.closest('svg')) continue // íconos decorativos: aria-hidden
          let node: HTMLElement | null = el
          while (node) {
            const c = node.getAttribute?.('class') ?? ''
            if (solid.test(c)) break
            if (pastel.test(c) || / on-pastel /.test(` ${c} `)) {
              bad.push(el.outerHTML.slice(0, 140))
              break
            }
            node = node.parentNode as HTMLElement | null
          }
        }
        expect(bad).toEqual([])
      })

      it('no usa el título "Dra." (Jessica es licenciada)', () => {
        expect(doc().outerHTML).not.toMatch(/\bDra\b|\bDoctora\b|honorificPrefix/)
      })

      it('JSON-LD válido con el negocio', () => {
        const scripts = doc().querySelectorAll('script[type="application/ld+json"]')
        expect(scripts).toHaveLength(1)
        const data = JSON.parse(scripts[0].text)
        const types = data['@graph'].map((n: { '@type': unknown }) => JSON.stringify(n['@type']))
        expect(types.some((t: string) => t.includes('MedicalBusiness'))).toBe(true)
        expect(JSON.stringify(data)).not.toMatch(/AggregateRating|"Review"/)
        if (file.startsWith('terapia') || file.startsWith('psicologa')) {
          expect(types).toContain('"BreadcrumbList"')
          expect(types).toContain('"FAQPage"')
        }
      })
    })
  }

  it('el sitemap lista las 5 páginas indexables con el dominio final', () => {
    const xml = readFileSync(join(DIST, 'sitemap-0.xml'), 'utf-8')
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort()
    expect(locs).toEqual(
      [
        'https://jessicaramirezpsicologa.com/',
        'https://jessicaramirezpsicologa.com/privacidad',
        'https://jessicaramirezpsicologa.com/psicologa-ansiedad-estres-san-jose',
        'https://jessicaramirezpsicologa.com/terapia-de-pareja-san-jose',
        'https://jessicaramirezpsicologa.com/terapia-psicologica-en-linea-costa-rica',
      ].sort(),
    )
  })

  it('el sitemap no declara lastmod con la fecha del build', () => {
    expect(readFileSync(join(DIST, 'sitemap-0.xml'), 'utf-8')).not.toContain('<lastmod>')
  })

  it('los íconos declarados existen en el propio sitio', () => {
    const icons = docs['index.html'].querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]')
    expect(icons.length).toBeGreaterThanOrEqual(3)
    for (const l of icons) expect(existsSync(join(DIST, l.getAttribute('href')!)), l.getAttribute('href')).toBe(true)
  })

  it('el año del © es el actual', () => {
    expect(docs['index.html'].querySelector('footer')?.text).toContain(`© ${new Date().getFullYear()}`)
  })
})

describe.skipIf(!hasDist)('Archivos para buscadores y asistentes de IA', () => {
  it('llms.txt existe y trae NAP, precios y enlace de WhatsApp desde site.ts', () => {
    const txt = readFileSync(join(DIST, 'llms.txt'), 'utf-8')
    expect(txt).toContain('Psicóloga Jessica Ramírez B.')
    expect(txt).not.toMatch(/\bDra\b/)
    expect(txt).toContain('6059-8765')
    expect(txt).toContain('₡33.000')
    expect(txt).toContain('₡40.000')
    expect(txt).toContain(waLink('inicio'))
    expect(txt).toContain('9-1-1')
  })
  it('robots.txt permite rastreo y declara el sitemap', () => {
    const txt = readFileSync(join(DIST, 'robots.txt'), 'utf-8')
    expect(txt).not.toMatch(/Disallow:\s*\/\s*$/m)
    expect(txt).toContain('Sitemap: https://jessicaramirezpsicologa.com/sitemap-index.xml')
    expect(txt).toContain('OAI-SearchBot')
  })
})
