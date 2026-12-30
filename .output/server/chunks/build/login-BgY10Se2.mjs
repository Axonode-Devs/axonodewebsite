import { _ as _plugin_vue_export_helper_default, a as useHead, u as useRoute, b as useRouter } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-SvMqTbHw.mjs';
import { defineComponent, ref, resolveComponent, mergeProps, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderComponent } from 'vue/server-renderer';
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

// pages/login.vue?vue&type=script&setup=true&lang.ts
var login_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "login",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Giriş Yap | Axonode" });
		const route = useRoute();
		const email = ref("");
		const password = ref("");
		const loading = ref(false);
		const errorMsg = ref("");
		const stillLoggedIn = ref(route.query.stillLoggedIn === "1");
		useRouter();
		useAuthStore();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			const _component_router_link = resolveComponent("router-link");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "login-container" }, _attrs))} data-v-a0e59a07><div class="login-content" data-v-a0e59a07><div class="login-box" data-v-a0e59a07><div class="login-header" data-v-a0e59a07><h1 data-v-a0e59a07>${ssrInterpolate(_ctx.$t("login.title"))}</h1><p class="subtitle" data-v-a0e59a07>${ssrInterpolate(_ctx.$t("login.subtitle"))}</p></div><form class="login-form" data-v-a0e59a07><div class="form-group" data-v-a0e59a07><input id="email" type="email"${ssrRenderAttr("value", email.value)}${ssrRenderAttr("placeholder", _ctx.$t("login.form.email.placeholder"))} required data-v-a0e59a07></div><div class="form-group" data-v-a0e59a07><input id="password" type="password"${ssrRenderAttr("value", password.value)}${ssrRenderAttr("placeholder", _ctx.$t("login.form.password.placeholder"))} required data-v-a0e59a07></div><button type="submit" class="login-btn"${ssrIncludeBooleanAttr(loading.value) ? " disabled" : ""} data-v-a0e59a07>`);
			if (!loading.value) _push(`<span data-v-a0e59a07>${ssrInterpolate(_ctx.$t("login.form.submit.label"))}</span>`);
			else {
				_push(`<span class="loading-spinner" data-v-a0e59a07>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, {
					icon: ["fas", "circle-notch"],
					spin: ""
				}, null, _parent));
				_push(` ${ssrInterpolate(_ctx.$t("login.form.submit.submitting"))}</span>`);
			}
			_push(`</button>`);
			_push(ssrRenderComponent(_component_router_link, {
				to: "/join",
				class: "join-link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("login.does_not_have_account"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("login.does_not_have_account")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</form>`);
			if (stillLoggedIn.value) {
				_push(`<p class="notice-message" data-v-a0e59a07>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "circle-exclamation"] }, null, _parent));
				_push(` ${ssrInterpolate(_ctx.$t("login.still_logged_in"))}</p>`);
			} else _push(`<!---->`);
			if (errorMsg.value) {
				_push(`<p class="error-message" data-v-a0e59a07>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "circle-exclamation"] }, null, _parent));
				_push(` ${ssrInterpolate(errorMsg.value)}</p>`);
			} else _push(`<!---->`);
			_push(`</div></div></div>`);
		};
	}
});
// pages/login.vue
var _sfc_setup = login_vue_vue_type_script_setup_true_lang_default.setup;
login_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var login_default = /*#__PURE__*/ _plugin_vue_export_helper_default(login_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-a0e59a07"]]);

export { login_default as default };
//# sourceMappingURL=login-BgY10Se2.mjs.map
