import type { LocalizedText } from '../types/feed'

/** Picks the active language out of { tr, en } content */
export const useLocalizedText = () => {
  const { locale } = useI18n({ useScope: 'global' })
  return (text: string | LocalizedText) =>
    typeof text === 'string' ? text : text[locale.value === 'en' ? 'en' : 'tr']
}
