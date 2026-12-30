declare module '#app' {
  interface PageMeta {
    /** Translation key shown as the title in the app's top bar */
    appTitle?: string
  }
}

declare module 'vue-router' {
  interface RouteMeta {
    appTitle?: string
  }
}

export {}
