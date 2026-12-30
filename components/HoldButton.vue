<template>
  <button
    type="button"
    class="hold"
    :class="{ holding }"
    :disabled="disabled"
    :style="{ '--hold-duration': `${duration}ms` }"
    @pointerdown="onPointerDown"
    @pointerup="cancel"
    @pointerleave="cancel"
    @pointercancel="cancel"
    @keydown.enter.space.prevent="onKeyDown"
    @keyup.enter.space.prevent="cancel"
    @blur="cancel"
    @contextmenu.prevent
    @click="onClick"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
// Emits "confirm" only after being held down for the full duration
const props = withDefaults(
  defineProps<{
    duration?: number
    disabled?: boolean
    /** Checked before a hold starts; return false to refuse it */
    canStart?: () => boolean
  }>(),
  { duration: 1200, canStart: () => true },
)
const emit = defineEmits<{ confirm: [] }>()

const holding = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const start = () => {
  if (holding.value || props.disabled || !props.canStart()) return
  holding.value = true
  timer = setTimeout(() => {
    holding.value = false
    emit('confirm')
  }, props.duration)
}

const cancel = () => {
  clearTimeout(timer)
  holding.value = false
}

const onPointerDown = (e: PointerEvent) => {
  if (e.button === 0) start()
}

const onKeyDown = (e: KeyboardEvent) => {
  if (!e.repeat) start()
}

// Screen readers and voice control send a click with no press to hold
const onClick = (e: MouseEvent) => {
  if (e.detail === 0 && !props.disabled && props.canStart()) emit('confirm')
}

onBeforeUnmount(cancel)
</script>

<style scoped>
.hold {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  touch-action: manipulation;
  user-select: none;
  -webkit-touch-callout: none;
}

.hold::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--hold-color, var(--accent-color));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.2s ease-out;
}

.hold.holding::before {
  transform: scaleX(1);
  transition: transform var(--hold-duration) linear;
}
</style>
