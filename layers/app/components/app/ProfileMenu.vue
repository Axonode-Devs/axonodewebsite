<template>
  <AppMenu :label="$t('app.profile.label')">
    <template #trigger>
      <span v-if="user" class="initial">{{ name.charAt(0).toUpperCase() }}</span>
      <FontAwesomeIcon v-else :icon="faUser" />
    </template>

    <template #default="{ close }">
      <template v-if="user">
        <p class="who">
          <strong>{{ name }}</strong>
          <span>{{ user.email }}</span>
        </p>
        <NuxtLink to="/profile" class="entry" @click="close()">{{ $t('app.profile.view') }}</NuxtLink>
        <button type="button" class="entry" @click="signOut(close)">{{ $t('app.profile.sign_out') }}</button>
      </template>
      <template v-else>
        <p class="who">{{ $t('app.profile.guest') }}</p>
        <NuxtLink to="/login" class="entry" @click="close()">{{ $t('app.profile.sign_in') }}</NuxtLink>
        <NuxtLink to="/join" class="entry" @click="close()">{{ $t('app.profile.join') }}</NuxtLink>
      </template>
    </template>
  </AppMenu>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()
const user = computed(() => authStore.user)
const name = computed(() => user.value?.profile?.fullname || user.value?.username || '')

// The access token lives in memory, so a page refresh needs the session restored
onMounted(() => {
  if (!authStore.isAuthenticated) authStore.init()
})

const signOut = async (close: () => void) => {
  close()
  try {
    await authStore.logout()
  } catch {
    // The store clears the user even when the request fails
  }
  if (authStore.sessionStuck) await navigateTo({ path: '/login', query: { stillLoggedIn: '1' } })
}
</script>

<style scoped>
.initial { font-weight: 600; }

.who {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: var(--space-2) var(--space-3);
  color: var(--text-color3);
  font-size: 0.875rem;
  overflow-wrap: anywhere;
}

.who strong {
  color: var(--text-color);
  font-size: 1rem;
  font-weight: 600;
}

.entry {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 44px;
  padding: var(--space-2) var(--space-3);
  border: 0;
  border-radius: var(--round-3);
  background: none;
  color: var(--text-color);
  font-size: 0.9375rem;
  font-weight: 500;
}

.entry:hover { background: var(--trd-color); }
</style>
