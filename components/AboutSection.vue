<template>
    <section id="about">
        <div class="cards">
        <HDivider topMargin="0" bottomMargin="0"/>
        <VideoCard
            layout="video-left"
            video="/searching.mp4"
            title="Share Your Projects"
            description="Projelerini paylaşabileceğin, fikirlerini duyurabileceğin ve projeni geliştirmek için ihtiyacın olan insanlarla buluşabileceğin bir alan. Projen için reklam desteği, yeni fikirler veya ekip arkadaşları arıyorsan, burada eksiklerini tamamlayabilir ve projeni bir adım ileri taşıyabilirsin."
            background-gradient="linear-gradient(110deg, #fe78b0, #a59ce6)"
            decoration-filter="brightness(0) invert(1)"
        />
        <VideoCard
            layout="video-right"
            video="/meetwith.mp4"
            title="Design Department"
            description="We create identities and experiences that matter."
            background-gradient="linear-gradient(110deg, #a59ce6, #78dee7)"
            decoration-filter="brightness(0) invert(1)"
        />
        <VideoCard
            layout="video-left"
            video="/searching.mp4"
            title="Design Department"
            description="We create identities and experiences that matter."
            background-gradient="linear-gradient(110deg, #78dee7, #beecf0)"
            decoration-filter="brightness(0) invert(1)"
        />
    </div>
    </section>
</template>

<script setup>
import VideoCard from '~/components/VideoCard.vue'
</script>

<style scoped>
    .cards{
        display: flex;
        gap: var(--space-4);
        flex-direction: column;
        padding: var(--section-y) var(--page-x);
        align-items: center;
    }
</style>