<template>
  <span class="stage">
    <span class="track" aria-hidden="true">
      <i v-for="(s, i) in STAGES" :key="s" :class="{ on: i <= current }"></i>
    </span>
    {{ $t(`app.stages.${stage}`) }}
  </span>
</template>

<script setup lang="ts">
import { STAGES, type Stage } from '../../types/feed'

const props = defineProps<{ stage: Stage }>()
const current = computed(() => STAGES.indexOf(props.stage))
</script>

<style scoped>
.stage {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--text-color3);
  font-size: 0.8125rem;
}

.track {
  display: flex;
  gap: var(--space-1);
}

.track i {
  width: 12px;
  height: 4px;
  border-radius: var(--round-full);
  background: var(--border-color);
}

.track i.on { background: var(--main1-color); }
</style>
