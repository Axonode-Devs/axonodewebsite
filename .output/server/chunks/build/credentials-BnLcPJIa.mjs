import { _ as _plugin_vue_export_helper_default, a as useHead, u as useRoute, b as useRouter } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-SvMqTbHw.mjs';
import { u as useI18n } from './vue-i18n-ISINNRZ3.mjs';
import { defineComponent, ref, computed, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderDynamicModel, ssrRenderClass, ssrRenderStyle, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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

// pages/credentials.vue?vue&type=script&setup=true&lang.ts
var credentials_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "credentials",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Şifre Belirle | Axonode" });
		useRoute();
		useRouter();
		useAuthStore();
		const username = ref("");
		const password = ref("");
		const confirmPassword = ref("");
		const loading = ref(false);
		const errorMsg = ref("");
		ref("");
		const isTokenInvalid = ref(false);
		const showPassword = ref(false);
		const showConfirm = ref(false);
		const isSuccess = ref(false);
		const { t } = useI18n({ useScope: "global" });
		const passwordsMatch = computed(() => password.value === confirmPassword.value);
		const strengthScore = computed(() => {
			const value = password.value;
			if (!value) return 0;
			let score = 0;
			if (value.length >= 8) score++;
			if (value.length >= 12) score++;
			if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
			if (/\d/.test(value)) score++;
			if (/[^A-Za-z0-9]/.test(value)) score++;
			if (/^\d+$/.test(value) && value.length > 0) score = Math.min(score, 1);
			return Math.min(score, 4);
		});
		const strengthKey = computed(() => {
			const score = strengthScore.value;
			if (score <= 1) return "weak";
			if (score === 2) return "fair";
			if (score === 3) return "good";
			return "strong";
		});
		const strengthPercent = computed(() => strengthScore.value / 4 * 100);
		const strengthClass = computed(() => `s-${strengthKey.value}`);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "login-container" }, _attrs))} data-v-46c6f5e5><div class="login-content" data-v-46c6f5e5><div class="login-box" data-v-46c6f5e5><div class="login-header" data-v-46c6f5e5><h1 data-v-46c6f5e5>${ssrInterpolate(_ctx.$t("set_password.header.title"))}</h1><p class="subtitle" data-v-46c6f5e5>${ssrInterpolate(_ctx.$t("set_password.header.subtitle"))}</p></div>`);
			if (!isTokenInvalid.value) {
				_push(`<form class="login-form" data-v-46c6f5e5><div class="form-group" data-v-46c6f5e5><label for="username" data-v-46c6f5e5>${ssrInterpolate(_ctx.$t("set_password.form.username.label"))}</label><input id="username" type="text"${ssrRenderAttr("value", username.value)}${ssrRenderAttr("placeholder", _ctx.$t("set_password.form.username.placeholder"))} required data-v-46c6f5e5></div><div class="form-group" data-v-46c6f5e5><label for="password" data-v-46c6f5e5>${ssrInterpolate(_ctx.$t("set_password.form.password.label"))}</label><div class="input-wrap" data-v-46c6f5e5><input id="password"${ssrRenderAttr("type", showPassword.value ? "text" : "password")}${ssrRenderDynamicModel(showPassword.value ? "text" : "password", password.value, null)}${ssrRenderAttr("placeholder", _ctx.$t("set_password.form.password.placeholder"))} required data-v-46c6f5e5><button type="button" class="toggle-btn"${ssrRenderAttr("aria-label", showPassword.value ? _ctx.$t("set_password.form.password.hide") : _ctx.$t("set_password.form.password.show"))} data-v-46c6f5e5>`);
				if (!showPassword.value) _push(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-46c6f5e5><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" data-v-46c6f5e5></path><circle cx="12" cy="12" r="3" data-v-46c6f5e5></circle></svg>`);
				else _push(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-46c6f5e5><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" data-v-46c6f5e5></path><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" data-v-46c6f5e5></path><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" data-v-46c6f5e5></path><line x1="1" y1="1" x2="23" y2="23" data-v-46c6f5e5></line></svg>`);
				_push(`</button></div><div class="${ssrRenderClass([{ visible: password.value.length > 0 }, "strength"])}" data-v-46c6f5e5><div class="strength-track" data-v-46c6f5e5><div style="${ssrRenderStyle({ width: strengthPercent.value + "%" })}" class="${ssrRenderClass([strengthClass.value, "strength-fill"])}" data-v-46c6f5e5></div></div>`);
				if (password.value.length > 0) _push(`<small class="${ssrRenderClass([strengthClass.value, "strength-label"])}" data-v-46c6f5e5>${ssrInterpolate(_ctx.$t(`set_password.form.password.strength.${strengthKey.value}`))}</small>`);
				else _push(`<!---->`);
				_push(`</div></div><div class="form-group" data-v-46c6f5e5><label for="confirmPassword" data-v-46c6f5e5>${ssrInterpolate(_ctx.$t("set_password.form.confirm_password.label"))}</label><div class="input-wrap" data-v-46c6f5e5><input id="confirmPassword"${ssrRenderAttr("type", showConfirm.value ? "text" : "password")}${ssrRenderDynamicModel(showConfirm.value ? "text" : "password", confirmPassword.value, null)}${ssrRenderAttr("placeholder", _ctx.$t("set_password.form.confirm_password.placeholder"))} required data-v-46c6f5e5><button type="button" class="toggle-btn"${ssrRenderAttr("aria-label", showConfirm.value ? _ctx.$t("set_password.form.password.hide") : _ctx.$t("set_password.form.password.show"))} data-v-46c6f5e5>`);
				if (!showConfirm.value) _push(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-46c6f5e5><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" data-v-46c6f5e5></path><circle cx="12" cy="12" r="3" data-v-46c6f5e5></circle></svg>`);
				else _push(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-46c6f5e5><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" data-v-46c6f5e5></path><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" data-v-46c6f5e5></path><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" data-v-46c6f5e5></path><line x1="1" y1="1" x2="23" y2="23" data-v-46c6f5e5></line></svg>`);
				_push(`</button></div>`);
				if (confirmPassword.value.length > 0) _push(`<small class="${ssrRenderClass([{ ok: passwordsMatch.value }, "field-hint"])}" data-v-46c6f5e5>${ssrInterpolate(passwordsMatch.value ? _ctx.$t("set_password.form.confirm_password.match") : _ctx.$t("set_password.errors.mismatch"))}</small>`);
				else _push(`<!---->`);
				_push(`</div><button type="submit" class="${ssrRenderClass([{ success: isSuccess.value }, "login-btn"])}"${ssrIncludeBooleanAttr(loading.value || isSuccess.value) ? " disabled" : ""} data-v-46c6f5e5>`);
				if (isSuccess.value) _push(`<span class="success-state" data-v-46c6f5e5><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" class="check-icon" data-v-46c6f5e5><polyline points="20 6 9 17 4 12" data-v-46c6f5e5></polyline></svg> ${ssrInterpolate(_ctx.$t("set_password.buttons.done"))}</span>`);
				else if (!loading.value) _push(`<span data-v-46c6f5e5>${ssrInterpolate(_ctx.$t("set_password.buttons.submit"))}</span>`);
				else _push(`<span class="loading-spinner" data-v-46c6f5e5>${ssrInterpolate(_ctx.$t("set_password.buttons.submitting"))}</span>`);
				_push(`</button></form>`);
			} else _push(`<!---->`);
			if (errorMsg.value) _push(`<p class="error-message" data-v-46c6f5e5>${ssrInterpolate(errorMsg.value)}</p>`);
			else _push(`<!---->`);
			_push(`</div></div></div>`);
		};
	}
});
// pages/credentials.vue
var _sfc_setup = credentials_vue_vue_type_script_setup_true_lang_default.setup;
credentials_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/credentials.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var credentials_default = /*#__PURE__*/ _plugin_vue_export_helper_default(credentials_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-46c6f5e5"]]);

export { credentials_default as default };
//# sourceMappingURL=credentials-BnLcPJIa.mjs.map
