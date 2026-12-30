<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { marked } from 'marked'

useHead({ title: 'Anket Aydınlatma Metni | Axonode' })

const legalContent = ref('')
const loading = ref(true)

const loadMarkdown = async () => {
  loading.value = true
  try {
    const response = await fetch('/survey-privacy-tr.md')
    if (!response.ok) throw new Error('Document not found')
    const rawText = await response.text()
    legalContent.value = await marked.parse(rawText)
  } catch {
    legalContent.value = '<h1>Content Error</h1><p>The requested data could not be retrieved from the Axonode archives.</p>'
  } finally {
    loading.value = false
  }
}

onMounted(loadMarkdown)
</script>

<template>
  <div class="legal-wrapper">
    <div class="content-container">
      <transition name="fade" mode="out-in">
        <div v-if="loading" class="loader">Accessing Axonode Legal Papers</div>
        <div v-else v-html="legalContent" class="markdown-body"></div>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.legal-wrapper {
  min-height: 100dvh;
  background-color: var(--bg-color);
  color: var(--text-color);
  position: relative;
  overflow: hidden;
}

.content-container {
  position: relative;
  z-index: 1;
  max-width: 900px;
  margin: 0 auto;
  padding: var(--page-top) var(--page-x) var(--section-y);
}

.markdown-body :deep(h1) {
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: -1px;
  margin-bottom: var(--space-4);
  color: var(--accent-color);
  border-left: 2px solid var(--accent-secondary);
  padding-left: var(--space-4);
}

.markdown-body :deep(h2) {
  color: var(--accent-color);
  margin-top: var(--space-5);
  border-bottom: 1px solid var(--border-color);
  padding-bottom: var(--space-2);
}

.markdown-body :deep(p), .markdown-body :deep(li) {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-color);
  opacity: 0.9;
}

.markdown-body :deep(strong) {
  color: var(--accent-secondary);
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.5s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.loader {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50vh;
  font-family: monospace;
  letter-spacing: 2px;
  color: var(--accent-color);
}
</style>

