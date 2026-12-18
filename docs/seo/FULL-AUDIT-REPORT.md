# Auditoría SEO + búsqueda con IA — jessicaramirezpsicologa.com

Fecha: 17 de diciembre de 2026 · Auditado en local (build de producción, antes de publicar) · 6 páginas
Tipo de negocio: **servicio local de salud** (psicóloga con consultorio físico en San José + atención en línea a todo Costa Rica)

## Puntuación estimada: 88 / 100

| Categoría | Peso | Nota | Comentario |
|---|---|---|---|
| SEO técnico | 22 % | 94 | Canonical, sitemap con lastmod, robots, 404 noindex, HTTPS/headers listos para Cloudflare |
| Contenido (E-E-A-T) | 23 % | 78 | Credenciales fuertes (código 10831, universidad, enfoque). Páginas de servicio de ~400–500 palabras |
| On-page | 20 % | 93 | Títulos ≤60 con "psicóloga" + "San José", un H1, H2 descriptivos, enlazado interno completo |
| Datos estructurados | 10 % | 96 | @graph enlazado: negocio, persona, sitio, página, servicio con precios en CRC, breadcrumb, FAQ |
| Rendimiento | 10 % | 90 | Lighthouse mobile 94–98 (local, sin brotli). CLS 0, TBT ≈0. LCP 2.1–2.9 s simulado |
| Búsqueda con IA (GEO) | 10 % | 88 | llms.txt, robots que permite bots de búsqueda IA, FAQ en texto y JSON-LD, datos atómicos |
| Imágenes | 5 % | 82 | Alt descriptivos, srcset, f_auto/q_auto. La foto principal es de baja resolución (720 px) |

Accesibilidad: axe-core WCAG 2.2 AA → 0 violaciones en las 6 páginas (375 y 1280 px). Lighthouse Accesibilidad 100.

## Lo que ya está bien

- **Intención de búsqueda resuelta por página:** "terapia de pareja San José", "psicóloga ansiedad San José", "psicóloga en línea Costa Rica" tienen URL, H1, título y descripción propios.
- **Precio visible** sin abrir nada (sección de precios + FAQ 4 y 5 abiertas). Es lo que más preguntan las personas y los asistentes.
- **NAP idéntico** en todo el sitio y en el JSON-LD (sale de `site.ts`).
- **Entidades claras para Google y la IA:** `MedicalBusiness` + `Person` (con credencial y `knowsAbout`) + `Offer` con precio en CRC + `Service` por página + `FAQPage`.
- **llms.txt** generado desde los mismos datos: un asistente puede leer en una sola petición quién es, dónde está, cuánto cuesta y cómo agendar.
- **robots.txt** permite explícitamente a OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Google-Extended, Applebot y demás.
- Sin AggregateRating propio (evita penalización por reseñas autoservidas).

## Hallazgos

### Alto
1. **Cloudflare puede bloquear los bots de IA por defecto.** Los dominios nuevos en Cloudflare traen activado el bloqueo de crawlers de IA y un "robots.txt administrado" que puede anteponer `Disallow` a GPTBot, ClaudeBot, etc. Si queda activo, el robots.txt del sitio no sirve. → Revisar *AI Crawl Control* y *Manage robots.txt* al publicar (ver ACTION-PLAN).
2. **ChatGPT y Copilot buscan con el índice de Bing.** Sin Bing Webmaster Tools el sitio tarda más en aparecer ahí. → Registrar el sitio en Bing (se importa desde Search Console) y activar IndexNow / Crawler Hints en Cloudflare.
3. **Google Business Profile sin enlace al sitio y con nombre distinto** ("Psicóloga Jessica Ramirez B.", sin tilde). Para el pack local y para Gemini/AI Overviews, el perfil y el sitio deben coincidir. El pin parece estar ~5 km fuera de Barrio González Lahmann.

### Medio
4. **Contenido de servicio algo corto** (~400–500 palabras). Para competir en "terapia de pareja San José" conviene, tras la aprobación de la clienta, sumar 2–3 preguntas reales por servicio y un párrafo de "qué esperar en la primera sesión" con datos concretos (duración, modalidad, plataforma).
5. **Faltan datos que las personas y la IA preguntan:** duración de la sesión, plataforma en línea, días exactos del jueves. Están como TODO en `site.ts`; al llenarlos aparecen solos en la página, el FAQ, el JSON-LD y llms.txt.
6. **Instagram sin confirmar** en `sameAs`. Un perfil equivocado debilita la entidad.
7. **Foto principal de 720 px con marca de agua** (recortada). Una foto profesional nítida mejora LCP percibido, Discover/imágenes y confianza.

### Bajo
8. LCP depende de un segundo origen (Cloudinary). Si tras publicar Lighthouse mobile baja de 95, servir la foto del hero desde el mismo dominio (astro:assets) ahorra la conexión extra.
9. Citas en directorios (NAP igual): Colegio de Profesionales en Psicología, Doctoralia, HuliHealth, Páginas Amarillas CR, Bing Places, Apple Business Connect.

## Búsqueda con IA (ChatGPT, Perplexity, Gemini, Claude): cómo la eligen

Los asistentes recomiendan a quien pueden **verificar en varias fuentes coincidentes**:
1. Perfil de Google y Bing Places completos, con el sitio enlazado y reseñas recientes que mencionen el servicio ("terapia de pareja", "ansiedad").
2. Un sitio con datos atómicos y citables: nombre, credencial, dirección, precio, horario y forma de agendar en texto plano (✔ ya está).
3. Menciones de terceros: directorio del Colegio, Doctoralia, medios locales, Facebook con el mismo NAP.
4. Acceso de rastreo: robots + Cloudflare sin bloqueo (punto 1).
