<template>
  <AppMenu :label="label" @close="markAllRead">
    <template #trigger>
      <FontAwesomeIcon :icon="faBell" />
      <span v-if="unreadCount" class="badge" aria-hidden="true">{{ unreadCount }}</span>
    </template>

    <h2>{{ $t('app.notifications.title') }}</h2>
    <ul>
      <li v-for="n in notifications" :key="n.id" :class="{ unread: !n.read }">
        <AppStartupAvatar :startup="n.startup" />
        <p>
          <strong>{{ n.startup.name }}</strong> {{ localized(n.text) }}
          <small>{{ relativeTime(n.hoursAgo) }}</small>
        </p>
      </li>
    </ul>
  </AppMenu>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faBell } from '@fortawesome/free-solid-svg-icons'

const { t } = useI18n({ useScope: 'global' })
const { notifications, unreadCount, markAllRead } = useAppNotifications()
const localized = useLocalizedText()
const relativeTime = useRelativeTime()

const label = computed(() =>
  unreadCount.value
    ? t('app.notifications.label_unread', { n: unreadCount.value })
    : t('app.notifications.title'),
)
</script>

<style scoped>
.badge {
  position: absolute;
  top: calc(var(--space-1) * -1);
  right: calc(var(--space-1) * -1);
  min-width: 20px;
  border-radius: var(--round-full);
  background: var(--main3-color);
  color: var(--bg-color);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 20px;
  text-align: center;
}

h2 {
  margin: 0;
  padding: var(--space-2) var(--space-3);
  font-size: 1rem;
  font-weight: 600;
}

ul {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  gap: var(--space-3);
  padding: var(--space-3);
  border-radius: var(--round-3);
}

li.unread { background: var(--trd-color); }

p {
  min-width: 0;
  margin: 0;
  color: var(--text-color2);
  font-size: 0.875rem;
}

strong {
  color: var(--text-color);
  font-weight: 600;
}

small {
  display: block;
  color: var(--text-color3);
  font-size: 0.8125rem;
}
</style>
