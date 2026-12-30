<template>
    <section class="team-grid">
        <article
            v-for="(member, index) in members"
            :key="member.username"
            ref="cardRefs"
            class="profile-card"
            :style="{ background: member.gradient }"
        >
            <img
                :src="decorationIcon"
                class="bg-star"
                alt=""
                aria-hidden="true"
            />

            <header class="card-header">
                <div class="user-info">
                    <h3>{{ member.name }}</h3>
                    <span class="role">{{ member.role }}</span>
                </div>

                <div class="avatar-wrapper">
                    <img
                        :src="`https://github.com/${member.username}.png`"
                        :alt="`${member.name} profil fotoğrafı`"
                        loading="lazy"
                    />
                </div>
            </header>

            <div
                class="bio"
                :class="{ 'is-at-bottom': scrollStates[member.username] }"
                @scroll="handleBioScroll(member.username, $event)"
            >
                {{ member.bio }}
            </div>

            <footer class="card-footer">
                <a
                    :href="`https://github.com/${member.username}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="github-link"
                    :aria-label="`${member.name} GitHub Profili`"
                >
                    <svg
                        viewBox="0 0 24 24"
                        width="32"
                        height="32"
                        fill="currentColor"
                    >
                        <path
                            d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"
                        />
                    </svg>
                </a>
            </footer>
        </article>
    </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref, computed, reactive } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const cardRefs = ref([])

const scrollStates = reactive({})

const handleBioScroll = (username, event) => {
    const el = event.target

    scrollStates[username] =
        el.scrollTop + el.clientHeight >= el.scrollHeight - 2
}

let ctx

const { t } = useI18n()

const props = defineProps({
    decorationIcon: {
        type: String,
        default: '/star.svg'
    },
    members: {
        type: Array,
        default: null
    }
})

const defaultMembers = computed(() => [
    {
        name: 'Yaser Durubi',
        role: t('team.roles.head_productions'),
        username: 'kaiross12',
        bio: t('team.bios.yaser_durubi'),
        gradient: 'linear-gradient(135deg, #f374b3 0%, #c694df 55%, #a5a6e6 100%)'
    },
    {
        name: 'Bersis Sevimli',
        role: t('team.roles.head_executive'),
        username: 'BersisSe',
        bio: t('team.bios.bersis_sevimli'),
        gradient: 'linear-gradient(135deg, #989ae6 0%, #8cb7e8 55%, #7ad8e6 100%)'
    },
    {
        name: 'Kaan Uygun',
        role: t('team.roles.head_pr'),
        username: 'Kaan610',
        bio: t('team.bios.kaan_uygun'),
        gradient: 'linear-gradient(135deg, #74e0e6 0%, #99e2e8 55%, #b8ecee 100%)'
    }
])

const members = computed(() => props.members ?? defaultMembers.value)

onMounted(() => {
    ctx = gsap.context(() => {
        gsap.fromTo(
            cardRefs.value,
            {
                opacity: 0,
                y: 50,
                scale: 0.96
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.85,
                stagger: 0.15,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: cardRefs.value[0],
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        )
    })
})

onUnmounted(() => {
    ctx?.revert()
})
</script>

<style scoped>
.team-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-4);
    width: calc(100% - 2 * var(--page-x));
    max-width: 1000px;
    margin: 0 auto var(--section-y);
    align-items: stretch;
}

.profile-card {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 300px;
    min-height: 300px;
    padding: var(--card-pad);
    border-radius: var(--panel-round);
    overflow: hidden;
    color: #ffffff;
    font-family: 'Poppins', sans-serif;
}

.bio {
    position: relative;
    z-index: 1;
    height: 100px;
    min-height: 100px;
    max-height: 100px;
    margin: var(--space-4) 0;
    padding: 0 var(--space-1) var(--space-1) 0;
    text-align: right;
    font-size: 14px;
    line-height: 1.6;
    font-weight: 400;
    opacity: 0.95;

    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: thin;
    scrollbar-color: rgba(255, 255, 255, 0.35) transparent;

    -webkit-mask-image: linear-gradient(
        to bottom,
        #000 0%,
        #000 65%,
        transparent 100%
    );
    mask-image: linear-gradient(
        to bottom,
        #000 0%,
        #000 65%,
        transparent 100%
    );

    transition: mask-image 0.3s ease,
                -webkit-mask-image 0.3s ease;
}

.bio.is-at-bottom {
    -webkit-mask-image: none;
    mask-image: none;
}

.bio::-webkit-scrollbar {
    width: 3px;
}

.bio::-webkit-scrollbar-track {
    background: transparent;
}

.bio::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.35);
    border-radius: var(--round-full);
}

.profile-card::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    opacity: 0.18;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.bg-star {
    position: absolute;
    top: 42%;
    left: 50%;
    width: 460px;
    height: 460px;
    transform: translate(-50%, -50%) rotate(-12deg);
    object-fit: contain;
    filter: brightness(0) invert(1);
    opacity: 0.35;
    pointer-events: none;
    z-index: 0;
}

.card-header,
.bio,
.card-footer {
    position: relative;
    z-index: 1;
}

.card-header {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-3);
}

.user-info {
    text-align: right;
}

.user-info h3 {
    margin: 0;
    font-size: 20px;
    font-weight: 500;
    line-height: 1.3;
    letter-spacing: -0.025em;
}

.user-info .role {
    display: block;
    font-size: 13px;
    font-weight: 400;
    opacity: 0.92;
    margin-top: var(--space-1);
}

.avatar-wrapper {
    flex-shrink: 0;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 3px solid #ffffff;
    overflow: hidden;
    background-color: var(--bg-color);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.avatar-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.bio {
    margin: var(--space-4) 0;
    text-align: right;
    font-size: 14px;
    line-height: 1.6;
    font-weight: 400;
    opacity: 0.95;
}

.card-footer {
    display: flex;
    justify-content: flex-end;
    align-items: center;
}

.github-link {
    display: inline-flex;
    color: #ffffff;
    transition: transform 0.2s ease, opacity 0.2s ease;
}

.github-link:hover {
    transform: scale(1.1);
    opacity: 0.85;
}

.github-link svg {
    width: 26px;
    height: 26px;
}

@media (max-width: 1024px) {
    .team-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 700px) {
    .team-grid {
        grid-template-columns: 1fr;
    }

    .profile-card {
        height: 300px;
        min-height: 300px;
    }

    .user-info h3 {
        font-size: 19px;
    }

    .bio {
        height: 105px;
        min-height: 105px;
        max-height: 105px;
        font-size: 14px;
    }
}
</style>