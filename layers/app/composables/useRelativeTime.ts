/** Hours ago -> "2 sa önce" / "2h ago" */
export const useRelativeTime = () => {
  const { t } = useI18n({ useScope: 'global' })
  return (hours: number) => {
    if (hours < 1) return t('app.time.now')
    return hours < 24
      ? t('app.time.hours', { n: hours })
      : t('app.time.days', { n: Math.floor(hours / 24) })
  }
}
