<template>
  <div class="shell">
    <AppSidebar class="side" />
    <AppTopBar class="top" />
    <main class="main">
      <slot />
    </main>
    <AppDiscoverPanel class="aside" />
  </div>
</template>

<script setup lang="ts">
useHead({ htmlAttrs: { class: 'axo-app' } })
</script>

<style scoped>
.shell {
  --app-bar-height: 68px;

  display: grid;
  grid-template-columns: 220px minmax(0, 620px) 300px;
  grid-template-rows: auto 1fr;
  justify-content: center;
  gap: 0 var(--space-5);
  min-height: 100dvh;
  padding: 0 var(--page-x);
  background: var(--bg-color);
  color: var(--text-color);
  font-family: 'Poppins', sans-serif;
}

.side { grid-row: 1 / -1; }
.top { grid-column: 2 / -1; }

.main {
  min-width: 0;
  padding: var(--space-4) 0 var(--space-7);
}

@media (max-width: 1180px) {
  .shell { grid-template-columns: 220px minmax(0, 620px); }
  .aside { display: none; }
}

@media (max-width: 768px) {
  .shell { display: block; }
}
</style>
