<template>
  <span class="avatar" :style="{ background: startup?.color ?? '#fff' }" aria-hidden="true">
    {{ (startup?.name ?? $t('app.feed.you')).charAt(0) }}
  </span>
</template>

<script setup lang="ts">
import type { Startup } from '../../types/feed'

defineProps<{ startup: Startup | null }>()
</script>

<style scoped>
.avatar {
  display: grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: var(--round-3);
  color: var(--bg-color);
  font-size: 1.25rem;
  font-weight: 600;
}
</style>
