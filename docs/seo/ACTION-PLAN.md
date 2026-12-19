# Plan de acción SEO / GEO

Actualizado: 19 de diciembre de 2026

## Crítico
- [ ] **Redirigir el sitio viejo** (`psicologajessicaramirezcr.com`, en Netlify). **Bloqueado:** quien lo administra no responde.
      El dominio está en GoDaddy, creado el 6/7/2026 y vence el 6/7/2027. Primer paso: ver si la cuenta o el pago son de Jessica.
      Regla: `/*  https://jessicaramirezpsicologa.com/:splat  301!`. Las equivalencias ya están en `public/_redirects`.
- [ ] Después: verificar el dominio viejo en Search Console y usar **Configuración → Cambio de dirección**.
- [ ] Mantener pagado el dominio viejo al menos un año.

## Alto: esta semana
- [ ] Cloudflare: apagar **Email Address Obfuscation** (en *Security → Settings*, o *Scrape Shield*).
- [ ] Solicitar indexación de las 4 páginas principales en Search Console y en Bing.
- [ ] Crear perfiles en **Psychology Today Costa Rica** y **Psicología y Mente**, con el mismo nombre, teléfono, dirección y enlace al sitio. Revisar costo antes de contratar.
- [ ] Perfil de Google: enlazar el sitio, nombre con tilde, servicios, 10+ fotos. Decidir si se muestra la dirección.
- [ ] Cambiar el enlace al dominio nuevo en Instagram, Facebook, TikTok y HuliHealth.
- [ ] Cloudflare: activar **Crawler Hints** (*Caching → Configuration*).

## Medio: primer mes
- [ ] Pedir a Jessica: años de experiencia, institución y año de cada certificación, y enlace para comprobar la colegiatura.
- [ ] Heredia: confirmar sede, días y horario. Ya no está en `areaServed`; se agrega cuando haya datos.
- [ ] Bing Places y Apple Business Connect con los mismos datos.
- [ ] Responder las reseñas de Google y seguir pidiendo nuevas.

## Bajo
- [ ] Agregar HSTS en Cloudflare (*SSL/TLS → Edge Certificates*).
- [ ] A los 30 días: revisar consultas, CTR y páginas sin indexar en Search Console.

## Fuera del alcance actual (cotizar aparte)
- Páginas de **depresión**, **duelo** y **estrés postraumático**.

## Hecho
- [x] Favicon e íconos servidos desde el propio sitio.
- [x] `lastmod` quitado del sitemap.
- [x] Caché de 30 días para `/fotos/*`. Al reemplazar una foto, usar otro nombre de archivo.
- [x] Heredia quitada de los datos estructurados.
- [x] Lecturas y escrituras del DOM separadas en las reseñas y en la animación de entrada.
- [x] Sitio publicado; `robots.txt`, `sitemap-index.xml` y `llms.txt` responden 200.
- [x] Sitemap enviado a Google: correcto, 5 páginas.
- [x] Sitio registrado en Bing Webmaster Tools.
- [x] `www` y `http` redirigen al dominio principal.
- [x] Bots de IA con acceso.
- [x] Instagram confirmado; duración de las sesiones publicada.
