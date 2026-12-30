<template>
  <div class="divider">
    <span v-if="$slots.default || label" class="divider-content">
      <slot>{{ label }}</slot>
    </span>
  </div>
</template>

<script setup>
const props = defineProps({
  label: {
    type: String,
    default: ''
  },
  topMargin: {
    type: String,
    default: 'var(--space-4)'
  },
  bottomMargin: {
    type: String,
    default: 'var(--space-4)'
  }
});
</script>

<style scoped>
.divider {
  display: flex;
  align-items: center;
  width: 100%;
  margin-top: v-bind('props.topMargin');
  margin-bottom: v-bind('props.bottomMargin');
  color: var(--text-color3);
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.divider::before {
  content: "";
  flex: 1;
  height: 2px;
  background: linear-gradient(to right, transparent, var(--line-color));
}

.divider::after {
  content: "";
  flex: 1;
  height: 2px;
  background: linear-gradient(to left, transparent, var(--line-color));
}

.divider-content {
  margin: 0 var(--space-4);
  color: var(--text-color3); 
}

</style>