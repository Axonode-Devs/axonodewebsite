<template>
    <div ref="container" class="text-container">
        <div class="reveal-wrapper">
            <h1 class="reveal-text">{{ reveal_text }}</h1>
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
    background: linear-gradient(
        180deg,
        #ffffff 20%,
        var(--text-color2) 100%
    );

    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;

    transform: translateY(110%);
    will-change: transform;

    font-family: 'Coolvetica', sans-serif;
    font-size: 96px;
}
</style>
