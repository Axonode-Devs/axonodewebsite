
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

interface _GlobalComponents {
  AboutDetails: typeof import("../../components/AboutDetails.vue")['default']
  AnnouncentModal: typeof import("../../components/AnnouncentModal.vue")['default']
  ContactSection: typeof import("../../components/ContactSection.vue")['default']
  FaqSection: typeof import("../../components/FaqSection.vue")['default']
  Footer: typeof import("../../components/Footer.vue")['default']
  GeneralQuestion: typeof import("../../components/GeneralQuestion.vue")['default']
  HDivider: typeof import("../../components/HDivider.vue")['default']
  HeroSection: typeof import("../../components/HeroSection.vue")['default']
  InfoCard: typeof import("../../components/InfoCard.vue")['default']
  InputQuestion: typeof import("../../components/InputQuestion.vue")['default']
  JoinUsSection: typeof import("../../components/JoinUsSection.vue")['default']
  LangSwitcher: typeof import("../../components/LangSwitcher.vue")['default']
  MultipleChoiceQuestion: typeof import("../../components/MultipleChoiceQuestion.vue")['default']
  Navbar: typeof import("../../components/Navbar.vue")['default']
  NodeHeroBackground: typeof import("../../components/NodeHeroBackground.vue")['default']
  SliderQuestion: typeof import("../../components/SliderQuestion.vue")['default']
  TextareaQuestion: typeof import("../../components/TextareaQuestion.vue")['default']
  WhatIsAxonode: typeof import("../../components/WhatIsAxonode.vue")['default']
  WhatWeDo: typeof import("../../components/WhatWeDo.vue")['default']
  NuxtWelcome: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/welcome.vue")['default']
  NuxtLayout: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  NuxtErrorBoundary: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  ClientOnly: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/client-only")['default']
  DevOnly: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/server-placeholder")['default']
  NuxtLink: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-link")['default']
  NuxtLoadingIndicator: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  NuxtTime: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  NuxtRouteAnnouncer: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  NuxtImg: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
  NuxtPicture: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
  NuxtLinkLocale: typeof import("../../node_modules/.pnpm/@nuxtjs+i18n@9.5.6_@vue+com_874f82598787a2e0c7ed387233046f2a/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']
  SwitchLocalePathLink: typeof import("../../node_modules/.pnpm/@nuxtjs+i18n@9.5.6_@vue+com_874f82598787a2e0c7ed387233046f2a/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']
  NuxtPage: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Body']
  NuxtIsland: typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-island")['default']
  LazyAboutDetails: LazyComponent<typeof import("../../components/AboutDetails.vue")['default']>
  LazyAnnouncentModal: LazyComponent<typeof import("../../components/AnnouncentModal.vue")['default']>
  LazyContactSection: LazyComponent<typeof import("../../components/ContactSection.vue")['default']>
  LazyFaqSection: LazyComponent<typeof import("../../components/FaqSection.vue")['default']>
  LazyFooter: LazyComponent<typeof import("../../components/Footer.vue")['default']>
  LazyGeneralQuestion: LazyComponent<typeof import("../../components/GeneralQuestion.vue")['default']>
  LazyHDivider: LazyComponent<typeof import("../../components/HDivider.vue")['default']>
  LazyHeroSection: LazyComponent<typeof import("../../components/HeroSection.vue")['default']>
  LazyInfoCard: LazyComponent<typeof import("../../components/InfoCard.vue")['default']>
  LazyInputQuestion: LazyComponent<typeof import("../../components/InputQuestion.vue")['default']>
  LazyJoinUsSection: LazyComponent<typeof import("../../components/JoinUsSection.vue")['default']>
  LazyLangSwitcher: LazyComponent<typeof import("../../components/LangSwitcher.vue")['default']>
  LazyMultipleChoiceQuestion: LazyComponent<typeof import("../../components/MultipleChoiceQuestion.vue")['default']>
  LazyNavbar: LazyComponent<typeof import("../../components/Navbar.vue")['default']>
  LazyNodeHeroBackground: LazyComponent<typeof import("../../components/NodeHeroBackground.vue")['default']>
  LazySliderQuestion: LazyComponent<typeof import("../../components/SliderQuestion.vue")['default']>
  LazyTextareaQuestion: LazyComponent<typeof import("../../components/TextareaQuestion.vue")['default']>
  LazyWhatIsAxonode: LazyComponent<typeof import("../../components/WhatIsAxonode.vue")['default']>
  LazyWhatWeDo: LazyComponent<typeof import("../../components/WhatWeDo.vue")['default']>
  LazyNuxtWelcome: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  LazyNuxtLayout: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  LazyClientOnly: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/client-only")['default']>
  LazyDevOnly: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  LazyNuxtLink: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  LazyNuxtTime: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  LazyNuxtImg: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
  LazyNuxtPicture: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
  LazyNuxtLinkLocale: LazyComponent<typeof import("../../node_modules/.pnpm/@nuxtjs+i18n@9.5.6_@vue+com_874f82598787a2e0c7ed387233046f2a/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']>
  LazySwitchLocalePathLink: LazyComponent<typeof import("../../node_modules/.pnpm/@nuxtjs+i18n@9.5.6_@vue+com_874f82598787a2e0c7ed387233046f2a/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']>
  LazyNuxtPage: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/head/runtime/components")['Body']>
  LazyNuxtIsland: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@3.21.11_@oxc-project+t_c03b0e0d318f42001a3efa9cb2bdf510/node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
