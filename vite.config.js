import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { PRODUCT, DESCRIPTION } from './src/site.js'

// The product's name and description live in src/site.js; index.html takes them from there.
const siteText = {
  name: 'site-text',
  transformIndexHtml: (html) => html.replaceAll('__PRODUCT__', PRODUCT).replaceAll('__DESCRIPTION__', DESCRIPTION),
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteText],
  test: { environment: 'jsdom' },
})
