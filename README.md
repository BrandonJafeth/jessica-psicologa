# Dra. Jessica Ramírez Bustos — Psicóloga (sitio web)

Sitio estático en **Astro 5 + Tailwind CSS v4**, sin islas ni frameworks de JS, listo para **Cloudflare Pages**.
Dominio final: <https://jessicaramirezpsicologa.com>

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor local en `http://localhost:4321` |
| `npm run check` | `astro check` (tipos y plantillas) |
| `npm run build` | Genera `dist/` |
| `npm test` | Pruebas (vitest). Las de `tests/dist.test.ts` leen `dist/`: correr después de `npm run build` |
| `npm run preview` | Sirve `dist/` en local |

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Nombre, teléfono, dirección, horario, precios, redes, mensajes de WhatsApp, imágenes | `src/data/site.ts` |
| Títulos y descripciones SEO por página | `src/data/seo.ts` |
| Reseñas (agregar = añadir un objeto) | `src/data/reviews.json` |
| Preguntas frecuentes | `src/data/faqs.ts` |
| Colores, tipografías, estilos base | `src/styles/global.css` (`@theme`) |

Cuando la clienta confirme un dato pendiente, se cambia en `site.ts` y el sitio se actualiza solo:
- `session.duracionSesion` → aparece la pregunta 3 del FAQ y la línea bajo los precios.
- `session.plataforma` → la tarjeta "Videollamada" de terapia en línea menciona la plataforma.
- `google.geo` → se agrega `geo` al JSON-LD y el botón "Abrir en Waze".
- `google.mapEmbedUrl` → reemplazar por el `src` oficial de "Compartir → Insertar un mapa".
- `contact.email` → aparece en el JSON-LD (falta mostrarlo en el pie si se agrega).

## Deploy en Cloudflare Pages

- Build command: `npm run build` · Output: `dist` · Sin adaptador (`output: 'static'`).
- Las rutas se generan como `/ruta.html` (`build.format: 'file'`) y Cloudflare las sirve sin barra final (`/ruta`).
- `public/_headers`: caché inmutable para `/_astro/*` y cabeceras de seguridad.
- `public/_redirects`: `/agendar` → `/` y `/servicios` → `/#servicios` (301).
- **Manual en Cloudflare:** regla de redirección 301 `www.jessicaramirezpsicologa.com/*` → `https://jessicaramirezpsicologa.com/$1`.
- **Manual en Cloudflare:** activar Web Analytics (beacon sin cookies) desde el panel de Pages. Si no se activa,
  poner `analyticsEnabled = false` en `src/pages/privacidad.astro`.

### Dominio anterior (psicologajessicaramirezcr.com) — tarea manual

Si la clienta todavía lo controla, redirigirlo con 301 ruta por ruta (regla de Cloudflare o `_redirects` en ese proyecto):

```
/                                   https://jessicaramirezpsicologa.com/                                     301
/servicios/terapia-de-pareja        https://jessicaramirezpsicologa.com/terapia-de-pareja-san-jose          301
/servicios/conflictos-familiares    https://jessicaramirezpsicologa.com/terapia-de-pareja-san-jose          301
/servicios/trastornos-de-ansiedad   https://jessicaramirezpsicologa.com/psicologa-ansiedad-estres-san-jose  301
/servicios/ataques-de-panico        https://jessicaramirezpsicologa.com/psicologa-ansiedad-estres-san-jose  301
/servicios/manejo-del-estres        https://jessicaramirezpsicologa.com/psicologa-ansiedad-estres-san-jose  301
/servicios/regulacion-emocional     https://jessicaramirezpsicologa.com/psicologa-ansiedad-estres-san-jose  301
/servicios/*                        https://jessicaramirezpsicologa.com/#servicios                          301
/agendar                            https://jessicaramirezpsicologa.com/                                     301
```

## SEO y búsquedas con IA al publicar

Auditoría completa y plan priorizado: [docs/seo/FULL-AUDIT-REPORT.md](docs/seo/FULL-AUDIT-REPORT.md) · [docs/seo/ACTION-PLAN.md](docs/seo/ACTION-PLAN.md).

Lo mínimo el día del lanzamiento:

1. **Cloudflare → AI Crawl Control / Bots:** permitir los bots de búsqueda IA (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Google-Extended, Applebot). Cloudflare los bloquea por defecto en dominios nuevos.
2. **Cloudflare → Manage robots.txt:** desactivado, para que se sirva `public/robots.txt`.
3. **Cloudflare → Crawler Hints:** activado (IndexNow a Bing).
4. Comprobar que `/robots.txt`, `/sitemap-index.xml` y `/llms.txt` responden 200.
5. **Google Search Console** y **Bing Webmaster Tools** (importar desde GSC): enviar `/sitemap-index.xml`. ChatGPT y Copilot buscan con el índice de Bing.
6. Validar el JSON-LD en Rich Results Test y validator.schema.org.
7. Perfil de Google: enlazar el sitio y alinear el nombre. Después: Bing Places, Apple Business Connect y directorios con el mismo NAP.

`/llms.txt` se genera solo desde `src/data/site.ts`, `faqs.ts` y `seo.ts`: al cambiar precios, horario o teléfono ahí, se actualiza también.

## Tareas fuera del código (Brandon con la clienta)

1. **Google Business Profile:** agregar el sitio en "Añadir sitio web"; categoría "Psicólogo"; servicios; descripción con
   "psicóloga en San José"; más fotos (hoy 3); horario completo; revisar el pin (ver abajo); usar el mismo nombre que el
   sitio (hoy dice "Psicóloga Jessica Ramirez B." sin tilde).
2. **Google Search Console:** verificar el dominio y enviar `/sitemap-index.xml`.
3. Poner el dominio nuevo en Instagram, Facebook, HuliHealth y la publicidad.
4. Seguir pidiendo reseñas con el enlace corto "Pedir reseñas" del perfil, por WhatsApp.
5. Reseñas: a mano en `reviews.json` para el lanzamiento. Más adelante: Places API (máx. 5) o Business Profile API.

## Pendientes por confirmar con la clienta

- [ ] Duración de la sesión.
- [ ] Horario del jueves (hoy se publica lunes a viernes 9–6).
- [ ] Instagram profesional (¿`@_psicologa.jessica_ramirez` en vez de `@jess._ramirez07`?).
- [ ] Plataforma de las sesiones en línea (Meet / Zoom / WhatsApp).
- [ ] Línea de apoyo emocional adicional al 9-1-1 (solo si la aprueba y se verifica el número vigente).
- [ ] Aprobación de los textos de las 3 páginas de servicio (marcados con `<!-- Texto pendiente de aprobación de la clienta -->`).
- [ ] Código del embed oficial del mapa.
- [ ] **Coordenadas:** el pin del perfil (9.9534441, -84.1133451) queda ~5 km al noroeste de Barrio González Lahmann.
      No se usa `geo` ni Waze hasta confirmarlo; si está mal, corregirlo en Google Business.
- [ ] Acceso al dominio anterior para las redirecciones 301.
- [ ] **Foto de Jessica en alta resolución y sin marca de agua.** La actual mide 720×723 y trae el logo abajo a la
      izquierda; los recortes toman solo la parte superior para dejarlo fuera.
- [ ] Correo de contacto (si quiere publicar uno).
