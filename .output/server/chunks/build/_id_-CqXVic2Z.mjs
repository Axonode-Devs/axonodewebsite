import { _ as _plugin_vue_export_helper_default, u as useRoute, a as useHead } from '../virtual/entry.mjs';
import { s as ssrRenderList$2 } from './render-list-CIvZfhUz.mjs';
import { u as useI18n } from './vue-i18n-ISINNRZ3.mjs';
import { defineComponent, ref, computed, resolveComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderStyle, ssrRenderComponent, ssrRenderClass } from 'vue/server-renderer';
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

// pages/survey-result/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		const { t: $t } = useI18n();
		const { t } = useI18n({ useScope: "global" });
		useRoute();
		const loading = ref(true);
		const error = ref("");
		const result = ref(null);
		const PROFESSION_NAME_MAP = {
			Software: "developer",
			Designer: "designer",
			Marketing: "marketing"
		};
		const profKey = (name) => PROFESSION_NAME_MAP[name] || name.toLowerCase();
		const traitTotals = computed(() => result.value?.traitTotals ?? {});
		const absoluteProfessions = computed(() => result.value?.professionScores?.absolute ?? []);
		const relativeProfessions = computed(() => result.value?.professionScores?.relative ?? []);
		const dominantProf = computed(() => absoluteProfessions.value[0] ?? null);
		const profDisplayName = computed(() => {
			if (!dominantProf.value) return "";
			return t(`surveyResult.professions.${profKey(dominantProf.value.name)}`);
		});
		const profDesc = computed(() => {
			if (!dominantProf.value) return "";
			return t(`surveyResult.desc_${profKey(dominantProf.value.name)}`);
		});
		const videoSrc = computed(() => {
			if (!dominantProf.value) return "";
			return `/${dominantProf.value.name.toLowerCase()}video.mp4`;
		});
		const pieChartStyle = computed(() => {
			if (relativeProfessions.value.length === 0) return {};
			let currentPercent = 0;
			return { background: `conic-gradient(${relativeProfessions.value.map((prof) => {
				const start = currentPercent;
				currentPercent += prof.percent;
				return `${getProfColor(prof.name)} ${start}% ${currentPercent}%`;
			}).join(", ")})` };
		});
		const getBarGradient = (name) => {
			if (name === "Software") return "linear-gradient(90deg, #78dee7 0%, #46aeb8 100%)";
			if (name === "Designer") return "linear-gradient(90deg, #fe78b0 0%, #9e4168 100%)";
			return "linear-gradient(90deg, #a59ce6 0%, #7068a3 100%)";
		};
		useHead({
			title: computed(() => {
				if (!profDisplayName.value) return "Axonode | Survey Result";
				return `${profDisplayName.value} | Axonode Survey Result`;
			}),
			meta: [
				{
					name: "description",
					content: computed(() => profDesc.value || "Take the Axonode personality survey to discover what suits you.")
				},
				{
					property: "og:title",
					content: computed(() => profDisplayName.value ? `${profDisplayName.value} | Axonode Survey Result` : "Axonode | Survey Result")
				},
				{
					property: "og:description",
					content: computed(() => profDesc.value || "Take the Axonode personality survey to discover your career path.")
				},
				{
					property: "og:type",
					content: "website"
				}
			]
		});
		const getProfColor = (name) => {
			if (name === "Software") return "#78dee7";
			if (name === "Designer") return "#fe78b0";
			return "#a59ce6";
		};
		const shareOptions = [
			{
				id: "whatsapp",
				icon: ["fab", "whatsapp"],
				label: "WhatsApp",
				platform: "whatsapp"
			},
			{
				id: "instagram",
				icon: "fa-brands fa-instagram",
				label: "Instagram",
				platform: "instagram"
			},
			{
				id: "x",
				icon: "fa-brands fa-x-twitter",
				label: "X",
				platform: "x"
			}
		];
		const copied = ref(false);
		encodeURIComponent((void 0).location.href);
		`${profDisplayName.value}`;
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "result-section" }, _attrs))} data-v-b8111b69><div class="container" data-v-b8111b69>`);
			if (loading.value) _push(`<div class="loading-state" data-v-b8111b69><p data-v-b8111b69>${ssrInterpolate(unref($t)("surveyResult.loading"))}</p></div>`);
			else if (error.value) _push(`<div class="error-state" data-v-b8111b69><h2 class="title" data-v-b8111b69>${ssrInterpolate(unref($t)("surveyResult.notFound"))}</h2><p class="subtitle" data-v-b8111b69>${ssrInterpolate(error.value)}</p><a href="/survey" class="cta-button" data-v-b8111b69>${ssrInterpolate(unref($t)("navbar.joinUs"))}</a></div>`);
			else if (result.value) {
				_push(`<!--[-->`);
				if (dominantProf.value) _push(`<div class="video-container" data-v-b8111b69><video${ssrRenderAttr("src", videoSrc.value)} autoplay muted playsinline class="result-video" data-v-b8111b69></video></div>`);
				else _push(`<!---->`);
				if (dominantProf.value) _push(`<div class="result-header" data-v-b8111b69><h1 class="title" data-v-b8111b69>${ssrInterpolate(unref($t)("surveyResult.titlePrefix"))} <span class="prof-text" style="${ssrRenderStyle({ color: getProfColor(dominantProf.value.name) })}" data-v-b8111b69>${ssrInterpolate(profDisplayName.value)}</span>! </h1><p class="subtitle" data-v-b8111b69>${ssrInterpolate(profDesc.value)}</p></div>`);
				else _push(`<!---->`);
				_push(`<div class="pie-chart-container" data-v-b8111b69><div class="pie-chart" style="${ssrRenderStyle(pieChartStyle.value)}" data-v-b8111b69></div><div class="pie-legend" data-v-b8111b69><!--[-->`);
				ssrRenderList$2(relativeProfessions.value, (prof) => {
					_push(`<div class="legend-item" data-v-b8111b69><span class="legend-color" style="${ssrRenderStyle({ background: getProfColor(prof.name) })}" data-v-b8111b69></span><span class="legend-name" data-v-b8111b69>${ssrInterpolate(unref($t)(`surveyResult.professions.${profKey(prof.name)}`))}</span><span class="legend-percent" data-v-b8111b69>%${ssrInterpolate(prof.percent)}</span></div>`);
				});
				_push(`<!--]--></div></div><div class="professions-card" data-v-b8111b69><h2 class="card-title" data-v-b8111b69>${ssrInterpolate(unref($t)("surveyResult.professionsMatch"))}</h2><div class="score-list" data-v-b8111b69><!--[-->`);
				ssrRenderList$2(absoluteProfessions.value, (prof) => {
					_push(`<div class="score-item" data-v-b8111b69><div class="score-header" data-v-b8111b69><span class="score-name" data-v-b8111b69>${ssrInterpolate(unref($t)(`surveyResult.professions.${profKey(prof.name)}`))}</span><span class="score-percent" data-v-b8111b69>%${ssrInterpolate(prof.percent)}</span></div><div class="score-bar-bg" data-v-b8111b69><div class="score-bar-fill" style="${ssrRenderStyle({
						width: prof.percent + "%",
						background: getBarGradient(prof.name)
					})}" data-v-b8111b69></div></div><span class="score-details" data-v-b8111b69>${ssrInterpolate(prof.sum.toFixed(1))}</span></div>`);
				});
				_push(`<!--]--></div></div><div class="share-card" data-v-b8111b69><h3 class="share-title" data-v-b8111b69>${ssrInterpolate(unref($t)("surveyResult.shareTitle"))}</h3><div class="share-buttons" data-v-b8111b69><!--[-->`);
				ssrRenderList$2(shareOptions, (share) => {
					_push(`<button class="${ssrRenderClass(["share-btn", share.id])}" data-v-b8111b69>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, {
						icon: share.icon,
						class: "share-icon"
					}, null, _parent));
					_push(`<span class="share-label" data-v-b8111b69>${ssrInterpolate(share.label)}</span></button>`);
				});
				_push(`<!--]--><button class="share-btn copy" data-v-b8111b69>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, {
					icon: ["fas", "link"],
					class: "share-icon"
				}, null, _parent));
				_push(`<span class="share-label" data-v-b8111b69>${ssrInterpolate(unref($t)("surveyResult.copyLink"))}</span></button></div>`);
				if (copied.value) _push(`<p class="copy-feedback" data-v-b8111b69>${ssrInterpolate(unref($t)("surveyResult.linkCopied"))}</p>`);
				else _push(`<!---->`);
				_push(`</div><div class="traits-card traits-locked" data-v-b8111b69><div class="traits-overlay" data-v-b8111b69><h2 class="overlay-title" data-v-b8111b69>${ssrInterpolate(unref($t)("surveyResult.fullAnalysisCta"))}</h2><p class="overlay-desc" data-v-b8111b69>${ssrInterpolate(unref($t)("surveyResult.fullAnalysisDesc"))}</p><a href="/join" class="cta-button" data-v-b8111b69>${ssrInterpolate(unref($t)("navbar.joinUs"))}</a></div><div class="traits-blurred" data-v-b8111b69><div class="traits-grid" data-v-b8111b69><!--[-->`);
				ssrRenderList$2(traitTotals.value, (score, trait) => {
					_push(`<div class="trait-box" data-v-b8111b69><span class="trait-name" data-v-b8111b69>${ssrInterpolate(unref($t)(`surveyResult.traits.${String(trait).toLowerCase()}`))}</span><span class="trait-value" data-v-b8111b69>${ssrInterpolate(Number(score).toFixed(1))}</span></div>`);
				});
				_push(`<!--]--></div></div></div><!--]-->`);
			} else _push(`<!---->`);
			_push(`</div></section>`);
		};
	}
});
// pages/survey-result/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/survey-result/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = /*#__PURE__*/ _plugin_vue_export_helper_default(_id__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b8111b69"]]);

export { _id__default as default };
//# sourceMappingURL=_id_-CqXVic2Z.mjs.map
