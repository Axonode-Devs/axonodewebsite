
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T


export const AboutDetails: typeof import("../components/AboutDetails.vue")['default']
export const AnnouncentModal: typeof import("../components/AnnouncentModal.vue")['default']
export const ContactSection: typeof import("../components/ContactSection.vue")['default']
export const FaqSection: typeof import("../components/FaqSection.vue")['default']
export const Footer: typeof import("../components/Footer.vue")['default']
export const GeneralQuestion: typeof import("../components/GeneralQuestion.vue")['default']
export const HDivider: typeof import("../components/HDivider.vue")['default']
export const HeroSection: typeof import("../components/HeroSection.vue")['default']
export const InfoCard: typeof import("../components/InfoCard.vue")['default']
export const InputQuestion: typeof import("../components/InputQuestion.vue")['default']
export const JoinUsSection: typeof import("../components/JoinUsSection.vue")['default']
export const LangSwitcher: typeof import("../components/LangSwitcher.vue")['default']
export const MultipleChoiceQuestion: typeof import("../components/MultipleChoiceQuestion.vue")['default']
export const Navbar: typeof import("../components/Navbar.vue")['default']
export const NodeHeroBackground: typeof import("../components/NodeHeroBackground.vue")['default']
export const SliderQuestion: typeof import("../components/SliderQuestion.vue")['default']
export const TextareaQuestion: typeof import("../components/TextareaQuestion.vue")['default']
export const WhatIsAxonode: typeof import("../components/WhatIsAxonode.vue")['default']
export const WhatWeDo: typeof import("../components/WhatWeDo.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtLinkLocale: typeof import("../node_modules/.pnpm/@nuxtjs+i18n@9.5.6_@vue+com_874f82598787a2e0c7ed387233046f2a/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']
export const SwitchLocalePathLink: typeof import("../node_modules/.pnpm/@nuxtjs+i18n@9.5.6_@vue+com_874f82598787a2e0c7ed387233046f2a/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']
export const NuxtPage: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyAboutDetails: LazyComponent<typeof import("../components/AboutDetails.vue")['default']>
export const LazyAnnouncentModal: LazyComponent<typeof import("../components/AnnouncentModal.vue")['default']>
export const LazyContactSection: LazyComponent<typeof import("../components/ContactSection.vue")['default']>
export const LazyFaqSection: LazyComponent<typeof import("../components/FaqSection.vue")['default']>
export const LazyFooter: LazyComponent<typeof import("../components/Footer.vue")['default']>
export const LazyGeneralQuestion: LazyComponent<typeof import("../components/GeneralQuestion.vue")['default']>
export const LazyHDivider: LazyComponent<typeof import("../components/HDivider.vue")['default']>
export const LazyHeroSection: LazyComponent<typeof import("../components/HeroSection.vue")['default']>
export const LazyInfoCard: LazyComponent<typeof import("../components/InfoCard.vue")['default']>
export const LazyInputQuestion: LazyComponent<typeof import("../components/InputQuestion.vue")['default']>
export const LazyJoinUsSection: LazyComponent<typeof import("../components/JoinUsSection.vue")['default']>
export const LazyLangSwitcher: LazyComponent<typeof import("../components/LangSwitcher.vue")['default']>
export const LazyMultipleChoiceQuestion: LazyComponent<typeof import("../components/MultipleChoiceQuestion.vue")['default']>
export const LazyNavbar: LazyComponent<typeof import("../components/Navbar.vue")['default']>
export const LazyNodeHeroBackground: LazyComponent<typeof import("../components/NodeHeroBackground.vue")['default']>
export const LazySliderQuestion: LazyComponent<typeof import("../components/SliderQuestion.vue")['default']>
export const LazyTextareaQuestion: LazyComponent<typeof import("../components/TextareaQuestion.vue")['default']>
export const LazyWhatIsAxonode: LazyComponent<typeof import("../components/WhatIsAxonode.vue")['default']>
export const LazyWhatWeDo: LazyComponent<typeof import("../components/WhatWeDo.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtLinkLocale: LazyComponent<typeof import("../node_modules/.pnpm/@nuxtjs+i18n@9.5.6_@vue+com_874f82598787a2e0c7ed387233046f2a/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']>
export const LazySwitchLocalePathLink: LazyComponent<typeof import("../node_modules/.pnpm/@nuxtjs+i18n@9.5.6_@vue+com_874f82598787a2e0c7ed387233046f2a/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
