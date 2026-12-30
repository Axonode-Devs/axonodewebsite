import { authService } from '~/utils/api/authService'
import type { UserAccount } from '~/utils/api/authService'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserAccount | null>(null)
  let initPromise: Promise<void> | null = null

  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  const sessionStuck = ref(false)

  async function login(email: string, password: string): Promise<UserAccount> {
    const data = await authService.signIn(email, password)
    user.value = data.user
    sessionStuck.value = false
    return data.user
  }

  async function logout(): Promise<void> {
    try {
      await authService.signOut()
    } finally {
      user.value = null
      initPromise = null
    }
    sessionStuck.value = await authService.isSessionAlive()
  }

  function init(): Promise<void> {
    if (!initPromise) {
      initPromise = authService
        .fetchSession()
        .then(u => {
          if (u) user.value = u
        })
        .catch(err => {
          console.warn('[auth] session init failed:', err?.message || err)
          initPromise = null
        })
    }
    return initPromise
  }

  return {
    user,
    isAuthenticated,
    isAdmin,
    sessionStuck,
    login,
    logout,
    init,
  }
})
