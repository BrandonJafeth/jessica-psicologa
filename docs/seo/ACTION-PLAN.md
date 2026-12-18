# Plan de acción SEO / GEO

## Crítico: el día que se publica
- [ ] Cloudflare → **AI Crawl Control** (o *Security → Bots*): permitir los crawlers de búsqueda IA (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Google-Extended, Applebot). Si quieren bloquear entrenamiento, bloquear solo GPTBot/ClaudeBot/CCBot, nunca los de búsqueda.
- [ ] Cloudflare → **Manage robots.txt**: desactivado (para que se use el `robots.txt` del sitio).
- [ ] Bot Fight Mode: si se activa, comprobar que no bloquee Googlebot/Bingbot (los "verified bots" deben pasar).
- [ ] Verificar `https://jessicaramirezpsicologa.com/robots.txt`, `/sitemap-index.xml` y `/llms.txt` responden 200.
- [ ] Redirección 301 `www` → dominio sin www.

## Alto: primera semana
- [ ] **Google Search Console:** verificar dominio, enviar `/sitemap-index.xml`, pedir indexación de las 4 páginas principales.
- [ ] **Bing Webmaster Tools:** importar desde Search Console y enviar el sitemap (alimenta ChatGPT Search y Copilot).
- [ ] Cloudflare → **Crawler Hints** activado (envía IndexNow a Bing/Yandex en cada cambio).
- [ ] **Google Business Profile:** sitio web, nombre "Dra. Jessica Ramírez Bustos — Psicóloga" (o el más cercano que permita la política de nombres), categoría principal "Psicólogo", secundarias "Psicoterapeuta" y "Consejero matrimonial" si aplican, servicios con precio, horario, revisar pin, 10+ fotos reales.
- [ ] Validar el JSON-LD en Rich Results Test y Schema Markup Validator (las 5 páginas).
- [x] Confirmar Instagram profesional y corregir `social.instagram` en `site.ts`.

## Medio: primer mes
- [ ] **Bing Places** y **Apple Business Connect** con el mismo NAP (Copilot, Siri, Apple Maps).
- [ ] Directorios con NAP idéntico: directorio de agremiados del Colegio, Doctoralia, HuliHealth, Páginas Amarillas CR; Facebook con el sitio enlazado.
- [ ] Llenar en `site.ts`: duración de sesión, plataforma en línea, horario del jueves.
- [ ] Responder todas las reseñas de Google; pedir nuevas por WhatsApp con el enlace corto (que mencionen el servicio con naturalidad).
- [ ] Foto profesional de alta resolución sin marca de agua → reemplazar en Cloudinary.

## Bajo: después del lanzamiento
- [ ] Con aprobación de la clienta: ampliar cada página de servicio (primera sesión, preguntas reales que recibe por WhatsApp).
- [ ] Publicaciones semanales en el perfil de Google.
- [ ] Revisar a los 30 días en Search Console: consultas, CTR, páginas sin indexar.
