<template>
  <section class="hero-section">
    <div class="decorations" aria-hidden="true">
  <img
    v-for="item in decorItems"
    :key="item.id"
    :src="item.src"
    class="decor-item"
    :style="{
      left: item.x + '%',
      top: item.y + '%',
      width: item.size + 'px',
      transform: `rotate(${item.rotation}deg)`,
      animationDelay: item.delay + 's'
    }"
  />
</div>
    <h1 class="hero-title">
      <span>{{ titlePrefix }}</span>

      <span class="icon-wrapper" aria-hidden="true">
        <img :src="sunburstIcon" alt="" class="starburst-icon" />
      </span>

      <span>{{ titleSuffix }}</span>
    </h1>

    <p class="hero-description">
      {{ description }}
    </p>

    <div class="action-group">
      <NuxtLink to="/join" class="btn-primary">
        {{ primaryButtonText }}
      </NuxtLink>

      <NuxtLink :to="termsLink" class="link-secondary">
        {{ secondaryButtonText }}
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const decorItems = ref([])

const decorativeSources = [
  '/zigzag.svg',
  '/square.svg',
  '/circle.svg',
  '/dot.svg',
  '/triangle.svg'
]

const createDecorations = () => {
  const placements = [
    { x: 8, y: 18 },
    { x: 88, y: 22 },
    { x: 15, y: 78 },
    { x: 82, y: 76 },
    { x: 5, y: 48 },
    { x: 94, y: 52 },
    { x: 28, y: 12 },
    { x: 72, y: 88 }
  ]

  decorItems.value = placements.map((position, index) => {
    const size = 24 + Math.random() * 52

    const sizePercent = (size / window.innerWidth) * 100

    const safeX = Math.max(
      sizePercent / 2,
      Math.min(100 - sizePercent / 2, position.x + (Math.random() * 6 - 3))
    )

    const safeY = Math.max(
      sizePercent / 2,
      Math.min(100 - sizePercent / 2, position.y + (Math.random() * 8 - 4))
    )

    return {
      id: index,
      src: decorativeSources[
        Math.floor(Math.random() * decorativeSources.length)
      ],
      x: safeX,
      y: safeY,
      size,
      rotation: Math.random() * 360,
      delay: Math.random() * -8
    }
  })
}

onMounted(() => {
  createDecorations()
})

defineProps({
  titlePrefix: {
    type: String,
    default: 'We Need Y'
  },
  titleSuffix: {
    type: String,
    default: 'u'
  },
  description: {
    type: String,
    default: 'Ekibimize katılarak geleceğin projelerini birlikte inşa etmemize yardımcı olun. Yaratıcı ve tutkulu yetenekleri aramızda görmekten mutluluk duyarız.'
  },
  primaryButtonText: {
    type: String,
    default: 'Apply'
  },
  secondaryButtonText: {
    type: String,
    default: 'See Our Terms'
  },
  termsLink: {
    type: String,
    default: '/terms'
  },
  statusText: {
    type: String,
    default: '+2 Department Applied'
  },
  sunburstIcon: {
    type: String,
    default: '/sunburst1.svg'
  },
  sparkleIcon: {
    type: String,
    default: '/star.svg'
  },
  badges: {
    type: Array,
    default: () => [
      { gradient: 'radial-gradient(circle at 30% 30%, #F472B6, #C084FC)' },
      { gradient: 'radial-gradient(circle at 30% 30%, #C7D2FE, #818CF8)' },
      { gradient: 'radial-gradient(circle at 30% 30%, #BAE6FD, #38BDF8)' }
    ]
  }
})

</script>

<style scoped>
.hero-section {

  position: relative;
  overflow: hidden;
  width: 100%;
  min-height: 520px;
  padding: var(--section-y) var(--page-x);

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background-color: var(--bg-color);
  color: #ffffff;
  text-align: center;
  font-family: 'Poppins', sans-serif;
}

.hero-title {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;

  font-size: clamp(48px, 7.5vw, 88px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.055em;

  margin: 0 0 var(--space-4);
}

.icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-inline: var(--space-1);
}

.starburst-icon {
  width: clamp(40px, 6vw, 68px);
  height: clamp(40px, 6vw, 68px);
  object-fit: contain;
  animation: slowSpin 20s linear infinite;
}

@keyframes slowSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.hero-description {
  position: relative;
  z-index: 2;

  width: 100%;
  max-width: 620px;

  color: var(--text-color2);
  font-size: clamp(16px, 1.3vw, 18px);
  font-weight: 300;
  line-height: 1.5;
  letter-spacing: -0.02em;

  margin: 0 0 var(--space-5);
}

.action-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);

  position: relative;
  z-index: 2;
  margin-bottom: 0;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 128px;
  min-height: 48px;
  padding: var(--control-y) var(--space-5);

  background-color: #ffffff;
  color: var(--bg-color);
  border: none;
  border-radius: var(--round-full);

  font-family: inherit;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.1;

  cursor: pointer;

  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

.btn-primary:hover {
  background-color: var(--text-color);
}

.btn-primary:active {
  transform: scale(0.98);
}

.link-secondary {
  display: inline-flex;
  align-items: center;

  color: #ffffff;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.2;

  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;

  transition: color 0.2s ease;
}

.link-secondary:hover {
  color: var(--text-color2);
}

.status-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);

  position: relative;
  z-index: 2;
}

.badge-group {
  display: flex;
  align-items: center;
}

.badge-item {
  position: relative;
  overflow: hidden;

  width: 28px;
  height: 28px;
  flex-shrink: 0;

  border-radius: 50%;
  border: 2px solid var(--bg-color);
  background: var(--grad);

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
}

.badge-item::before {
  content: "";
  position: absolute;
  inset: 0;

  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.35'/%3E%3C/svg%3E");

  mix-blend-mode: overlay;
  pointer-events: none;
}

.badge-item:not(:first-child) {
  margin-left: calc(var(--space-2) * -1);
}

.sparkle-icon {
  position: relative;
  z-index: 1;

  width: 14px;
  height: 14px;
  object-fit: contain;
}

.status-text {
  color: var(--text-color2);
  font-size: 14px;
  font-weight: 400;
  line-height: 1.4;
}

.bottom-sunburst-wrapper {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translate(-50%, 50%);
  pointer-events: none;
  z-index: 1;
}

.bottom-sunburst {
  width: clamp(224px, 30vw, 352px);
  height: clamp(224px, 30vw, 352px);
  object-fit: contain;
  animation: slowSpin 35s linear infinite;
}

.decorations {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
}

.decor-item {
    position: absolute;
    height: auto;
    object-fit: contain;
    opacity: 0.18;
    filter: brightness(0) invert(1);
    pointer-events: none;
    user-select: none;

    translate: -50% -50%;

    animation: decorFloat 6s ease-in-out infinite;
    transition: opacity 0.4s ease;
}

@media (max-width: 768px) {
  .decor-item {
    opacity: 0.12;
  }

  .decor-item:nth-child(n+6) {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .decor-item {
    animation: none;
  }
}

@media (max-width: 1024px) {

  .hero-title {
    font-size: clamp(48px, 8vw, 72px);
  }
}

@media (max-width: 768px) {
  .hero-section {
    min-height: 480px;
  }

  .hero-title {
    font-size: clamp(42px, 10vw, 64px);
    line-height: 1.05;
  }

  .starburst-icon {
    width: clamp(36px, 8vw, 52px);
    height: clamp(36px, 8vw, 52px);
  }

  .hero-description {
    font-size: 16px;
    line-height: 1.55;
    max-width: 480px;
  }


  .btn-primary {
    min-height: 48px;
  }

  .status-text {
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .hero-section {
    min-height: 420px;
  }

  .hero-title {
    font-size: clamp(36px, 11.5vw, 52px);
    letter-spacing: -0.06em;
  }


  .starburst-icon {
    width: 36px;
    height: 36px;
  }

  .hero-description {
    font-size: 15px;
    line-height: 1.6;
  }


  .btn-primary {
    min-width: 112px;
  }

  .link-secondary {
    font-size: 14px;
  }

  .badge-item {
    width: 26px;
    height: 26px;
  }

  .sparkle-icon {
    width: 12px;
    height: 12px;
  }

}

@media (prefers-reduced-motion: reduce) {
  .starburst-icon,
  .bottom-sunburst {
    animation: none;
  }

  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
  }
}
</style>
