import { _ as _plugin_vue_export_helper_default, a as useHead, b as useRouter, c as useRuntimeConfig } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-SvMqTbHw.mjs';
import { defineComponent, computed, resolveComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderStyle, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderClass } from 'vue/server-renderer';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'vue-router';
import 'node:url';
import 'consola';
import 'node:crypto';
import 'sitemapd/parse';
import '@iconify/utils';
import 'node:module';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:net';
import 'pinia';
import 'tailwindcss/colors';
import 'axios';

// pages/welcome.vue?vue&type=script&setup=true&lang.ts
var totalSteps = 3;
var welcome_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "welcome",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Hoş Geldin | Axonode" });
		useRouter();
		const authStore = useAuthStore();
		const displayName = computed(() => {
			const user = authStore.user;
			if (!user) return "";
			return user.profile?.fullname || user.username;
		});
		const whatsappUrl = computed(() => {
			const url = useRuntimeConfig().public.whatsappUrl;
			return url && !url.includes("YOUR-INVITE-CODE") ? url : "";
		});
		const profileComplete = computed(() => {
			const profile = authStore.user?.profile;
			if (!profile) return false;
			return !!profile.fullname && !!profile.main_interest;
		});
		const doneSteps = computed(() => (profileComplete.value ? 1 : 0) + (whatsappUrl.value ? 1 : 0));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "welcome-page" }, _attrs))} data-v-4f54d896><div class="welcome-wrapper" data-v-4f54d896><div class="welcome-card" data-v-4f54d896><div class="welcome-badge stagger" style="${ssrRenderStyle({ "--delay": "0s" })}" data-v-4f54d896> âœ¦ ${ssrInterpolate(_ctx.$t("welcome.badge"))} âœ¦ </div><h1 class="welcome-title stagger" style="${ssrRenderStyle({ "--delay": "0.12s" })}" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.title"))} <span class="welcome-name" data-v-4f54d896>${ssrInterpolate(displayName.value)}</span></h1><p class="welcome-sub stagger" style="${ssrRenderStyle({ "--delay": "0.24s" })}" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.subtitle"))}</p><h2 class="dashboard-title stagger" style="${ssrRenderStyle({ "--delay": "0.32s" })}" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.dashboard.title"))}</h2><div class="steps stagger" style="${ssrRenderStyle({ "--delay": "0.4s" })}" data-v-4f54d896>`);
			if (whatsappUrl.value) {
				_push(`<a class="step-card whatsapp"${ssrRenderAttr("href", whatsappUrl.value)} target="_blank" rel="noopener" data-v-4f54d896><span class="step-icon" data-v-4f54d896>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fab", "whatsapp"] }, null, _parent));
				_push(`</span><span class="step-body" data-v-4f54d896><span class="step-heading" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.dashboard.whatsapp.title"))}</span><span class="step-desc" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.dashboard.whatsapp.desc"))}</span></span><span class="step-action whatsapp-action" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.dashboard.whatsapp.cta"))}</span></a>`);
			} else {
				_push(`<div class="step-card whatsapp disabled" data-v-4f54d896><span class="step-icon" data-v-4f54d896>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fab", "whatsapp"] }, null, _parent));
				_push(`</span><span class="step-body" data-v-4f54d896><span class="step-heading" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.dashboard.whatsapp.title"))}</span><span class="step-desc" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.dashboard.whatsapp.soon"))}</span></span></div>`);
			}
			_push(`<button class="step-card" data-v-4f54d896><span class="step-icon" data-v-4f54d896>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, { icon: "fa-user" }, null, _parent));
			_push(`</span><span class="step-body" data-v-4f54d896><span class="step-heading" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.dashboard.profile.title"))} `);
			if (profileComplete.value) {
				_push(`<span class="done-pill" data-v-4f54d896>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: "fa-check" }, null, _parent));
				_push(` ${ssrInterpolate(_ctx.$t("welcome.dashboard.done"))}</span>`);
			} else _push(`<!---->`);
			_push(`</span><span class="step-desc" data-v-4f54d896>${ssrInterpolate(profileComplete.value ? _ctx.$t("welcome.dashboard.profile.desc_done") : _ctx.$t("welcome.dashboard.profile.desc"))}</span></span>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, {
				icon: "fa-arrow-right",
				class: "step-arrow"
			}, null, _parent));
			_push(`</button><button class="step-card" data-v-4f54d896><span class="step-icon" data-v-4f54d896>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, { icon: "fa-rocket" }, null, _parent));
			_push(`</span><span class="step-body" data-v-4f54d896><span class="step-heading" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.dashboard.projects.title"))}</span><span class="step-desc" data-v-4f54d896>${ssrInterpolate(_ctx.$t("welcome.dashboard.projects.desc"))}</span></span>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, {
				icon: "fa-arrow-right",
				class: "step-arrow"
			}, null, _parent));
			_push(`</button></div><p class="progress-line stagger" style="${ssrRenderStyle({ "--delay": "0.48s" })}" data-v-4f54d896><span class="${ssrRenderClass([{ all: doneSteps.value === totalSteps }, "progress-count"])}" data-v-4f54d896>${ssrInterpolate(doneSteps.value)} / ${ssrInterpolate(totalSteps)}</span> ${ssrInterpolate(doneSteps.value === totalSteps ? _ctx.$t("welcome.dashboard.progress_all") : _ctx.$t("welcome.dashboard.progress"))}</p></div></div></div>`);
		};
	}
});
// pages/welcome.vue
var _sfc_setup = welcome_vue_vue_type_script_setup_true_lang_default.setup;
welcome_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/welcome.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var welcome_default = /*#__PURE__*/ _plugin_vue_export_helper_default(welcome_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4f54d896"]]);

export { welcome_default as default };
//# sourceMappingURL=welcome-CzQMXxtk.mjs.map
