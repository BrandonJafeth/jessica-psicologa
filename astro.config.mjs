// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  site: 'https://jessicaramirezpsicologa.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // /ruta.html → Cloudflare Pages la sirve como /ruta (sin barra final)
    format: 'file',
    // El CSS pesa ~10 KB: inline evita una petición que bloquea el render (LCP en mobile)
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      // Fecha del build como lastmod: ayuda a Google, Bing (IndexNow) y asistentes a detectar cambios
      lastmod: new Date(),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
})
