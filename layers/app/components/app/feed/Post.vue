<template>
  <article class="post">
    <header class="head">
      <AppStartupAvatar :startup="post.startup" />
      <div class="who">
        <h2>{{ post.startup?.name ?? $t('app.feed.you') }}</h2>
        <AppStageTrack v-if="post.startup" :stage="post.startup.stage" />
      </div>
      <p class="meta">
        <span>{{ $t(`app.kinds.${post.kind}`) }}</span>
        <span>{{ relativeTime(post.hoursAgo) }}</span>
      </p>
    </header>

    <p class="text">{{ localized(post.text) }}</p>

    <ul v-if="post.roles" class="roles" :aria-label="$t('app.feed.roles_label')">
      <li v-for="role in post.roles" :key="role.en">{{ localized(role) }}</li>
    </ul>

    <button
      type="button"
      class="support"
      :aria-pressed="post.supported"
      @click="toggleSupport(post.id)"
    >
      <FontAwesomeIcon :icon="faArrowUp" />
      {{ $t('app.feed.support') }}
      <span>{{ post.supports }}</span>
    </button>
  </article>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowUp } from '@fortawesome/free-solid-svg-icons'
import type { FeedPost } from '../../../types/feed'

defineProps<{ post: FeedPost }>()

const { toggleSupport } = useAppFeed()
const localized = useLocalizedText()
const relativeTime = useRelativeTime()
</script>

<style scoped>
.post {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--card-pad);
  border-radius: var(--card-round);
  background: var(--sc-color);
}

.head {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  width: 100%;
}

.who {
  flex: 1;
  min-width: 0;
}

.who h2 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin: 0;
  color: var(--text-color3);
  font-size: 0.8125rem;
}

.text {
  margin: 0;
  line-height: 1.6;
  overflow-wrap: anywhere;
  white-space: pre-line;
}

.roles {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.roles li {
  padding: var(--space-1) var(--space-3);
  border-radius: var(--round-full);
  background: var(--trd-color);
  font-size: 0.875rem;
}

.support {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 36px;
  padding: var(--space-1) var(--space-3);
  border: 1px solid var(--line-color);
  background: none;
  color: var(--text-color);
  font-size: 0.875rem;
}

.support span { font-variant-numeric: tabular-nums; }

.support[aria-pressed='true'] {
  border-color: transparent;
  background: var(--main1-color);
  color: var(--bg-color);
}
</style>
