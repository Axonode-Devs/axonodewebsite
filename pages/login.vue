<template>
  
  <div class="login-container">
    <div class="login-content">
      <div class="login-box">
        <div class="login-header">
          <h1>{{ $t('login.title') }}</h1>
          <p class="subtitle">{{ $t('login.subtitle') }}</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <input 
              id="email"
              type="email" 
              v-model="email" 
              :placeholder="$t('login.form.email.placeholder')" 
              required 
            />
          </div>

          <div class="form-group">
            <input 
              id="password"
              type="password" 
              v-model="password" 
              :placeholder="$t('login.form.password.placeholder')" 
              required 
            />
          </div>

          <button type="submit" class="login-btn" :disabled="loading">
            <span v-if="!loading">{{ $t('login.form.submit.label') }}</span>
            <span v-else class="loading-spinner">
              <font-awesome-icon :icon="['fas', 'circle-notch']" spin />
              {{ $t('login.form.submit.submitting') }}
            </span>
          </button>
          <router-link to="/join" class="join-link">
            {{ $t('login.does_not_have_account') }}
          </router-link>
        </form>

        <Transition name="fade">
          <p v-if="stillLoggedIn" class="notice-message">
            <font-awesome-icon :icon="['fas', 'circle-exclamation']" /> {{ $t('login.still_logged_in') }}
          </p>
        </Transition>

        <Transition name="fade">
          <p v-if="errorMsg" class="error-message">
            <font-awesome-icon :icon="['fas', 'circle-exclamation']" /> {{ errorMsg }}
          </p>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Giriş Yap | Axonode' });
import { ref } from 'vue';
import { useAuthStore } from '~/stores/auth';
import { ApiError } from '~/utils/api/error';

const route = useRoute();
const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMsg = ref('');
const stillLoggedIn = ref(route.query.stillLoggedIn === '1');
const router = useRouter();
const authStore = useAuthStore();

const handleLogin = async () => {
  loading.value = true;
  errorMsg.value = '';

  try {
   
    await authStore.login(email.value.trim(), password.value);
   
    
    router.push('/');
  } catch (error) {
    if (error instanceof ApiError) {
      errorMsg.value = error.message; 
    } else if (error instanceof Error) {
      errorMsg.value = error.message;
    } else {
      errorMsg.value = 'An unexpected connection error occurred.';
    }
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-container {
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-color);
  padding: var(--page-x);
}

.login-content {
  width: 100%;
  max-width: 420px;
}

.login-box {
  background-color: var(--sc-color);
  backdrop-filter: blur(10px);
  border: 2px dashed var(--border-color);
  border-radius: var(--panel-round);
  padding: var(--panel-y) var(--panel-x);
  animation: slideUp 0.6s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-header {
  text-align: center;
  margin-bottom: var(--space-5);
}

.login-header h1 {
  font-size: 28px;
  font-weight: 700;
  margin: 0;
  background: linear-gradient(to left, var(--main3-color),var(--main2-color), var(--main1-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-family: 'Poppins', sans-serif;
}

.subtitle {
  font-size: 14px;
  color: var(--text-color);
  margin: 0;
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.form-group input {
  padding: var(--control-y) var(--control-x);
  background: var(--bg-color);
  border: 1px solid var(--border-color);
  border-radius: var(--round-full);
  color: #fff;
  font-size: 16px;
  transition: all 0.3s ease;
  font-family: inherit;
}

.form-group input::placeholder {
  color: var(--text-color3);
}

.form-group input:focus {
  outline: none;
  border-color: var(--main1-color);
}

.login-btn {
  width: 50%;
  margin: 0 auto;
  padding: var(--control-y) var(--control-x);
  background: var(--main3-color);
  color: var(--text-color);
  border: none;
  border-radius: var(--round-full);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.3px;
  margin-top: var(--space-2);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
}

.join-link {
  display: block;
  text-align: center;
  font-size: 12px;
  color: var(--main3-color);
  text-decoration: underline;
  transition: color 0.3s ease;
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
  text-underline-position: under;
}


.login-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.login-btn:active:not(:disabled) {
  transform: translateY(0);
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-spinner {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.loading-spinner svg {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.error-message {
  color: var(--error-color);
  font-size: 13px;
  text-align: center;
  margin: 0;
  padding: var(--space-3);
  background: rgba(255, 107, 107, 0.1);
  border-radius: var(--round-3);
  border-left: 3px solid var(--error-color);
}

.notice-message {
  color: var(--text-color2);
  font-size: 13px;
  text-align: center;
  margin: var(--space-4) 0 0;
  padding: var(--space-3);
  background: color-mix(in srgb, var(--accent-color) 8%, transparent);
  border-radius: var(--round-3);
  border-left: 3px solid var(--accent-color);
}

.notice-message svg {
  color: var(--accent-color);
}

.divider {
  margin: var(--space-4) 0;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  color: var(--text-color3);
  font-size: 12px;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--line-color);
}

.admin-btn {
  width: 100%;
  padding: var(--control-y) var(--control-x);
  background: transparent;
  color: var(--accent-color);
  border: 1.5px solid var(--accent-color);
  border-radius: var(--round-full);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.3px;
}

.admin-btn:hover {
  background: rgba(120, 222, 231, 0.1);
  transform: translateY(-1px);
}

.admin-btn:active {
  transform: translateY(0);
}
</style>
