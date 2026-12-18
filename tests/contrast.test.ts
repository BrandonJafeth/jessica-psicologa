import { describe, expect, it } from 'vitest'

/** Fórmula WCAG 2.x de luminancia relativa y razón de contraste */
const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const f = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
export const ratio = (a: string, b: string) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}
/** Color resultante de un texto con opacidad sobre un fondo */
export const mix = (fg: string, bg: string, alpha: number) => {
  const c = [1, 3, 5].map((i) => {
    const f = parseInt(fg.slice(i, i + 2), 16)
    const b = parseInt(bg.slice(i, i + 2), 16)
    return Math.round(f * alpha + b * (1 - alpha))
      .toString(16)
      .padStart(2, '0')
  })
  return `#${c.join('')}`
}

const C = {
  primary: '#77658F',
  primaryStrong: '#65517E',
  background: '#FAF8FC',
  surface: '#FFFFFF',
  lavender: '#E9E1F3',
  mint: '#D8EEE7',
  yellow: '#F8E8B8',
  pink: '#F4DFE7',
  foreground: '#383343',
  muted: '#706879',
  whatsapp: '#25D366',
}

// Parejas texto/fondo que el sitio usa como texto normal (≥ 4.5:1)
const used: [string, string, string][] = [
  ['foreground', 'background', 'texto general'],
  ['foreground', 'surface', 'tarjetas'],
  ['foreground', 'lavender', 'secciones lavanda / pie'],
  ['foreground', 'mint', 'secciones menta'],
  ['foreground', 'pink', 'aviso de emergencia'],
  ['foreground', 'yellow', 'franja de seguros / chips'],
  ['muted', 'background', 'texto secundario'],
  ['muted', 'surface', 'texto secundario en tarjetas'],
  ['primary', 'background', 'enlaces y eyebrows'],
  ['primary', 'surface', 'enlaces en tarjetas'],
  ['primaryStrong', 'lavender', 'enlaces/eyebrows sobre lavanda'],
  ['primaryStrong', 'mint', 'enlaces/eyebrows sobre menta'],
  ['surface', 'primary', 'botón primario'],
  ['surface', 'primaryStrong', 'botón primario hover'],
  ['foreground', 'whatsapp', 'botón flotante'],
]

describe('Contraste WCAG AA (A3 / E16)', () => {
  for (const [fg, bg, use] of used) {
    it(`${fg} sobre ${bg} (${use}) ≥ 4.5:1`, () => {
      expect(ratio(C[fg as keyof typeof C], C[bg as keyof typeof C])).toBeGreaterThanOrEqual(4.5)
    })
  }

  it('eyebrow: primary-strong sobre la pill lavanda/70 (sobre background) y sobre la pill blanca/70 (sobre pastel) ≥ 4.5:1', () => {
    // primary (#77658F) sobre la pill da 4.3:1: por eso el eyebrow usa primary-strong
    expect(ratio(C.primary, mix(C.lavender, C.background, 0.7))).toBeLessThan(4.5)
    expect(ratio(C.primaryStrong, mix(C.lavender, C.background, 0.7))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(C.primaryStrong, mix(C.surface, C.lavender, 0.7))).toBeGreaterThanOrEqual(4.5)
    expect(ratio(C.primaryStrong, mix(C.surface, C.mint, 0.7))).toBeGreaterThanOrEqual(4.5)
  })

  it('texto con opacidad: foreground/80 sobre background, foreground/85 sobre lavanda y menta', () => {
    expect(ratio(mix(C.foreground, C.background, 0.8), C.background)).toBeGreaterThanOrEqual(4.5)
    expect(ratio(mix(C.foreground, C.lavender, 0.85), C.lavender)).toBeGreaterThanOrEqual(4.5)
    expect(ratio(mix(C.foreground, C.mint, 0.85), C.mint)).toBeGreaterThanOrEqual(4.5)
  })

  it('foco y bordes de componentes ≥ 3:1 (1.4.11)', () => {
    for (const bg of [C.background, C.surface, C.lavender, C.mint, C.pink]) {
      expect(ratio(C.primaryStrong, bg)).toBeGreaterThanOrEqual(3)
    }
    expect(ratio(C.primary, C.lavender)).toBeGreaterThanOrEqual(3) // borde del botón secundario sobre lavanda
  })

  it('las combinaciones prohibidas siguen por debajo de 4.5 (por eso no se usan)', () => {
    expect(ratio(C.primary, C.lavender)).toBeLessThan(4.5)
    expect(ratio(C.muted, C.mint)).toBeLessThan(4.5)
  })
})
