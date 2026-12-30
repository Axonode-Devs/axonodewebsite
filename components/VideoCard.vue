
<template>
    <section    
        ref="cardRef"
        class="info-card"
        :class="`layout-${layout}    `"
        :style="{ background: backgroundGradient     }"
    >
        <div class="video-container">
            <img
                :src="decorationIcon"
                class="video-decoration"
                alt=""
                :style="{ filter: decorationFilter }"
            />

            <video
                :src="video"
                autoplay
                muted
                loop
                playsinline
            ></video>
        </div>

        <div class="content">
            <h2>{{ title }}</h2>
            <p>{{ description }}</p>
        </div>
    </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const cardRef = ref(null)
let ctx

defineProps({
    video: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    layout: {
        type: String,
        default: 'video-left',
        validator: (value) => ['video-left', 'video-right'].includes(value)
    },
    backgroundGradient: {
        type: String,
        default: 'linear-gradient(110deg, #b9a5f0 0%, #c6c4ee 45%, #d0e0f5 100%)'
    },
    decorationIcon: {
        type: String,
        default: '/star.svg'
    },
    decorationFilter: {
        type: String,
        default: 'brightness(0) invert(1)'
    }
})

onMounted(() => {
    ctx = gsap.context(() => {
        gsap.fromTo(
            cardRef.value,
            {
                opacity: 0,
                y: 60,
                scale: 0.97
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: cardRef.value,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        )
    }, cardRef.value)
})

onUnmounted(() => {
    ctx?.revert()
})
</script>

<style scoped>
.info-card {
    position: relative;
    display: flex;
    align-items: stretch;
    gap: var(--space-4);

    width: 100%;
    max-width: 1400px;
    min-height: 298px;
    padding: var(--tray-pad);

    border-radius: var(--panel-round);
    overflow: hidden;
    background: #b9a5f0;
}

.layout-video-left {
    flex-direction: row;
}

.layout-video-right {
    flex-direction: row-reverse;
}

.video-container {
    position: relative;
    flex: 0 0 255px;
    min-height: 255px;

    border-radius: var(--tray-round);
    overflow: visible;
    background: transparent;
    z-index: 1;
}

.video-decoration {
    position: absolute;

    width: 200px;
    height: 200px;

    opacity: 0.4;
    top: 50%;
    left: 50%;

    transform: translate(-50%, -50%) scale(2.5);
    transform-origin: center;

    object-fit: contain;
    z-index: 0;
    pointer-events: none;
}

.video-container video {
    position: absolute;
    inset: 0;

    width: 100%;
    height: 100%;

    object-fit: cover;
    border-radius: inherit;
    z-index: 1;
}

.content {
    position: relative;
    z-index: 1;

    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;
    gap: var(--space-3);

    padding: var(--space-2);
    color: white;
    min-width: 0;
    text-align: left;
}

.content h2 {
    font-size: clamp(32px, 4vw, 48px);
    line-height: 1.1;
    font-weight: 500;
    letter-spacing: -0.035em;
    margin: 0;
}

.content p {
    max-width: 650px;
    font-size: 20px;
    line-height: 1.5;
    font-weight: 300;
    margin: 0;
}

.info-card::after {
    content: "";
    position: absolute;
    inset: 0;

    pointer-events: none;
    z-index: 0;
    opacity: 0.16;

    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

@media (max-width: 700px) {
    .info-card {
        flex-direction: column;
        gap: var(--space-4);
    }

    .video-container {
        flex: none;
        width: 100%;
        height: 240px;
        min-height: 240px;
    }


    .content h2 {
        font-size: 32px;
    }

    .content p {
        font-size: 16px;
    }
}
</style>
