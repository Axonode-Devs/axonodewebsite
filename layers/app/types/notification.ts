import type { LocalizedText, Startup } from './feed'

export type AppNotification = {
  id: string
  startup: Startup
  text: LocalizedText
  hoursAgo: number
  read: boolean
}
