import type { AppNotification } from '../types/notification'
import { sampleStartups } from './sample-feed'

const byId = (id: string) => sampleStartups.find(s => s.id === id)!

// Invented notifications for the preview. Replace with API data.
export const sampleNotifications: AppNotification[] = [
  { id: 'n1', startup: byId('durak'), hoursAgo: 1, read: false, text: { tr: 'seni takip etmeye başladı.', en: 'started following you.' } },
  { id: 'n2', startup: byId('notka'), hoursAgo: 3, read: false, text: { tr: 'gönderini destekledi.', en: 'supported your post.' } },
  { id: 'n3', startup: byId('tarlam'), hoursAgo: 30, read: true, text: { tr: 'yeni bir kilometre taşı paylaştı.', en: 'shared a new milestone.' } },
]
