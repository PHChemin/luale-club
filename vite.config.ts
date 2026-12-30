import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { seo } from './scripts/seo-plugin'
import { site } from './src/site.config'

/**
 * base: './' keeps asset paths relative so the site works both on
 * username.github.io/repo and on a custom domain at the apex.
 */
const base = process.env.VITE_BASE_PATH || './'

export default defineConfig({
  base,
  // `import.meta.env.BASE_URL` vira '/' no build SSR com base relativa; o pré-render
  // precisa dos mesmos caminhos do navegador (src/lib/asset.ts).
  define: { __SITE_BASE__: JSON.stringify(base) },
  plugins: [react(), tailwindcss(), seo(site)],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
