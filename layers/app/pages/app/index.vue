<template>
  <div class="feed">
    <AppFeedComposer />
    <AppFeedFilters />

    <p class="note">{{ $t('app.feed.sample_note') }}</p>

    <div class="posts">
      <AppFeedPost v-for="post in visiblePosts" :key="post.id" :post="post" />
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'app', appTitle: 'app.feed.title' })

const { t } = useI18n({ useScope: 'global' })
const { visiblePosts } = useAppFeed()

useHead({
  title: () => `${t('app.feed.title')} | Axonode`,
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

<style scoped>
.feed,
.posts {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.note {
  margin: 0;
  color: var(--text-color3);
  font-size: 0.8125rem;
}
</style>
