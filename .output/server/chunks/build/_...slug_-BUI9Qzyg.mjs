import { _ as _plugin_vue_export_helper_default, a as useHead, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, resolveComponent, mergeProps, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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

// pages/[...slug].vue?vue&type=script&setup=true&lang.ts
var ____slug__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[...slug]",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({
			title: "404 - Sayfa Bulunamadı | Axonode",
			meta: [{
				name: "robots",
				content: "noindex"
			}]
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "not-found-container" }, _attrs))} data-v-3b467ef1><div class="bg-glow" data-v-3b467ef1></div><div class="content" data-v-3b467ef1><h1 class="error-code" data-v-3b467ef1>404</h1><h2 class="error-title" data-v-3b467ef1>${ssrInterpolate(_ctx.$t("not_found.title"))}</h2><p class="error-desc" data-v-3b467ef1>${ssrInterpolate(_ctx.$t("not_found.desc"))}</p>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "home-btn"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "arrow-left"] }, null, _parent, _scopeId));
						_push(`<span data-v-3b467ef1${_scopeId}>${ssrInterpolate(_ctx.$t("not_found.back"))}</span>`);
					} else return [createVNode(_component_font_awesome_icon, { icon: ["fas", "arrow-left"] }), createVNode("span", null, toDisplayString(_ctx.$t("not_found.back")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
// pages/[...slug].vue
var _sfc_setup = ____slug__vue_vue_type_script_setup_true_lang_default.setup;
____slug__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/[...slug].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ____slug__default = /*#__PURE__*/ _plugin_vue_export_helper_default(____slug__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3b467ef1"]]);

export { ____slug__default as default };
//# sourceMappingURL=_...slug_-BUI9Qzyg.mjs.map
