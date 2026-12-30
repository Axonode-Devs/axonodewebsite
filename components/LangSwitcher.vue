<template>
  <div class="lang-switcher" ref="switcherRef">
    <button class="lang-btn" @click="isOpen = !isOpen" :aria-expanded="isOpen" aria-haspopup="listbox">
      <span class="lang-code">{{ currentLang.code }}</span>
      <font-awesome-icon 
        :icon="['fas', 'chevron-down']" 
        class="chevron" 
        :class="{ 'chevron-open': isOpen }" 
      />
    </button>

    <Transition name="dropdown">
      <ul v-if="isOpen" class="lang-dropdown" role="listbox">
        <li
          v-for="lang in languages"
          :key="lang.locale"
          class="lang-option"
          :class="{ active: locale === lang.locale }"
          @click="selectLang(lang.locale)"
          role="option"
          :aria-selected="locale === lang.locale"
        >
          <span class="lang-flag">{{ lang.flag }}</span>
          <span>{{ lang.name }}</span>
          <!--<font-awesome-icon 
            v-if="locale === lang.locale" 
            :icon="['fas', 'check']" 
            class="check-icon" 
          />-->
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useI18n } from 'vue-i18n';

const { locale, setLocale } = useI18n({ useScope: 'global' });

type LocaleCode = 'en' | 'tr';

const languages: { locale: LocaleCode; code: string; name: string; flag: string }[] = [
  { locale: 'en', code: 'EN', name: 'English', flag: 'US' },
  { locale: 'tr', code: 'TR', name: 'Türkçe',  flag: 'TR' },
];

const isOpen = ref(false);
const switcherRef = ref<HTMLDivElement | null>(null);

const currentLang = computed(
  () => languages.find(l => l.locale === locale.value) ?? languages[0]
);

// Locale files are lazy-loaded: setLocale fetches the messages before switching
// and stores the choice in a cookie. Assigning locale.value directly does neither.
const selectLang = async (newLocale: LocaleCode) => {
  isOpen.value = false;
  await setLocale(newLocale);
};

const onClickOutside = (e: MouseEvent) => {
  if (switcherRef.value && !switcherRef.value.contains(e.target as Node)) {
    isOpen.value = false;
  }
};

onMounted(() => {
  // Move choices saved by the old localStorage version over to the cookie, once
  const legacy = languages.find(l => l.locale === localStorage.getItem('locale'));
  localStorage.removeItem('locale');
  if (legacy) setLocale(legacy.locale);

  document.addEventListener('mousedown', onClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('mousedown', onClickOutside);
});
</script>

<style scoped>
.lang-switcher {
  position: relative;
  display: inline-block;
}

.lang-btn {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--round-full);
  border: 1.8px solid var(--text-color2);
  background: transparent;
  color: var(--text-color2);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.lang-btn:hover {
  background: #fff;
  color: var(--sc-color);
  border-color: var(--sc-color);
}

.lang-flag { font-size: 1rem; line-height: 1; }
.lang-code { letter-spacing: 0.05em; }

.chevron {
  font-size: 0.65rem;
  transition: transform 0.25s ease;
  opacity: 0.6;
}
.chevron-open { transform: rotate(180deg); }

.lang-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 140px;
  background: var(--bg-color);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--line-color);
  border-radius: var(--round-3);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  list-style: none;
  margin: 0;
  padding: var(--space-1);
  z-index: 1100;
  overflow: hidden;
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
  
  display: flex;
  flex-direction: column; 
  gap: var(--space-1);
}

.lang-option {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--round-2);
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--text-color2);
  cursor: pointer;
  transition: background 0.15s ease;
}

.lang-option:hover {
  background: var(--sc-color);
  color: #fff;
}

.lang-option.active {
  background: var(--sc-color);
  color: #fff;
  font-weight: 500;
}

.check-icon {
  margin-left: auto;
  font-size: 0.75rem;
  color: var(--text-color);
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.97);
}
</style>