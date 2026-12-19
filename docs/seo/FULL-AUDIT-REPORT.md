# Auditoría SEO + búsqueda con IA: jessicaramirezpsicologa.com

Fecha: 19 de diciembre de 2026 · Auditado **en vivo** · 5 páginas del sitemap
Tipo de negocio: servicio local de salud (consultorio en San José + atención en línea a todo Costa Rica)
Auditoría anterior: 17 de diciembre (en local, antes de publicar), 88/100

## Puntuación: 89 / 100 (antes de las correcciones del día: 87)

| Categoría | Peso | Nota | Comentario |
|---|---|---|---|
| SEO técnico | 22 % | 94 | Indexable, canonicals, `www`, correo e íconos correctos. Falta HSTS |
| Contenido (E-E-A-T) | 23 % | 80 | Credenciales, precios y duración claros. Faltan años de experiencia y páginas por tema |
| On-page | 20 % | 92 | Títulos de 50 a 58 caracteres, un H1 por página, enlaces internos completos |
| Datos estructurados | 10 % | 95 | JSON-LD legible y enlazado, coincide con el texto visible |
| Rendimiento | 10 % | 90 | 92 en la medición más limpia. CLS 0 y LCP de 2,5 s, justo en el límite |
| Búsqueda con IA | 10 % | 82 | Bots con acceso y `llms.txt`. Casi sin menciones de terceros |
| Imágenes | 5 % | 92 | WebP, srcset, alt descriptivos, 3 a 69 KB |

La nota es una estimación propia, no un dato de Google.

**Por qué Contenido tiene 80.** Reparto aproximado de los 20 puntos que faltan:

| Falta | Puntos |
|---|---|
| Años de experiencia de Jessica | 6 |
| Páginas de depresión, duelo y estrés postraumático (fuera del alcance) | 4 |
| Respuestas más concretas: plataforma de las videollamadas, política de cancelación, qué pasa en la primera sesión | 4 |
| Institución y año de las certificaciones | 3 |
| Enlace para comprobar la colegiatura | 3 |

## Hallazgos

### Crítico

**1. El sitio anterior sigue activo y contradice al nuevo.**
`psicologajessicaramirezcr.com` (Netlify) responde 200, sin redirección, canonical ni `noindex`. Tiene 15 páginas de servicio en línea.
- Compite por el nombre de Jessica y por "terapia de pareja", ansiedad, pánico y estrés.
- La presenta como **"Dra."**; el sitio nuevo dice "Licenciada". Un asistente de IA puede citar el dato incorrecto.
- Muestra una sección "Seguros médicos aceptados"; el nuevo aclara que no está afiliada y que trabaja por reembolso.

### Alto

**2. Cloudflare rompe el enlace de correo.**
La función *Email Address Obfuscation* cambia el `mailto:` por `/cdn-cgi/l/email-protection`, que responde 404. Ocurre en las 5 páginas. Con JavaScript se repara solo, pero los rastreadores que no lo ejecutan ven un enlace roto y no leen el correo. Además agrega un script a cada página.

**3. Los directorios dominan las búsquedas y Jessica no aparece en ellos.**
En "terapia de pareja San José" y "psicóloga ansiedad San José", los resultados fueron casi todos de **Psychology Today Costa Rica** y **Psicología y Mente**. Al buscar "Jessica Ramírez Bustos psicóloga Costa Rica" no salió ningún perfil suyo ni su sitio. La búsqueda se hizo con un buscador desde EE. UU.; no equivale a la posición en Google Costa Rica.

**4. Faltan páginas para temas que sí atiende.**
Depresión, duelo y estrés postraumático aparecen solo como etiquetas en el inicio. El sitio viejo tiene una página para cada uno. Al redirigirlo, esas URL irán a `/#servicios`, y Google suele dar poco valor a una redirección hacia una página que no trata el mismo tema.

### Medio

**5. Dirección inconsistente con el perfil de Google.** El sitio publica la dirección. Según las notas del proyecto, el perfil está como "área de servicio", sin dirección. Eso limita aparecer en el mapa. No se verificó de nuevo en esta auditoría.

**6. Heredia está en los datos estructurados, pero no en el texto.** `areaServed` la incluye y ninguna página la menciona. Conviene quitarla o publicar la información real de esa sede.

**7. E-E-A-T incompleto.** No se indican años de experiencia, ni institución y año de las certificaciones, ni un enlace para comprobar la colegiatura. En salud, Google es más exigente con estas señales.

**8. Trabajo de CPU al cargar en celulares.** El bloqueo (TBT) fue de 250 ms en la medición más limpia y de 500 a 900 ms en las demás. Casi todo es cálculo de estilos y diseño, no JavaScript. Los scripts de [ReviewCard.astro](../../src/components/ui/ReviewCard.astro) y [BaseLayout.astro](../../src/layouts/BaseLayout.astro) fuerzan parte de ese cálculo al alternar lecturas y escrituras dentro de un bucle.

### Bajo

**9.** Falta la cabecera `Strict-Transport-Security` (HSTS).
**10.** `/favicon.ico` responde 404. El ícono declarado en el HTML sí funciona, pero depende de Cloudinary.
**11.** `lastmod` es la fecha del build en todas las páginas, incluso en las que no cambiaron. Google puede dejar de tomarlo en cuenta.
**12.** Las fotos de `/fotos/` se guardan en caché solo 4 horas.

### Actualización del mismo día

- **2 corregido:** las 5 páginas muestran el correo como enlace normal y ya no cargan el script de Cloudflare.
- **6, 10, 11 y 12 corregidos** y publicados.
- **8 corregido, sin mejora de tiempo medible.** Los recálculos de diseño en el inicio bajaron de 32 a 19, pero la duración quedó dentro de la variación normal. En esa prueba (CPU 4 veces más lenta, 8 cargas por versión) el bloqueo típico fue de 1 a 70 ms, antes y después. El TBT alto de Lighthouse se debió sobre todo a la lentitud de la PC: no es un problema prioritario.
- **1 sin resolver:** quien administra el sitio viejo no responde.
- **4 fuera del alcance** contratado.

## Lo que está bien

- Las 5 páginas responden 200, sin `noindex` ni bloqueos. `robots.txt` no tiene ningún `Disallow`.
- `www`, `http` y la barra final redirigen a la dirección correcta. Las páginas inexistentes devuelven 404 real.
- Lighthouse en las 4 páginas principales: **accesibilidad 100, SEO 100, buenas prácticas 100**.
- El HTML completo se entrega sin depender de JavaScript. La portada pesa 31 KB comprimida.
- Precio, duración, horario, modalidad y colegiatura en texto visible, en JSON-LD y en `llms.txt`.
- No se usa `AggregateRating` con reseñas propias, lo que respeta las reglas de Google.

## Rendimiento móvil (Lighthouse, laboratorio)

| Página | Nota | LCP | TBT | CLS | Índice del equipo |
|---|---|---|---|---|---|
| Inicio, 1.ª | 77 | 2,5 s | 750 ms | 0 | 783 |
| Inicio, 2.ª | 83 | 2,5 s | 500 ms | 0 | 734 |
| **Inicio, 3.ª** | **92** | **2,5 s** | **250 ms** | **0** | **1384** |
| Pareja, 1.ª | 75 | 2,9 s | 820 ms | 0 | 1034 |
| Pareja, 2.ª | 83 | 1,0 s | 700 ms | 0 | 911 |
| Ansiedad | 80 | 1,0 s | 840 ms | 0 | 894 |
| En línea | 79 | 1,1 s | 900 ms | 0 | 675 |

Un índice bajo significa que la PC estaba lenta, y eso infla el TBT. La medición más confiable es la de índice 1384. Meta de Google para LCP: 2,5 s o menos.

## Límites de esta auditoría

- **Sin datos reales de usuarios:** no hay credenciales de Google y PageSpeed respondió "cuota agotada".
- **Sin datos de Search Console ni Bing:** el estado de indexación se conoce solo por las capturas.
- **Sin análisis de enlaces entrantes:** faltan las claves de Moz o Bing.
- **Perfil de Google:** no se revisó directamente.
- **Bots de IA:** se probaron imitando su identificación. Cloudflare registró visitas reales de OpenAI.
