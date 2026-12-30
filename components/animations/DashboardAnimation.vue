<template>
    <div ref="container" class="text-container">
        <div class="reveal-wrapper">
            <img src="/dashboard.png" class="reveal-text">
        </div>
    </div>
</template>

<script setup>
    defineProps({
        reveal_text:{
        type: String,
        required: true
        }
    })

    import { onMounted, onUnmounted, ref } from 'vue'
    import gsap from 'gsap'

    const container = ref(null)
    let ctx

    onMounted(() => {
    ctx = gsap.context(() => {
        gsap.fromTo(
        '.reveal-text',
        {
            y: '110%',
        },
        {
            y: '0%',
            duration: 1.2,
            ease: 'power4.out',
            stagger: 0.12,
        }
        )
    }, container.value)
    })

    onUnmounted(() => {
    ctx?.revert()
    })
</script>

<style scoped>
    .text-container {
        overflow: hidden;
    }

    .reveal-wrapper {
        overflow: hidden;
    }

    .reveal-text {
        transform: translateY(110%);
        will-change: transform;
        border-radius: var(--panel-round);
    }
</style>
