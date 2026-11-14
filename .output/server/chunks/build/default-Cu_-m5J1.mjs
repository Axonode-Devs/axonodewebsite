import { _ as _plugin_vue_export_helper_default, b as useRouter, u as useRoute } from '../virtual/entry.mjs';
import { s as ssrRenderList$2 } from './render-list-h9p8t4hP.mjs';
import { u as useI18n } from './vue-i18n-ISINNRZ3.mjs';
import { u as useAuthStore } from './auth-DEhWmAm9.mjs';
import { defineComponent, ref, resolveComponent, mergeProps, unref, computed, useSSRContext } from 'vue';
import { i as publicAssetsURL } from '../_/nitro.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderAttr, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import 'node:module';
import 'node:buffer';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import 'pinia';
import 'vue-router';
import 'axios';
import 'node:events';
import 'consola';
import 'node:crypto';
import 'sitemapd/parse';

// \0virtual:public?%2Ftitlenavbar.svg
var _virtual_public__2Ftitlenavbar_default = publicAssetsURL("/titlenavbar.svg");
// components/LangSwitcher.vue?vue&type=script&setup=true&lang.ts
var LangSwitcher_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "LangSwitcher",
	__ssrInlineRender: true,
	setup(__props) {
		const { locale } = useI18n({ useScope: "global" });
		const languages = [{
			locale: "en",
			code: "EN",
			name: "English",
			flag: "US"
		}, {
			locale: "tr",
			code: "TR",
			name: "Türkçe",
			flag: "TR"
		}];
		const isOpen = ref(false);
		const switcherRef = ref(null);
		const currentLang = computed(() => languages.find((l) => l.locale === locale.value) ?? languages[0]);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: "lang-switcher",
				ref_key: "switcherRef",
				ref: switcherRef
			}, _attrs))} data-v-67792b56><button class="lang-btn"${ssrRenderAttr("aria-expanded", isOpen.value)} aria-haspopup="listbox" data-v-67792b56><span class="lang-code" data-v-67792b56>${ssrInterpolate(currentLang.value.code)}</span>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, {
				icon: ["fas", "chevron-down"],
				class: ["chevron", { "chevron-open": isOpen.value }]
			}, null, _parent));
			_push(`</button>`);
			if (isOpen.value) {
				_push(`<ul class="lang-dropdown" role="listbox" data-v-67792b56><!--[-->`);
				ssrRenderList$2(languages, (lang) => {
					_push(`<li class="${ssrRenderClass([{ active: unref(locale) === lang.locale }, "lang-option"])}" role="option"${ssrRenderAttr("aria-selected", unref(locale) === lang.locale)} data-v-67792b56><span class="lang-flag" data-v-67792b56>${ssrInterpolate(lang.flag)}</span><span data-v-67792b56>${ssrInterpolate(lang.name)}</span>`);
					if (unref(locale) === lang.locale) _push(ssrRenderComponent(_component_font_awesome_icon, {
						icon: ["fas", "check"],
						class: "check-icon"
					}, null, _parent));
					else _push(`<!---->`);
					_push(`</li>`);
				});
				_push(`<!--]--></ul>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// components/LangSwitcher.vue
var _sfc_setup$3 = LangSwitcher_vue_vue_type_script_setup_true_lang_default.setup;
LangSwitcher_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LangSwitcher.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var LangSwitcher_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(LangSwitcher_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-67792b56"]]), { __name: "LangSwitcher" });
// components/Navbar.vue?vue&type=script&setup=true&lang.ts
var Navbar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Navbar",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n({ useScope: "global" });
		useRouter();
		useRoute();
		const authStore = useAuthStore();
		const menuItems = [
			{
				label: "Home",
				i18nKey: "navbar.home",
				scrollTo: "hero",
				target: "#hero"
			},
			{
				label: "Groups",
				i18nKey: "navbar.groups",
				scrollTo: "whatwedo",
				target: "#groups"
			},
			{
				label: "About",
				i18nKey: "navbar.about",
				scrollTo: "about",
				target: "#about"
			},
			{
				label: "Support",
				i18nKey: "navbar.support",
				scrollTo: "contact",
				target: "#support"
			},
			{
				label: "Projects",
				i18nKey: "navbar.projects",
				route: "/projects"
			},
			{
				label: "Blog",
				i18nKey: "navbar.blog",
				url: new URL("https://blog.axonode.org")
			}
		];
		const isScrolled = ref(false);
		const isMenuOpen = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<nav${ssrRenderAttrs(mergeProps({ class: ["navbar", { scrolled: isScrolled.value }] }, _attrs))} data-v-5a1830d7><div class="nav-container" data-v-5a1830d7><a href="#" class="logo" data-v-5a1830d7><img${ssrRenderAttr("src", _virtual_public__2Ftitlenavbar_default)} alt="Axonode Logo" class="logo-image" data-v-5a1830d7></a><ul class="nav-links desktop-links" data-v-5a1830d7><!--[-->`);
			ssrRenderList$2(menuItems, (item) => {
				_push(`<li data-v-5a1830d7><a${ssrRenderAttr("href", item.target ?? (item.url ? item.url.toString() : "#"))} class="nav-item" data-v-5a1830d7>${ssrInterpolate(unref(t)(item.i18nKey))}</a></li>`);
			});
			_push(`<!--]--></ul><div class="nav-actions desktop-actions" data-v-5a1830d7>`);
			_push(ssrRenderComponent(LangSwitcher_default, null, null, _parent));
			if (!unref(authStore).isAuthenticated) _push(`<button class="btn-gradient" data-v-5a1830d7>${ssrInterpolate(unref(t)("navbar.login"))}</button>`);
			else _push(`<!---->`);
			if (!unref(authStore).isAuthenticated) _push(`<button class="btn-gradient" data-v-5a1830d7>${ssrInterpolate(unref(t)("navbar.joinUs"))}</button>`);
			else _push(`<button class="btn-gradient" data-v-5a1830d7>${ssrInterpolate(unref(t)("profile.title"))}</button>`);
			_push(`</div><div class="mobile-right" data-v-5a1830d7>`);
			_push(ssrRenderComponent(LangSwitcher_default, null, null, _parent));
			_push(`<button class="mobile-toggle" aria-label="Toggle menu" data-v-5a1830d7>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, { icon: isMenuOpen.value ? "fa-solid fa-xmark" : "fa-solid fa-bars" }, null, _parent));
			_push(`</button></div></div><div class="${ssrRenderClass([{ "drawer-open": isMenuOpen.value }, "mobile-drawer"])}" data-v-5a1830d7><ul class="mobile-nav-links" data-v-5a1830d7><!--[-->`);
			ssrRenderList$2(menuItems, (item) => {
				_push(`<li data-v-5a1830d7><a${ssrRenderAttr("href", item.target ?? (item.url ? item.url.toString() : "#"))} class="nav-item" data-v-5a1830d7>${ssrInterpolate(unref(t)(item.i18nKey))}</a></li>`);
			});
			_push(`<!--]--></ul><div class="mobile-nav-actions" data-v-5a1830d7>`);
			if (!unref(authStore).isAuthenticated) _push(`<button class="btn-text" data-v-5a1830d7>${ssrInterpolate(unref(t)("navbar.login"))}</button>`);
			else _push(`<!---->`);
			if (!unref(authStore).isAuthenticated) _push(`<button class="btn-gradient mobile-btn" data-v-5a1830d7>${ssrInterpolate(unref(t)("navbar.joinUs"))}</button>`);
			else _push(`<button class="btn-gradient mobile-btn" data-v-5a1830d7> Profile </button>`);
			_push(`</div></div><div class="${ssrRenderClass([{ "backdrop-visible": isMenuOpen.value }, "drawer-backdrop"])}" data-v-5a1830d7></div></nav>`);
		};
	}
});
// components/Navbar.vue
var _sfc_setup$2 = Navbar_vue_vue_type_script_setup_true_lang_default.setup;
Navbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Navbar.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Navbar_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Navbar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5a1830d7"]]), { __name: "Navbar" });
// components/Footer.vue
var _sfc_main$1 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<footer${ssrRenderAttrs(mergeProps({ class: "glass-footer" }, _attrs))} data-v-dea058ac><div class="footer-left" data-v-dea058ac><img${ssrRenderAttr("src", _virtual_public__2Ftitlenavbar_default)} alt="Axonode Footer Logo" data-v-dea058ac><span class="copyright" data-v-dea058ac>© 2026</span></div><p class="slogan" data-v-dea058ac>For the network you deserve</p><div class="footer-right" data-v-dea058ac><a href="/privacy" class="footer-link" data-v-dea058ac>Privacy Policy</a><a href="/terms" class="footer-link" data-v-dea058ac>Terms of Service</a><a href="/conduct" class="footer-link" data-v-dea058ac>Code of Conduct</a><a href="https://instagram.com/axonode_org" target="_blank" class="footer-link instagram-link" data-v-dea058ac>Instagram</a></div></footer>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Footer.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Footer_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1], ["__scopeId", "data-v-dea058ac"]]), { __name: "Footer" });
// layouts/default.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_Navbar = Navbar_default;
	const _component_Footer = Footer_default;
	_push(`<div${ssrRenderAttrs(_attrs)}>`);
	_push(ssrRenderComponent(_component_Navbar, null, null, _parent));
	ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
	_push(ssrRenderComponent(_component_Footer, null, null, _parent));
	_push(`</div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var default_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { default_default as default };
//# sourceMappingURL=default-Cu_-m5J1.mjs.map
