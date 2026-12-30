export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  // cPanel serves plain files and sends unknown paths to index.html, so the
  // published build is a static app. Set by .github/workflows/main.yml.
  ssr: process.env.STATIC_SPA !== 'true',

  nitro: {
    preset: 'node-server',
    externals: {
      inline: ['unhead', 'hookable'],
    },
  },

  modules: [
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@nuxtjs/sitemap',
    '@vueuse/nuxt',
    '@nuxt/ui',
  ],

  components: [
    { path: '~/components/animations', pathPrefix: false },
    { path: '~/components' },
  ],

  ui: {
    fonts: false,
  },

  fonts: {
    providers: {
      google: false,
      googleicons: false,
      fontsource: false,
      bunny: false,
      fontshare: false,
      adobe: false,
    },
  },

  i18n: {
    vueI18n: './i18n/i18n.config.ts',
    bundle: {
      optimizeTranslationDirective: false,
    },
    locales: [
      { code: 'tr', file: 'tr.json', name: 'Türkçe' },
      { code: 'en', file: 'en.json', name: 'English' },
    ],
    defaultLocale: 'tr',
    langDir: 'locales/',
    strategy: 'no_prefix',
  },

  site: {
    url: 'https://www.axonode.org',
  },

  sitemap: {
    exclude: ['/invited', '/profile', '/credentials', '/app/**'],
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: '/api/v1',
      whatsappUrl: '',
    },
  },

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Axonode | Connecting Innovators',
      link: [
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'shortcut icon', href: '/favicon.ico', type: 'image/x-icon' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      ],
      meta: [
        { name: 'description', content: 'Axonode is a next-generation platform for connecting developers, creatives, and innovators. Join the Axonode community today.' },
        { name: 'keywords', content: 'Axonode, developer community, tech innovation, software development, creative, networking' },
        { name: 'author', content: 'Axonode Team' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Welcome to Axonode' },
        { property: 'og:description', content: 'Axonode is a next-generation platform for connecting developers, creatives, and innovators.' },
        { property: 'og:image', content: '/bannersurvey.png' },
        { property: 'og:url', content: 'https://axonode.org/' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Welcome to Axonode' },
        { name: 'twitter:description', content: 'Axonode is a next-generation platform for connecting developers, creatives, and innovators.' },
        { name: 'twitter:image', content: '/bannersurvey.png' },
      ],
    },
  },

  vite: {
    server: {
      proxy: {
        '/api/v1': {
          target: 'https://axonode.org',
          changeOrigin: true,
          secure: true,
        },
      },
    },
  },

  css: ['~/assets/style.css', '@fortawesome/fontawesome-svg-core/styles.css'],
})
