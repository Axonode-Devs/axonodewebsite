
// @ts-nocheck
import locale_tr_46json_372a828e from "#nuxt-i18n/372a828e";
import locale_en_46json_8c0cc8a3 from "#nuxt-i18n/8c0cc8a3";

export const localeCodes =  [
  "tr",
  "en"
]

export const localeLoaders = {
  tr: [
    {
      key: "locale_tr_46json_372a828e",
      load: () => Promise.resolve(locale_tr_46json_372a828e),
      cache: true
    }
  ],
  en: [
    {
      key: "locale_en_46json_8c0cc8a3",
      load: () => Promise.resolve(locale_en_46json_8c0cc8a3),
      cache: true
    }
  ]
}

export const vueI18nConfigs = []

export const nuxtI18nOptions = {
  restructureDir: "i18n",
  experimental: {
    localeDetector: "",
    switchLocalePathLinkSSR: false,
    autoImportTranslationFunctions: false,
    typedPages: true,
    typedOptionsAndMessages: false,
    generatedLocaleFilePathFormat: "absolute",
    alternateLinkCanonicalQueries: false,
    hmr: true
  },
  bundle: {
    compositionOnly: true,
    runtimeOnly: false,
    fullInstall: true,
    dropMessageCompiler: false,
    optimizeTranslationDirective: false
  },
  compilation: {
    strictMessage: true,
    escapeHtml: false
  },
  customBlocks: {
    defaultSFCLang: "json",
    globalSFCScope: false
  },
  locales: [
    {
      code: "tr",
      name: "Türkçe",
      files: [
        {
          path: "F:/Business/Websites/axonode/axonodewebsite/i18n/locales/tr.json",
          cache: undefined
        }
      ]
    },
    {
      code: "en",
      name: "English",
      files: [
        {
          path: "F:/Business/Websites/axonode/axonodewebsite/i18n/locales/en.json",
          cache: undefined
        }
      ]
    }
  ],
  defaultLocale: "tr",
  defaultDirection: "ltr",
  routesNameSeparator: "___",
  trailingSlash: false,
  defaultLocaleRouteNameSuffix: "default",
  strategy: "no_prefix",
  lazy: false,
  langDir: "locales/",
  rootRedirect: undefined,
  detectBrowserLanguage: {
    alwaysRedirect: false,
    cookieCrossOrigin: false,
    cookieDomain: null,
    cookieKey: "i18n_redirected",
    cookieSecure: false,
    fallbackLocale: "",
    redirectOn: "root",
    useCookie: true
  },
  differentDomains: false,
  baseUrl: "",
  customRoutes: "page",
  pages: {},
  skipSettingLocaleOnNavigate: false,
  types: "composition",
  debug: false,
  parallelPlugin: false,
  multiDomainLocales: false,
  i18nModules: []
}

export const normalizedLocales = [
  {
    code: "tr",
    name: "Türkçe",
    files: [
      {
        path: "F:/Business/Websites/axonode/axonodewebsite/i18n/locales/tr.json",
        cache: undefined
      }
    ]
  },
  {
    code: "en",
    name: "English",
    files: [
      {
        path: "F:/Business/Websites/axonode/axonodewebsite/i18n/locales/en.json",
        cache: undefined
      }
    ]
  }
]

export const NUXT_I18N_MODULE_ID = "@nuxtjs/i18n"
export const parallelPlugin = false
export const isSSG = false
export const hasPages = true

export const DEFAULT_COOKIE_KEY = "i18n_redirected"
export const DEFAULT_DYNAMIC_PARAMS_KEY = "nuxtI18nInternal"
export const SWITCH_LOCALE_PATH_LINK_IDENTIFIER = "nuxt-i18n-slp"
/** client **/

/** client-end **/