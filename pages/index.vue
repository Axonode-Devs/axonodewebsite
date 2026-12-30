<template>
  <div class="home-container">
    <Hero />
    <WhatIsAxonode />
    <AboutSection />
    <JoinUs/>
    <Team/>
    <HDivider topMargin="0" bottomMargin="0" />
    <ContactSection />
    <FaqSection />
  </div>
</template>

<script setup lang="ts">

useHead({
  title: 'Axonode | Connecting Innovators',
  meta: [
    { name: 'description', content: 'Axonode; benzer fikirli yazılımcılar, tasarımcılar ve üreticileri projeler etrafında buluşturan bir topluluk.' },
    { property: 'og:title', content: 'Axonode | Connecting Innovators' },
  ],
})
</script>

<style scoped>
.canvas-container {
  width: 100%;
  height: 100dvh;
}
canvas {
  width: 100%;
  height: 100%;
}
.orb-section {
  position: relative;
}

.shared-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.18;
  pointer-events: none;
  z-index: 0;
}

.orb-teal {
  width: 600px;
  height: 600px;
  background: var(--main1-color);
  top: 5%;
  left: -180px;
  animation: driftA 16s ease-in-out infinite alternate;
}

.orb-pink {
  width: 500px;
  height: 500px;
  background: var(--main3-color);
  bottom: 8%;
  right: -140px;
  animation: driftB 20s ease-in-out infinite alternate-reverse;
}

@keyframes driftA {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(40px, 30px) scale(1.08);
  }
}

@keyframes driftB {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(-30px, -25px) scale(1.06);
  }
}
</style>

