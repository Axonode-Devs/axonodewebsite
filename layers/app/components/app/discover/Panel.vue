<template>
  <aside class="panel">
    <h2>{{ $t('app.discover.title') }}</h2>
    <ul>
      <li v-for="s in sampleStartups" :key="s.id">
        <AppStartupAvatar :startup="s" />
        <div class="info">
          <h3>{{ s.name }}</h3>
          <p>{{ localized(s.tagline) }}</p>
          <button type="button" :aria-pressed="followed.includes(s.id)" @click="toggle(s.id)">
            {{ $t(followed.includes(s.id) ? 'app.discover.following' : 'app.discover.follow') }}
          </button>
        </div>
      </li>
    </ul>
  </aside>
</template>

<script setup lang="ts">
import { sampleStartups } from '../../../data/sample-feed'

const localized = useLocalizedText()
const followed = useState<string[]>('app-followed', () => [])

const toggle = (id: string) => {
  followed.value = followed.value.includes(id)
    ? followed.value.filter(f => f !== id)
    : [...followed.value, id]
}
</script>

<style scoped>
.panel {
  position: sticky;
  top: var(--app-bar-height);
  align-self: start;
  max-height: calc(100dvh - var(--app-bar-height));
  padding: var(--space-4) 0;
  overflow-y: auto;
}

h2 {
  margin: 0 0 var(--space-4);
  font-size: 1rem;
  font-weight: 600;
  line-height: 36px;
}

ul {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  gap: var(--space-3);
}

.info { min-width: 0; }

h3 {
  margin: 0;
  font-size: 0.9375rem;
  font-weight: 600;
}

p {
  margin: 0 0 var(--space-2);
  color: var(--text-color3);
  font-size: 0.8125rem;
}

button {
  min-height: 32px;
  padding: var(--space-1) var(--space-3);
  border: 1px solid var(--border-color);
  background: none;
  color: var(--text-color);
  font-size: 0.8125rem;
}

button[aria-pressed='true'] {
  border-color: transparent;
  background: var(--trd-color);
}
</style>
