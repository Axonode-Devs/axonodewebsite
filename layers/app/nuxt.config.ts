import { fileURLToPath } from 'node:url'

// The Axonode app (/app). Nuxt registers every folder in layers/ automatically.
export default defineNuxtConfig({
  css: [fileURLToPath(new URL('./assets/app.css', import.meta.url))],

  // Merged with the site's own locale files; keep every key under "app"
  i18n: {
    locales: [
      { code: 'tr', file: 'tr.json' },
      { code: 'en', file: 'en.json' },
    ],
    langDir: 'locales/',
  },
})
