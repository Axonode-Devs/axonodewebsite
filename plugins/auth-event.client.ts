export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()

  window.addEventListener('axonode:session-expired', async () => {
    authStore.$reset()
    await navigateTo('/login')
  })
})
