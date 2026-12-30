<template>
  <section class="what-is-section" id="what-is">
    <ScrollTextReveal :text="t('what_is.rest')" />
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style scoped>
.what-is-section {
  padding: 0;
  width: 100%;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 var(--page-x);
}

.what-card {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.05) 1px, transparent 0) 0 0 / 22px 22px,
    var(--sc-color);
  border: 1px dashed var(--border-color);
  border-radius: var(--panel-round);
  padding: var(--panel-y) var(--panel-x);
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.5s ease-out,
    transform 0.5s ease-out,
    border-color 0.3s ease;
}

.what-card:hover {
  border-color: color-mix(in srgb, var(--main2-color) 45%, var(--border-color));
}

.node-motif {
  position: absolute;
  top: 16px;
  right: 18px;
  width: 92px;
  height: auto;
  opacity: 0.45;
  pointer-events: none;
}

.motif-line {
  stroke: var(--border-color);
  stroke-width: 1;
}

.motif-node {
  fill: var(--main2-color);
}

.motif-hub {
  fill: var(--main1-color);
}

@media (prefers-reduced-motion: no-preference) {
  .motif-node {
    animation: motif-pulse 3.2s ease-in-out infinite;
  }

  .pulse-2 {
    animation-delay: 0.8s;
  }

  .pulse-3 {
    animation-delay: 1.6s;
  }

  @keyframes motif-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.35;
    }
  }
}

.what-card.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.brand-line {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: var(--space-3);
  font-family: 'Coolvetica', sans-serif;
  font-size: 2.2rem;
  font-weight: 400;
  margin: 0 0 var(--space-3);
  color: var(--text-color);
}

.plus {
  color: var(--text-color2);
  font-weight: 300;
}

.ax {
  color: var(--main1-color);
}

.node {
  color: var(--main2-color);
}

.story {
  font-family: 'Poppins', sans-serif;
  font-size: 0.92rem;
  font-weight: 300;
  line-height: 1.7;
  color: var(--text-color2);
  margin: 0 auto var(--space-3);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  text-align: center;
  max-width: 640px;
}

.story-line {
  display: block;
  margin-top: var(--space-3);
}

.def-line .ax,
.def-line .node {
  margin-right: 0.35em;
}

@media (max-width: 768px) {

  .node-motif {
    width: 64px;
    top: 10px;
    right: 12px;
    opacity: 0.35;
  }

  .brand-line {
    font-size: 1.7rem;
  }

  .story {
    font-size: 0.92rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .what-card {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
