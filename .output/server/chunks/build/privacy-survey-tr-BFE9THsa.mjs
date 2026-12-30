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

// pages/privacy-survey-tr.vue?vue&type=script&setup=true&lang.ts
var privacy_survey_tr_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "privacy-survey-tr",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Anket Aydınlatma Metni | Axonode" });
		const legalContent = ref("");
		const loading = ref(true);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "legal-wrapper" }, _attrs))} data-v-e653772f><div class="content-container" data-v-e653772f>`);
			if (loading.value) _push(`<div class="loader" data-v-e653772f>Accessing Axonode Legal Papers</div>`);
			else _push(`<div class="markdown-body" data-v-e653772f>${legalContent.value ?? ""}</div>`);
			_push(`</div></div>`);
		};
	}
});
// pages/privacy-survey-tr.vue
var _sfc_setup = privacy_survey_tr_vue_vue_type_script_setup_true_lang_default.setup;
privacy_survey_tr_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/privacy-survey-tr.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var privacy_survey_tr_default = /*#__PURE__*/ _plugin_vue_export_helper_default(privacy_survey_tr_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e653772f"]]);

export { privacy_survey_tr_default as default };
//# sourceMappingURL=privacy-survey-tr-BFE9THsa.mjs.map
