export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'tr',
  fallbackLocale: 'en',
  missingWarn: true,
  fallbackWarn: true,
  warnHtmlMessage: true,
  escapeParameterHtml: false,
  missing: (locale: string, key: string) => {
    console.warn(`[i18n] Missing translation: "${key}" (locale: "${locale}")`)
    return key
  },
}))
