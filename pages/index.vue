<template>
  <div class="home-container">
    <HeroSection />
    <WhatIsAxonode />
    <HDivider />
    <AboutDetails />
    <WhatWeDo />
    <JoinUsSection />
    <HDivider />
    <ContactSection />
    <FaqSection />
  </div>
</template>

<script setup lang="ts">
import WhatWeDo from '~/components/WhatWeDo.vue'
import AboutDetails from '~/components/AboutDetails.vue'
import HeroSection from '~/components/HeroSection.vue'
import WhatIsAxonode from '~/components/WhatIsAxonode.vue'
import HDivider from '~/components/HDivider.vue'
import ContactSection from '~/components/ContactSection.vue'
import JoinUsSection from '~/components/JoinUsSection.vue'
import FaqSection from '~/components/FaqSection.vue'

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
  background: #78dee7;
  top: 5%;
  left: -180px;
  animation: driftA 16s ease-in-out infinite alternate;
}

.orb-pink {
  width: 500px;
  height: 500px;
  background: #fe78b2;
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

