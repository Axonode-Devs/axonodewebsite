<template>
  <div class="not-found-container">
    <div class="bg-glow"></div>
    
    <div class="content">
      <h1 class="error-code">404</h1>
      <h2 class="error-title">{{ $t('not_found.title') }}</h2>
      <p class="error-desc">
        {{ $t('not_found.desc') }}
      </p>
      
      <NuxtLink to="/" class="home-btn">
        <font-awesome-icon :icon="['fas', 'arrow-left']"/>
        <span>{{ $t('not_found.back') }}</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: '404 - Sayfa Bulunamadı | Axonode',
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

<style scoped>
.not-found-container {
  height: 100dvh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  position: relative;
  overflow: hidden;
  text-align: center;
}

.error-code {
  font-family: 'Inter', sans-serif;
}

.error-desc {
  font-family: 'Helvetica', sans-serif;
}

.bg-glow {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  pointer-events: none;
  animation: float 6s ease-in-out infinite;
}

.content {
  position: relative;
  z-index: 10;
  padding: 0 var(--page-x);
}

.error-code {
  font-size: 8rem;
  font-weight: 900;
  line-height: 1;
  margin: 0;
  background: linear-gradient(135deg, var(--main1-color) 0%, #95b0eb 50%, var(--main3-color) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  opacity: 0.9;
}

.error-title {
  font-size: 2rem;
  color: var(--bg-color);
  margin: var(--space-3) 0 var(--space-4) 0;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.error-desc {
  color: var(--trd-color);
  max-width: 400px;
  margin: 0 auto var(--space-5) auto;
  line-height: 1.6;
}

.home-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--control-y) var(--space-5);
  background-color: var(--bg-color);
  color: white;
  text-decoration: none;
  border-radius: var(--round-full);
  font-weight: 600;
  transition: all 0.2s ease;
}

.home-btn:hover {
  background-color: var(--trd-color);
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.2);
}

@keyframes float {
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(20px, -20px) scale(1.05); }
  100% { transform: translate(0, 0) scale(1); }
}

@media (max-width: 600px) {
  .error-code { font-size: 6rem; }
  .error-title { font-size: 1.5rem; }
}
</style>