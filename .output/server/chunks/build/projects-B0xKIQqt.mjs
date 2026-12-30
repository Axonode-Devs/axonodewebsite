import { _ as _plugin_vue_export_helper_default, a as useHead } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';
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

// pages/projects.vue?vue&type=script&setup=true&lang.ts
var projects_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "projects",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Projeler | Axonode" });
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "coming-soon-page" }, _attrs))} data-v-69323e37><div class="container" data-v-69323e37><div class="content" data-v-69323e37><div class="orb orb--teal" data-v-69323e37></div><div class="orb orb--pink" data-v-69323e37></div><p class="eyebrow" data-v-69323e37><span class="eyebrow-line" data-v-69323e37></span> ${ssrInterpolate(_ctx.$t("projects.soon.tag"))} <span class="eyebrow-line" data-v-69323e37></span></p><h1 data-v-69323e37><span class="gradient-text" data-v-69323e37>${ssrInterpolate(_ctx.$t("projects.soon.title"))}</span></h1><p class="sub" data-v-69323e37>${ssrInterpolate(_ctx.$t("projects.soon.leftDesc"))}</p></div></div></div>`);
		};
	}
});
// pages/projects.vue
var _sfc_setup = projects_vue_vue_type_script_setup_true_lang_default.setup;
projects_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var projects_default = /*#__PURE__*/ _plugin_vue_export_helper_default(projects_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-69323e37"]]);

export { projects_default as default };
//# sourceMappingURL=projects-B0xKIQqt.mjs.map
