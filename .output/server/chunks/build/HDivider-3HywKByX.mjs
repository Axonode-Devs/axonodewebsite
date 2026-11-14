import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderSlot, ssrInterpolate } from 'vue/server-renderer';

// components/HDivider.vue
var _sfc_main = {
	__name: "HDivider",
	__ssrInlineRender: true,
	props: {
		label: {
			type: String,
			default: ""
		},
		topMargin: {
			type: String,
			default: "1.25rem"
		},
		bottomMargin: {
			type: String,
			default: "1.25rem"
		}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			const _cssVars = { style: {
				":--v429dbad2": props.topMargin,
				":--v3d834005": props.bottomMargin
			} };
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "divider" }, _attrs, _cssVars))} data-v-d382920f>`);
			if (_ctx.$slots.default || __props.label) {
				_push(`<span class="divider-content" data-v-d382920f>`);
				ssrRenderSlot(_ctx.$slots, "default", {}, () => {
					_push(`${ssrInterpolate(__props.label)}`);
				}, _push, _parent);
				_push(`</span>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HDivider.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var HDivider_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["__scopeId", "data-v-d382920f"]]);

export { HDivider_default as H };
//# sourceMappingURL=HDivider-3HywKByX.mjs.map
