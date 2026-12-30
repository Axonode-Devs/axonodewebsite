<template>
  <header class="bar">
    <h1>{{ route.meta.appTitle ? $t(route.meta.appTitle) : 'Axonode' }}</h1>
    <LangSwitcher />
    <AppNotificationMenu />
    <AppProfileMenu />
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
</script>

<style scoped>
.bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: var(--app-bar-height);
  border-bottom: 1px solid var(--line-color);
  background: var(--bg-color);
}

h1 {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}
</style>
