<template>
  <aside class="sidebar">
    <NuxtLink to="/app" class="logo">
      <img src="/white-logo.svg" alt="Axonode" />
    </NuxtLink>

    <nav class="nav" :aria-label="$t('app.nav.label')">
      <template v-for="item in items" :key="item.key">
        <NuxtLink v-if="item.to" :to="item.to" class="item" exact-active-class="active">
          <FontAwesomeIcon :icon="item.icon" fixed-width />
          <span>{{ $t(`app.nav.${item.key}`) }}</span>
        </NuxtLink>
        <span v-else class="item soon">
          <FontAwesomeIcon :icon="item.icon" fixed-width />
          <span>{{ $t(`app.nav.${item.key}`) }}</span>
          <small>{{ $t('app.nav.soon') }}</small>
        </span>
      </template>
    </nav>

    <NuxtLink to="/" class="item back">
      <FontAwesomeIcon :icon="faArrowLeft" fixed-width />
      <span>{{ $t('app.nav.back') }}</span>
    </NuxtLink>
  </aside>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowLeft, faCompass, faEnvelope, faHouse, faRocket } from '@fortawesome/free-solid-svg-icons'

// Give an item a route once its page exists
const items = [
  { key: 'feed', icon: faHouse, to: '/app' },
  { key: 'explore', icon: faCompass, to: null },
  { key: 'startups', icon: faRocket, to: null },
  { key: 'messages', icon: faEnvelope, to: null },
]
</script>

<style scoped>
.sidebar {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  height: 100dvh;
  padding: var(--space-4) 0;
}

.logo {
  padding: var(--space-1) var(--space-3);
}

.logo img {
  display: block;
  height: 32px;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 44px;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--round-full);
  color: var(--text-color);
  font-weight: 500;
}

a.item:hover { background: var(--sc-color); }
.item.active { background: #fff; color: var(--bg-color); }
.item.soon { color: var(--text-color3); }

.item small {
  margin-left: auto;
  font-size: 0.75rem;
}

.back { margin-top: auto; }

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    inset: auto 0 0;
    z-index: 10;
    flex-direction: row;
    gap: 0;
    height: auto;
    padding: var(--space-2) var(--space-2) calc(var(--space-2) + env(safe-area-inset-bottom, 0px));
    background: var(--bg-color);
    border-top: 1px solid var(--line-color);
  }

  .logo,
  .item small { display: none; }

  .nav {
    flex: 4;
    flex-direction: row;
    gap: 0;
  }

  .item {
    flex: 1;
    flex-direction: column;
    justify-content: center;
    gap: var(--space-1);
    min-width: 0;
    padding: var(--space-1);
    font-size: 0.75rem;
  }

  .item.active { background: none; color: var(--main1-color); }
  .back { margin: 0; }
}
</style>
