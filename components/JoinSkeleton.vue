<template>
  <!-- Same shape as step 1 of the form, so nothing jumps when it arrives -->
  <div class="wrap" aria-busy="true">
    <div class="steps"><i v-for="n in 3" :key="n" class="skeleton"></i></div>
    <i class="skeleton title"></i>
    <i class="skeleton note"></i>
    <div v-for="n in 4" :key="n" class="field">
      <i class="skeleton label"></i>
      <i class="skeleton input"></i>
    </div>
    <i class="skeleton button"></i>
  </div>
</template>

<style scoped>
.wrap,
.field {
  display: flex;
  flex-direction: column;
}

.wrap { gap: var(--space-4); }
.field { gap: var(--space-2); }

.steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-2);
  margin-bottom: var(--space-6);
}

.steps i { height: 2px; }
.title { width: 180px; height: 32px; }
.note { width: 140px; height: 16px; }
.label { width: 110px; height: 20px; }

.input,
.button {
  height: 50px;
  border-radius: var(--round-full);
}

.button {
  align-self: flex-end;
  width: 180px;
}
</style>
