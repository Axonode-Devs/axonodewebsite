<template>
  <div class="filters" role="group" :aria-label="$t('app.feed.filter_label')">
    <button
      v-for="f in (['all', ...POST_KINDS] as const)"
      :key="f"
      type="button"
      :aria-pressed="filter === f"
      @click="filter = f"
    >
      {{ $t(`app.filters.${f}`) }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { POST_KINDS } from '../../../types/feed'

const { filter } = useAppFeed()
</script>

<style scoped>
.filters {
  display: flex;
  gap: var(--space-4);
  overflow-x: auto;
  border-bottom: 1px solid var(--line-color);
  scrollbar-width: none;
}

button {
  flex: none;
  min-height: 44px;
  padding: 0;
  border: 0;
  border-bottom: 2px solid transparent;
  border-radius: 0;
  background: none;
  color: var(--text-color3);
  font-size: 0.9375rem;
}

button:hover { color: var(--text-color); }

button[aria-pressed='true'] {
  border-bottom-color: var(--main1-color);
  color: var(--text-color);
}

.filters button:focus-visible { outline-offset: -2px; }
</style>
