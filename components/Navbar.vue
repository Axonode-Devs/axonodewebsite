<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-container">
      <a href="#" @click.prevent="goToHome" class="logo">
        <img src="/white-logo.svg" alt="Axonode Logo" class="logo-image" />
      </a>

      <ul class="nav-links desktop-links">
        <li v-for="item in menuItems" :key="item.i18nKey">
          <a
            :href="item.route ?? item.url ?? (item.scrollTo ? `#${item.scrollTo}` : '#')"
            class="nav-item"
            @click.prevent="handleNavClick(item)"
          >
            {{ t(item.i18nKey) }}
          </a>
        </li>
      </ul>

      <div class="nav-actions desktop-actions">
        <LangSwitcher />
        <button class="goToApp" @click="goToApp">{{t('navbar.goToApp')}}</button>
      </div>

      <div class="mobile-right">
        <LangSwitcher />

        <button
          class="mobile-toggle"
          @click="toggleMenu"
          aria-label="Toggle menu"
        >
            <font-awesome-icon :icon="isMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" />
          
        </button>
      </div>
    </div>

    <div class="mobile-drawer" :class="{ 'drawer-open': isMenuOpen }">
      <ul class="mobile-nav-links">
        <li v-for="item in menuItems" :key="item.i18nKey">
          <a
            :href="item.route ?? item.url ?? (item.scrollTo ? `#${item.scrollTo}` : '#')"
            class="nav-item"
            @click.prevent="
              handleNavClick(item);
              closeMenu();
            "
          >
            {{ t(item.i18nKey) }}
          </a>
        </li>
      </ul>

      <div class="mobile-nav-actions">
        <button class="goToApp" @click="closeMenu(); goToApp();">{{ t('navbar.goToApp') }}</button>
      </div>
    </div>

    <div
      class="drawer-backdrop"
      :class="{ 'backdrop-visible': isMenuOpen }"
      @click="closeMenu"
    ></div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from "vue";
import LangSwitcher from "./LangSwitcher.vue";
import { useAuthStore } from "~/stores/auth";

const { t } = useI18n({ useScope: "global" });
const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

type NavItem = {
  i18nKey: string;
  scrollTo?: string;
  route?: string;
  url?: string;
};

const menuItems: NavItem[] = [
  { i18nKey: "navbar.home", scrollTo: "hero" },
  { i18nKey: "navbar.groups", scrollTo: "whatwedo" },
  { i18nKey: "navbar.about", scrollTo: "about" },
  { i18nKey: "navbar.support", scrollTo: "contact" },
  { i18nKey: "navbar.projects", route: "/projects" },
  { i18nKey: "navbar.blog", url: "https://blog.axonode.org" },
];

const NAV_OFFSET = 90;

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) {
    console.warn(`[Navbar] No element found with id="${id}"`);
    return;
  }
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
};

const scrollAfterNavigation = (id: string) => {
  let attempts = 0;
  const tryScroll = () => {
    attempts++;
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
      window.scrollTo({ top, behavior: "smooth" });
    } else if (attempts < 20) {
      setTimeout(tryScroll, 100);
    }
  };
  nextTick(() => setTimeout(tryScroll, 50));
};

const handleNavClick = async (item: NavItem) => {
  if (item.scrollTo) {
    if (route.path !== "/") {
      await router.push("/");
      scrollAfterNavigation(item.scrollTo);
    } else {
      scrollToSection(item.scrollTo);
    }
  } else if (item.route) {
    await router.push(item.route);
  } else if (item.url) {
    window.open(item.url, "_blank", "noopener,noreferrer");
  }
};

const isScrolled = ref(false);
const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};
const closeMenu = () => {
  isMenuOpen.value = false;
};
const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

const goToApp = () => router.push("/app");
const goToHome = () => {
  if (route.path === "/") {
    scrollToSection("hero");
  } else {
    router.push("/").then(() => scrollAfterNavigation("hero"));
  }
};
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  padding: var(--space-3) 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: "Inter", sans-serif;
  pointer-events: none;
}

.nav-container {
  max-width: 1500px;
  width: calc(100% - 2 * var(--page-x));
  margin: 0 auto;
  padding: var(--space-3) var(--space-5);
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: auto;
  background: var(--bg-color);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: var(--card-round);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
}

.navbar.scrolled {
  padding: var(--space-2) 0;
}
.navbar.scrolled .nav-container {
  background: color-mix(in srgb, var(--sc-color) 62%, transparent);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  text-decoration: none;
  pointer-events: auto;
}
.logo-image {
  height: 30px;
  width: auto;
  object-fit: contain;
  display: block;
}

.nav-links {
  display: flex;
  gap: var(--space-5);
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  text-decoration: none;
  padding: var(--space-2);
  color: var(--text-color2);
  font-weight: 300;
  font-size: 0.9rem;
  transition: color 0.2s ease;
  position: relative;
  cursor: pointer;
  font-family: 'Poppins', sans-serif;
}
.nav-item:hover {
  color: var(--text-color3);
}
.nav-item::after {
  content: "";
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -4px;
  left: 0;
  background: linear-gradient(90deg, var(--main1-color) 0%, var(--main3-color) 100%);
  transition: width 0.3s ease;
}
.nav-item:hover::after {
  width: 100%;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.btn-text {
  background: transparent;
  border: none;
  color: var(--text-color3);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  padding: var(--space-2);
  transition: color 0.3s ease;
}

.btn-text:hover {
  color: var(--text-color);
}

@keyframes sweep {
  0% {
    left: -100%;
  }
  100% {
    left: 200%;
  }
}

.goToApp{
  background-color: #fff;
  border-radius: var(--round-full);
  color: var(--bg-color);
  font-weight: 500;
  padding: var(--space-2) var(--space-4);
  font-family: 'Poppins', sans-serif;
  font-size: 0.9rem;
}

.mobile-right {
  display: none;
  align-items: center;
  gap: var(--space-3);
  pointer-events: auto;
}

.mobile-toggle {
  background: none;
  border: none;
  font-size: 1.4rem;
  cursor: pointer;
  color: var(--text-color2);
  padding: var(--space-1);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
}

.mobile-drawer {
  display: none;
  position: fixed;
  top: 0;
  right: -100%;
  width: min(320px, 80vw);
  height: 100dvh;
  background: var(--bg-color);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  padding: var(--space-7) var(--space-5) var(--space-5);
  flex-direction: column;
  gap: 0;
  transition: right 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: -8px 0 32px rgba(0, 0, 0, 0.12);
  z-index: 999;
  pointer-events: auto;
}

.mobile-drawer.drawer-open {
  right: 0;
}

.mobile-nav-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.mobile-nav-links .nav-item {
  font-size: 1.15rem;
  display: block;
  padding: var(--space-3) var(--space-2);
  border-bottom: 1px solid var(--line-color);
}

.mobile-nav-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-top: var(--space-5);
}
.mobile-nav-actions .goToApp {
  min-height: 44px;
}
.btn-text.mobile-btn,
.btn-gradient.mobile-btn {
  width: 100%;
  text-align: center;
  margin-bottom: var(--space-2);
}

.drawer-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 998;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
}
.drawer-backdrop.backdrop-visible {
  opacity: 1;
  pointer-events: auto;
}

@media (max-width: 960px) {
  .desktop-links,
  .desktop-actions {
    display: none;
  }
  .mobile-right {
    display: flex;
  }
  .mobile-drawer {
    display: flex;
  }
  .drawer-backdrop {
    display: block;
  }
  .nav-container {
    padding: var(--space-2) var(--space-4);
  }
}
</style>
