import { _ as _plugin_vue_export_helper_default, a as useHead, b as useRouter, u as useRoute } from '../virtual/entry.mjs';
import { defineComponent, ref, computed, resolveComponent, mergeProps, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderComponent } from 'vue/server-renderer';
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

// pages/invited.vue?vue&type=script&setup=true&lang.ts
var invited_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "invited",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Özel Davet | Axonode" });
		useRouter();
		useRoute();
		ref(null);
		const isValid = ref(false);
		const userName = ref("You");
		const loading = ref(true);
		const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			"\"": "&quot;",
			"'": "&#39;"
		})[c]);
		const safeUserName = computed(() => escapeHtml(userName.value));
		return (_ctx, _push, _parent, _attrs) => {
			const _component_router_link = resolveComponent("router-link");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "invited-container" }, _attrs))} data-v-ee8dd5f6><div class="content-wrapper" data-v-ee8dd5f6><div class="header-section" data-v-ee8dd5f6><div class="badge" data-v-ee8dd5f6>${ssrInterpolate(_ctx.$t("invited.badge"))}</div><h1 class="main-title" data-v-ee8dd5f6>${ssrInterpolate(userName.value)}, ${ssrInterpolate(_ctx.$t("invited.title"))} <span class="gradient-text" data-v-ee8dd5f6>${ssrInterpolate(_ctx.$t("invited.title_highlight_invited"))}</span> ${ssrInterpolate(_ctx.$t("invited.title_highlight_to"))} <span class="gradient-text" data-v-ee8dd5f6>${ssrInterpolate(_ctx.$t("invited.title_brand"))}</span></h1><p class="subtitle" data-v-ee8dd5f6>${_ctx.$t("invited.subtitle", { userName: `<strong>${safeUserName.value}</strong>` }) ?? ""}</p></div><div class="description-section" data-v-ee8dd5f6><h2 data-v-ee8dd5f6>${ssrInterpolate(_ctx.$t("invited.why_section.title", { userName: userName.value }))}</h2><div class="description-content" data-v-ee8dd5f6><p data-v-ee8dd5f6>${_ctx.$t("invited.why_section.paragraph_1", { userName: `<strong>${safeUserName.value}</strong>` }) ?? ""}</p><p data-v-ee8dd5f6>${_ctx.$t("invited.why_section.paragraph_2", { invited: `<strong>${_ctx.$t("invited.why_section.paragraph_2_invited")}</strong>` }) ?? ""}</p><p data-v-ee8dd5f6>${_ctx.$t("invited.why_section.paragraph_3", { userName: `<strong>${safeUserName.value}</strong>` }) ?? ""}</p></div></div><div class="cta-section" data-v-ee8dd5f6><button class="btn btn-primary"${ssrIncludeBooleanAttr(!isValid.value || loading.value) ? " disabled" : ""} data-v-ee8dd5f6>${ssrInterpolate(loading.value ? _ctx.$t("invited.cta.checking") : _ctx.$t("invited.cta.claim", { userName: userName.value }))}</button>`);
			_push(ssrRenderComponent(_component_router_link, {
				to: "/",
				class: "btn btn-secondary"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(_ctx.$t("invited.cta.learn_more"))}`);
					else return [createTextVNode(toDisplayString(_ctx.$t("invited.cta.learn_more")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (!isValid.value && !loading.value) _push(`<p class="error-message" role="alert" data-v-ee8dd5f6>${ssrInterpolate(_ctx.$t("invited.error.invalid_invite"))}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="decoration decoration-1" aria-hidden="true" data-v-ee8dd5f6></div><div class="decoration decoration-2" aria-hidden="true" data-v-ee8dd5f6></div><div class="decoration decoration-3" aria-hidden="true" data-v-ee8dd5f6></div></div>`);
		};
	}
});
// pages/invited.vue
var _sfc_setup = invited_vue_vue_type_script_setup_true_lang_default.setup;
invited_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/invited.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var invited_default = /*#__PURE__*/ _plugin_vue_export_helper_default(invited_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ee8dd5f6"]]);

export { invited_default as default };
//# sourceMappingURL=invited-D8CREFwI.mjs.map
