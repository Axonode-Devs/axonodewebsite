import { sampleNotifications } from '../data/sample-notifications'
import type { AppNotification } from '../types/notification'

/** In-memory only until the API exists. */
export const useAppNotifications = () => {
  const notifications = useState<AppNotification[]>('app-notifications', () => structuredClone(sampleNotifications))
  const unreadCount = computed(() => notifications.value.filter(n => !n.read).length)
  const markAllRead = () => notifications.value.forEach(n => (n.read = true))

  return { notifications, unreadCount, markAllRead }
}
