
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
  /**
   * Displays the welcome screen used by new Nuxt projects.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
   */
  NuxtWelcome: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/welcome.vue")['default']
  /**
   * Renders the selected layout around pages or error content.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
   */
  NuxtLayout: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  /**
   * Catches client-side errors from its default slot and renders an error slot.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
   */
  NuxtErrorBoundary: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  /**
   * Renders its default slot only on the client, with an optional server fallback.
   *
   * @see https://nuxt.com/docs/4.x/api/components/client-only
   */
  ClientOnly: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/client-only")['default']
  /**
   * Renders its content only during development.
   *
   * @see https://nuxt.com/docs/4.x/api/components/dev-only
   */
  DevOnly: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/server-placeholder")['default']
  /**
   * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
   */
  NuxtLink: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-link")['default']
  /**
   * Displays a progress bar during page navigation.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
   */
  NuxtLoadingIndicator: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  /**
   * Formats dates and times consistently across server and client using the user's locale.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
   */
  NuxtTime: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  /**
   * Announces route changes to assistive technologies using the current page title.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
   */
  NuxtRouteAnnouncer: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  /**
   * Announces dynamic content changes to assistive technologies.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
   */
  NuxtAnnouncer: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']
  /**
   * Renders an optimized image through the Nuxt Image module.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-img
   */
  NuxtImg: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
  /**
   * Renders responsive optimized images through the Nuxt Image module.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-picture
   */
  NuxtPicture: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
  NuxtLinkLocale: typeof import("../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+s_24e9e6d42a94382a658ae901e41b0904/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']
  SwitchLocalePathLink: typeof import("../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+s_24e9e6d42a94382a658ae901e41b0904/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']
  /**
   * Renders the current page from the `pages/` directory.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
   */
  NuxtPage: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Body']
  /**
   * Renders a non-interactive server component without shipping client-side JavaScript.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
   */
  NuxtIsland: typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-island")['default']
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
  /**
   * Lazy-loaded version of `<NuxtWelcome>`.
   *
   * Displays the welcome screen used by new Nuxt projects.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-welcome
   */
  LazyNuxtWelcome: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  /**
   * Lazy-loaded version of `<NuxtLayout>`.
   *
   * Renders the selected layout around pages or error content.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-layout
   */
  LazyNuxtLayout: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  /**
   * Lazy-loaded version of `<NuxtErrorBoundary>`.
   *
   * Catches client-side errors from its default slot and renders an error slot.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-error-boundary
   */
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  /**
   * Lazy-loaded version of `<ClientOnly>`.
   *
   * Renders its default slot only on the client, with an optional server fallback.
   *
   * @see https://nuxt.com/docs/4.x/api/components/client-only
   */
  LazyClientOnly: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/client-only")['default']>
  /**
   * Lazy-loaded version of `<DevOnly>`.
   *
   * Renders its content only during development.
   *
   * @see https://nuxt.com/docs/4.x/api/components/dev-only
   */
  LazyDevOnly: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  /**
   * Lazy-loaded version of `<NuxtLink>`.
   *
   * A drop-in replacement for Vue Router's `<RouterLink>` and the HTML `<a>` element.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-link
   */
  LazyNuxtLink: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  /**
   * Lazy-loaded version of `<NuxtLoadingIndicator>`.
   *
   * Displays a progress bar during page navigation.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-loading-indicator
   */
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  /**
   * Lazy-loaded version of `<NuxtTime>`.
   *
   * Formats dates and times consistently across server and client using the user's locale.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-time
   */
  LazyNuxtTime: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  /**
   * Lazy-loaded version of `<NuxtRouteAnnouncer>`.
   *
   * Announces route changes to assistive technologies using the current page title.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-route-announcer
   */
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  /**
   * Lazy-loaded version of `<NuxtAnnouncer>`.
   *
   * Announces dynamic content changes to assistive technologies.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-announcer
   */
  LazyNuxtAnnouncer: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-announcer")['default']>
  /**
   * Lazy-loaded version of `<NuxtImg>`.
   *
   * Renders an optimized image through the Nuxt Image module.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-img
   */
  LazyNuxtImg: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
  /**
   * Lazy-loaded version of `<NuxtPicture>`.
   *
   * Renders responsive optimized images through the Nuxt Image module.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-picture
   */
  LazyNuxtPicture: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
  LazyNuxtLinkLocale: LazyComponent<typeof import("../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+s_24e9e6d42a94382a658ae901e41b0904/node_modules/@nuxtjs/i18n/dist/runtime/components/NuxtLinkLocale")['default']>
  LazySwitchLocalePathLink: LazyComponent<typeof import("../../node_modules/.pnpm/@nuxtjs+i18n@10.6.0_@nuxt+s_24e9e6d42a94382a658ae901e41b0904/node_modules/@nuxtjs/i18n/dist/runtime/components/SwitchLocalePathLink")['default']>
  /**
   * Lazy-loaded version of `<NuxtPage>`.
   *
   * Renders the current page from the `pages/` directory.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-page
   */
  LazyNuxtPage: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/head/runtime/components")['Body']>
  /**
   * Lazy-loaded version of `<NuxtIsland>`.
   *
   * Renders a non-interactive server component without shipping client-side JavaScript.
   *
   * @see https://nuxt.com/docs/4.x/api/components/nuxt-island
   */
  LazyNuxtIsland: LazyComponent<typeof import("../../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-sy_247bb059613d9c0daea2c55015b46709/node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
