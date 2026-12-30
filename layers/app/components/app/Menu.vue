<template>
  <div ref="root" class="menu" @keydown.esc="close(true)">
    <button
      ref="trigger"
      type="button"
      class="trigger"
      :aria-label="label"
      :aria-expanded="open"
      @click="open ? close() : (open = true)"
    >
      <slot name="trigger" />
    </button>
    <div v-if="open" class="popover">
      <slot :close="close" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ label: string }>()
const emit = defineEmits<{ close: [] }>()

const open = ref(false)
const root = ref<HTMLElement | null>(null)
const trigger = ref<HTMLButtonElement | null>(null)

const close = (refocus = false) => {
  if (!open.value) return
  open.value = false
  emit('close')
  if (refocus) trigger.value?.focus()
}

onClickOutside(root, () => close())
</script>

<style scoped>
.menu { position: relative; }

.trigger {
  position: relative;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  background: var(--sc-color);
  color: var(--text-color);
}

.popover {
  position: absolute;
  top: calc(100% + var(--space-2));
  right: 0;
  width: max-content;
  min-width: 220px;
  max-width: min(340px, calc(100vw - 2 * var(--page-x)));
  padding: var(--space-2);
  border: 1px solid var(--line-color);
  border-radius: var(--round-4);
  background: var(--sc-color);
  box-shadow: 0 12px 32px rgb(0 0 0 / 0.4);
}
</style>
