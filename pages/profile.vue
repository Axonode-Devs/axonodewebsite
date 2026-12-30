<template>
  <div class="profile-page">
    

    <div class="profile-wrapper">
      <div class="profile-container" v-if="authStore.user">
        <aside class="sidebar">
          <div class="avatar-block">
            <div class="avatar">{{ authStore.user.email?.[0]?.toUpperCase() ?? '?' }}</div>
            <p class="avatar-email">{{ authStore.user.email }}</p>
            <div class="user-meta">
              <span class="status-pill">
                {{ authStore.user.role === 'admin' ? $t('profile.account.role_admin') : $t('profile.account.role_default') }}
              </span>
            </div>
          </div>

          <div class="sidebar-footer">
            <button class="sign-out-btn" @click="handleSignOut">
              <span>↺</span>
              {{ $t('profile.actions.sign_out') }}
            </button>
          </div>
        </aside>

        <main class="content">
          <section class="section">
            <div class="section-header">
              <h2>{{ $t('profile.account.title') }}</h2>
              <p class="section-sub">{{ $t('profile.account.subtitle') }}</p>
            </div>

            <div class="detail-card">
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.account.id_label') }}</span>
                <span class="detail-value">{{ authStore.user.id }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.account.username_label') }}</span>
                <span class="detail-value">{{ authStore.user.username }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.account.email_label') }}</span>
                <span class="detail-value">{{ authStore.user.email }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.account.role_label') }}</span>
                <span class="detail-value">
                  {{ authStore.user.role === 'admin' ? $t('profile.account.role_admin') : $t('profile.account.role_default') }}
                </span>
              </div>
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.account.status_label') }}</span>
                <span class="detail-value">
                  <span class="status-pill" :class="{ 'status-inactive': !authStore.user.is_active }">
                    {{ authStore.user.is_active ? $t('profile.account.status_active') : $t('profile.account.status_inactive') }}
                  </span>
                </span>
              </div>
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.account.created_label') }}</span>
                <span class="detail-value">{{ formatDate(authStore.user.created_at) }}</span>
              </div>
            </div>
          </section>

          <section class="section">
            <div class="section-header">
              <h2>{{ $t('profile.profile.title') }}</h2>
              <p class="section-sub">{{ $t('profile.profile.subtitle') }}</p>
            </div>

            <div class="detail-card" v-if="authStore.user.profile">
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.profile.fullname_label') }}</span>
                <span class="detail-value">{{ authStore.user.profile.fullname }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.profile.english_label') }}</span>
                <span class="detail-value">
                  {{ authStore.user.profile.english_level
                    ? $t(`profile.profile.english_levels.${authStore.user.profile.english_level}`)
                    : $t('profile.profile.not_provided') }}
                </span>
              </div>
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.profile.experience_label') }}</span>
                <span class="detail-value">
                  {{ authStore.user.profile.experience_level
                    ? $t(`profile.profile.experience_levels.${authStore.user.profile.experience_level}`)
                    : $t('profile.profile.not_provided') }}
                </span>
              </div>
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.profile.main_interest_label') }}</span>
                <span class="detail-value">
                  {{ authStore.user.profile.main_interest
                    ? $t(`application_form.interest_areas.${authStore.user.profile.main_interest}.label`)
                    : $t('profile.profile.not_provided') }}
                </span>
              </div>
              <div class="detail-row">
                <span class="detail-label">{{ $t('profile.profile.sub_interest_label') }}</span>
                <span class="detail-value tag-list" v-if="authStore.user.profile.sub_interest?.length">
                  <span
                    v-for="interest in authStore.user.profile.sub_interest"
                    :key="interest"
                    class="status-pill"
                  >
                    {{ interestSubLabel(interest) }}
                  </span>
                </span>
                <span class="detail-value" v-else>{{ $t('profile.profile.not_provided') }}</span>
              </div>
            </div>
            <p class="empty-profile" v-else>{{ $t('profile.profile.empty') }}</p>
          </section>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' });
useHead({ title: 'Profil | Axonode' });
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '~/stores/auth'
import Navbar from '../components/Navbar.vue'

const router = useRouter()
const { t } = useI18n()
const authStore = useAuthStore()

const handleSignOut = async () => {
  await authStore.logout()
  if (authStore.sessionStuck) {
    router.push({ path: '/login', query: { stillLoggedIn: '1' } })
    return
  }
  router.push('/')
}

const formatDate = (value: string) => {
  const date = new Date(value)
  return isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
}

const interestAreas = ['technology', 'design', 'business', 'creative']

const interestSubLabel = (key: string) => {
  for (const area of interestAreas) {
    const path = `application_form.interest_areas.${area}.sub.${key}`
    if (t(path) !== path) return t(path)
  }
  return key
}
</script>
<style scoped>
.profile-page {
  min-height: 100dvh;
  background-color: var(--bg-color);
  overflow: hidden;
  position: relative;
}

.profile-page::before,
.profile-page::after {
  content: '';
  position: fixed;
  border-radius: 50%;
  filter: blur(130px);
  opacity: 0.1;
  pointer-events: none;
  z-index: 0;
}
.profile-page::before {
  width: 550px;
  height: 550px;
  background: var(--accent-color);
  top: -120px;
  left: -180px;
  animation: driftA 16s ease-in-out infinite alternate;
}
.profile-page::after {
  width: 450px;
  height: 450px;
  background: var(--accent-secondary);
  bottom: -100px;
  right: -140px;
  animation: driftB 20s ease-in-out infinite alternate-reverse;
}
@keyframes driftA {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(50px, 35px) scale(1.08); }
}
@keyframes driftB {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(-35px, -25px) scale(1.06); }
}

.profile-wrapper {
  position: relative;
  z-index: 1;
  padding: var(--page-top) var(--page-x) var(--section-y);
  display: flex;
  justify-content: center;
}

.profile-container {
  max-width: 1100px;
  width: 100%;
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: var(--space-4);
  align-items: start;
}

.sidebar {
  border-radius: var(--panel-round);
  border: 0.5px solid var(--border-color);
  background: var(--bg-color);
  padding: var(--card-pad);
  position: sticky;
  top: var(--page-top);
}

.avatar-block {
  text-align: center;
  padding-bottom: var(--space-4);
  margin-bottom: var(--space-4);
  border-bottom: 0.5px solid var(--border-color);
}

.avatar {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent-color) 0%, var(--accent-secondary) 100%);
  margin: 0 auto var(--space-3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.4rem;
  color: #fff;
}

.avatar-email {
  font-size: 12.5px;
  color: var(--text-color);
  opacity: 0.5;
  word-break: break-all;
  margin: 0;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.sidebar-nav button {
  background: transparent;
  border: none;
  text-align: left;
  padding: var(--space-3) var(--space-3);
  border-radius: var(--round-full);
  color: var(--text-color);
  opacity: 0.55;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, opacity 0.15s;
}
.sidebar-nav button:hover {
  background: var(--trd-color);
  opacity: 0.85;
}
.sidebar-nav button.active {
  background: var(--trd-color);
  opacity: 1;
  color: var(--text-color);
}

/* â”€â”€ Content panel â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
.content {
  border-radius: var(--panel-round);
  border: 0.5px solid var(--border-color);
  background: var(--sc-color);
  padding: var(--panel-y) var(--panel-x);
  box-shadow: 0 18px 70px rgba(0, 0, 0, 0.06);
}

.detail-card {
  display: grid;
  gap: var(--space-3);
  padding: var(--card-pad);
  border-radius: var(--card-round);
  background: var(--trd-color);
  border: 0.5px solid var(--border-color);
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) 0;
  border-bottom: 0.5px solid var(--line-color);
}

.detail-row:last-child {
  border-bottom: 0;
}

.detail-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-color);
  opacity: 0.7;
}

.detail-value {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-color);
  text-align: right;
  word-break: break-word;
}

/* â”€â”€ Section header â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
.section-header {
  margin-bottom: var(--space-5);
  padding-bottom: var(--space-4);
  border-bottom: 0.5px solid var(--border-color);
}

.section-header h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 var(--space-2);
  color: var(--text-color);
  letter-spacing: -0.02em;
}

.section-sub {
  font-size: 13.5px;
  color: var(--text-color);
  opacity: 0.45;
  margin: 0;
  line-height: 1.6;
}

/* â”€â”€ Sidebar footer â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
.sidebar-footer {
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 0.5px solid var(--border-color);
}

.sign-out-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-3);
  border: 0.5px solid rgba(255, 107, 107, 0.28);
  border-radius: var(--round-full);
  background: rgba(255, 107, 107, 0.08);
  color: var(--error-color);
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: transform 0.17s ease, box-shadow 0.17s ease;
}

.sign-out-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 24px rgba(255, 107, 107, 0.12);
}

.user-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  margin-top: var(--space-3);
}

.status-pill {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--round-full);
  font-size: 11px;
  font-weight: 600;
  color: var(--text-color2);
  background: var(--trd-color);
  border: 0.5px solid var(--line-color);
  opacity: 0.95;
}

.status-inactive {
  color: var(--error-color);
  background: rgba(255, 107, 107, 0.08);
  border-color: rgba(255, 107, 107, 0.28);
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--space-2);
}

.empty-profile {
  font-size: 13.5px;
  color: var(--text-color);
  opacity: 0.45;
  margin: 0;
}

/* â”€â”€ Form â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
.form-group {
  margin-bottom: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.form-group label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-color);
  opacity: 0.8;
}

.form-group input {
  padding: var(--control-y) var(--control-x);
  border-radius: var(--round-full);
  border: 0.5px solid var(--border-color);
  background: var(--trd-color);
  color: var(--text-color);
  font-size: 16px;
  font-family: inherit;
  outline: none;
  transition: border-color 0.18s;
}
.form-group input:focus:not(.input-disabled) {
  border-color: var(--accent-color);
}

.input-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.form-group small {
  font-size: 12px;
  color: var(--text-color);
  opacity: 0.4;
  line-height: 1.5;
}

.btn-save {
  margin-top: var(--space-2);
  padding: var(--control-y) var(--space-5);
  font-size: 13.5px;
  font-weight: 600;
  border-radius: var(--round-full);
  cursor: pointer;
  border: 0.5px solid var(--border-color);
  color: var(--text-color);
  background: var(--trd-color);
  font-family: inherit;
  transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s;
}
.btn-save:hover:not(:disabled) {
  transform: translateY(-2px);
  border-color: var(--accent-color);
  box-shadow: 0 6px 24px rgba(254, 120, 178, 0.2);
}
.btn-save:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* â”€â”€ Alerts â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
.alert {
  padding: var(--space-3) var(--space-4);
  border-radius: var(--round-3);
  font-size: 13.5px;
  margin-bottom: var(--space-4);
  line-height: 1.5;
}
.alert-success {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
  border: 0.5px solid rgba(16, 185, 129, 0.25);
}
.alert-danger {
  background: rgba(255, 107, 107, 0.1);
  color: var(--error-color);
  border: 0.5px solid rgba(255, 107, 107, 0.25);
}

/* â”€â”€ Responsive â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
@media (max-width: 768px) {
  .profile-container { grid-template-columns: 1fr; }
  .sidebar           { position: static; }
  .detail-row        { flex-direction: column; align-items: flex-start; }
  .detail-value      { text-align: left; }
}
</style>
