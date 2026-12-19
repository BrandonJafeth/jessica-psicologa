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
      // Sin lastmod a propósito: la fecha del build marcaba como cambiadas páginas que no cambiaron,
      // y Google deja de usar el dato cuando no es fiable.
    }),
  ],
  vite: { plugins: [tailwindcss()] },
})
