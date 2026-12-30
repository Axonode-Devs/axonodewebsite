import { _ as _plugin_vue_export_helper_default, a as useHead } from '../virtual/entry.mjs';
import { defineComponent, ref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';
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

// pages/terms.vue?vue&type=script&setup=true&lang.ts
var terms_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "terms",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Hizmet Şartları | Axonode" });
		const legalContent = ref("");
		const loading = ref(true);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "legal-wrapper" }, _attrs))} data-v-1723119f><div class="content-container" data-v-1723119f>`);
			if (loading.value) _push(`<div class="loader" data-v-1723119f>Accessing Axonode Legal Papers</div>`);
			else _push(`<div class="markdown-body" data-v-1723119f>${legalContent.value ?? ""}</div>`);
			_push(`</div></div>`);
		};
	}
});
// pages/terms.vue
var _sfc_setup = terms_vue_vue_type_script_setup_true_lang_default.setup;
terms_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/terms.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var terms_default = /*#__PURE__*/ _plugin_vue_export_helper_default(terms_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1723119f"]]);

export { terms_default as default };
//# sourceMappingURL=terms-B-TSwSfR.mjs.map
