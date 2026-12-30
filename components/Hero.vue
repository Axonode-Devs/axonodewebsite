<template>
    <section class="background" id="hero">
        <video
            src="/Comp 2_1.mp4"
            autoplay
            muted
            loop
            playsinline
        ></video>

        <div class="hero-section">
            <div class="main-content">
                <RevealAnimation :reveal_text="t('hero.title-1')" />
                <RevealDescription class="subtext" :reveal_text="t('hero.subtext')" />
            </div>
            <div class="dashboard-img">
                <div class="dashboard-box">
                    <DashboardAnimation/>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
const { t } = useI18n()
</script>

<style scoped>
.background {
    width: 100%;
    height: 100vh;
    overflow: hidden;
    position: relative;
}

.background video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    inset: 0;
    z-index: 0;
}

.hero-section {
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    position: relative;
    z-index: 1;
    overflow: hidden;
    gap: var(--space-7);
}

.main-content {
    width: 100%;
    flex: 1;
    padding: var(--space-5) var(--page-x);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    height: 60%;
    gap: var(--space-4);
}

.subtext {
    width: 38%;
    max-width: 550px;
    text-align: center;
    line-height: 1.5;
}

.dashboard-img {
    width: 100%;
    height: 35%;
    display: flex;
    justify-content: center;
}

.dashboard-box {
    width: 74%;
    height: 100%;
    border-radius: var(--panel-round) var(--panel-round) 0 0;
}

</style>