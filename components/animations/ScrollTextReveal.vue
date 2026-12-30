
<template>
    <section ref="sectionRef" class="reveal-section">
        <p ref="textRef" class="reveal-text">
            <span
                v-for="(word, index) in words"
                :key="index"
                class="word"
                :style="{ '--index': index }"
            >
                {{ word }}
            </span>
        </p>
    </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
    text: {
        type: String,
        required: true
    }
})

const sectionRef = ref(null)
const textRef = ref(null)
const progress = ref(0)

const words = computed(() => props.text.split(' '))

let ticking = false

const updateScroll = () => {
    if (!sectionRef.value) return

    const rect = sectionRef.value.getBoundingClientRect()
    const windowHeight = window.innerHeight

    const start = windowHeight * 0.8
    const end = windowHeight * 0.2

    const currentProgress = (start - rect.top) / (start - end)

    progress.value = Math.min(Math.max(currentProgress, 0), 1)

    const spans = textRef.value?.querySelectorAll('.word')

    spans?.forEach((span, index) => {
        const wordProgress = Math.min(
            Math.max(progress.value * words.value.length - index, 0),
            1
        )

        span.style.opacity = 0.15 + wordProgress * 0.85
    })

    ticking = false
}

const onScroll = () => {
    if (!ticking) {
        requestAnimationFrame(updateScroll)
        ticking = true
    }
}

// A language switch can add words; give them the current scroll opacity too
watch(words, updateScroll, { flush: 'post' })

onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    updateScroll()
})

onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.reveal-section {
    width: 100%;
    min-height: 20vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: var(--section-y) var(--page-x);
}

.reveal-text {
    max-width: 1100px;
    font-size: 40px;
    font-weight: 600;
    line-height: 1.2;
    text-align: center;
}

.word {
    display: inline-block;
    margin-right: 0.25em;
    opacity: 0.15;
    color: white;
    transition: opacity 0.1s linear;
}
</style>
