export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore()
  if (authStore.isAuthenticated) {
    return navigateTo({ path: '/login', query: { stillLoggedIn: '1' } })
  }
})
