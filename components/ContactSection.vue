<template>
  <section class="contact-section" id="contact">
    <div class="container">
      <div class="contact-content">
        <p class="eyebrow">{{ $t('contact.header.eyebrow') }}</p>
        <h2 class="title">
          {{ $t('contact.header.title') }}
          <span class="gradient-text">{{ $t('contact.header.gradient') }}</span>
        </h2>
        <p class="description">
          {{ $t('contact.header.description') }}
        </p>

        <div class="contact-links">
          <a href="mailto:contact@contact.axonode.org" class="link-item">
            <div class="icon-box">
              <font-awesome-icon :icon="['far', 'envelope']" />
            </div>
            <span>contact@axonode.org</span>
          </a>
          <a href="https://www.instagram.com/axonode_org/" class="link-item">
            <div class="icon-box">
              <font-awesome-icon :icon="['fab', 'instagram']" />
            </div>
            <span>DM Us</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>

.contact-section {
  position: relative;
  padding: var(--section-y) var(--page-x);
  
  min-height: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
  overflow: hidden;
}

.background-mesh {
  position: absolute;
  inset: 0;
  filter: blur(80px);
  pointer-events: none;
}

.container {
  width: 100%;
  padding: 0;
  max-width: 760px;
  position: relative;
  z-index: 10;
}

.contact-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.eyebrow {
  margin: 0 0 var(--space-3);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--main2-color);
}

.title {
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--text-color);
  line-height: 1.15;
  margin: 0 0 var(--space-3);
}

.gradient-text {
  display: block;
  color: var(--main3-color);
  background-clip: text;
}

.description {
  font-size: 1rem;
  color: var(--text-color3);
  line-height: 1.7;
  margin: 0 0 var(--space-4);
  max-width: 600px;
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
}

.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  justify-content: center;
}

.link-item {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--control-y) var(--control-x);
  border-radius: var(--round-full);
  text-decoration: none;
  color: var(--text-color);
  font-weight: 600;
  border: 1px solid var(--line-color);
  transition: all 0.2s ease;
}

.link-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 25px -12px rgba(254, 120, 176, 0.32);
}

.icon-box {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--trd-color);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.contact-links span{
  font-family: 'Poppins', sans-serif;
  font-weight: 280;
}

@media (max-width: 768px) {
  .title { font-size: 1.8rem; }
  .description { font-size: 0.95rem; }
}

@media (max-width: 480px) {
  .title { font-size: 1.5rem; }
  .description { font-size: 0.9rem; }
  .link-item { width: 100%; justify-content: center; }
}
</style>