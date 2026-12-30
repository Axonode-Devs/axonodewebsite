import { _ as _plugin_vue_export_helper_default, a as useHead, b as useRouter } from '../virtual/entry.mjs';
import { u as useI18n } from './vue-i18n-ISINNRZ3.mjs';
import { s as ssrRenderList$2 } from './render-list-CIvZfhUz.mjs';
import { H as HDivider_default } from './HDivider-3HywKByX.mjs';
import { defineComponent, computed, ref, resolveComponent, mergeProps, withCtx, createVNode, toDisplayString, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrIncludeBooleanAttr, ssrLooseContain, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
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

// components/SliderQuestion.vue
var _sfc_main$3 = {
	__name: "SliderQuestion",
	__ssrInlineRender: true,
	props: {
		question: {
			type: String,
			required: true
		},
		leftLabel: {
			type: String,
			required: true
		},
		rightLabel: {
			type: String,
			required: true
		},
		modelValue: {
			type: Number,
			default: 12
		},
		inverted: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const sliderValue = computed({
			get() {
				if (props.inverted) return 6 - props.modelValue / 4;
				return props.modelValue / 4;
			},
			set(val) {
				const numericVal = Number(val);
				const points = props.inverted ? (6 - numericVal) * 4 : numericVal * 4;
				emit("update:modelValue", points);
				emit();
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "slider-question-container" }, _attrs))} data-v-f21b069b><div class="text-container" data-v-f21b069b><h3 class="question-text" data-v-f21b069b>${ssrInterpolate(__props.question)}</h3></div><div class="slider-wrapper" data-v-f21b069b><span class="label left-label" data-v-f21b069b>${ssrInterpolate(__props.leftLabel)}</span><div class="slider-container" data-v-f21b069b><input type="range" min="1" max="5" step="1"${ssrRenderAttr("value", sliderValue.value)} class="${ssrRenderClass(["custom-slider"])}" data-v-f21b069b></div><span class="label right-label" data-v-f21b069b>${ssrInterpolate(__props.rightLabel)}</span></div></div>`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SliderQuestion.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var SliderQuestion_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["__scopeId", "data-v-f21b069b"]]);
// components/InputQuestion.vue
var _sfc_main$2 = {
	__name: "InputQuestion",
	__ssrInlineRender: true,
	props: {
		question: String,
		answer: String,
		placeholder: String
	},
	emits: ["update:answer"],
	setup(__props, { emit: __emit }) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "input-question-container" }, _attrs))} data-v-7dd6beed><h3 class="question-text" data-v-7dd6beed>${ssrInterpolate(__props.question)}</h3><div class="input-wrapper" data-v-7dd6beed><div class="input-container" data-v-7dd6beed><input type="text"${ssrRenderAttr("value", __props.answer)}${ssrRenderAttr("placeholder", __props.placeholder)} data-v-7dd6beed></div></div></div>`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/InputQuestion.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var InputQuestion_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["__scopeId", "data-v-7dd6beed"]]);
// components/TextareaQuestion.vue
var _sfc_main$1 = {
	__name: "TextareaQuestion",
	__ssrInlineRender: true,
	props: {
		question: String,
		answer: String,
		placeholder: String
	},
	emits: ["update:answer"],
	setup(__props, { emit: __emit }) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "textarea-question-container" }, _attrs))} data-v-6ef486cd><h3 class="question-text" data-v-6ef486cd>${ssrInterpolate(__props.question)}</h3><div class="textarea-wrapper" data-v-6ef486cd><div class="textarea-container" data-v-6ef486cd><textarea${ssrRenderAttr("placeholder", __props.placeholder)} data-v-6ef486cd>${ssrInterpolate(__props.answer)}</textarea></div></div></div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TextareaQuestion.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var TextareaQuestion_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["__scopeId", "data-v-6ef486cd"]]);
// components/MultipleChoiceQuestion.vue
var _sfc_main = {
	__name: "MultipleChoiceQuestion",
	__ssrInlineRender: true,
	props: {
		question: {
			type: String,
			required: true
		},
		options: {
			type: Array,
			required: true
		},
		modelValue: {
			type: [
				String,
				Number,
				Boolean
			],
			default: ""
		},
		name: {
			type: String,
			required: true
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const colors = [
			"#7ad5e4",
			"#b29de4",
			"#f68cae",
			"#f4d06f",
			"#9bdeac"
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mcq-container" }, _attrs))} data-v-6217f839><h3 class="question-text" data-v-6217f839>${ssrInterpolate(__props.question)}</h3><div class="options-container" data-v-6217f839><!--[-->`);
			ssrRenderList$2(__props.options, (opt, index) => {
				_push(`<label class="option-label" data-v-6217f839><input type="radio"${ssrRenderAttr("value", opt.value)}${ssrRenderAttr("name", __props.name)}${ssrIncludeBooleanAttr(__props.modelValue === opt.value) ? " checked" : ""} class="hidden-radio" data-v-6217f839><div class="custom-radio" style="${ssrRenderStyle({ borderColor: colors[index % colors.length] })}" data-v-6217f839><div style="${ssrRenderStyle({ backgroundColor: colors[index % colors.length] })}" class="${ssrRenderClass([{ active: __props.modelValue === opt.value }, "inner-circle"])}" data-v-6217f839></div></div><span class="option-text" data-v-6217f839>${ssrInterpolate(opt.label)}</span></label>`);
			});
			_push(`<!--]--></div></div>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/MultipleChoiceQuestion.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var MultipleChoiceQuestion_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["__scopeId", "data-v-6217f839"]]);
// pages/survey.vue?vue&type=script&setup=true&lang.ts
var survey_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "survey",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({
			title: "Kişilik Anketi | Axonode",
			meta: [{
				name: "robots",
				content: "noindex"
			}]
		});
		const { locale, t } = useI18n({ useScope: "global" });
		const router = useRouter();
		const goToPrivacy = () => {
			if (locale.value == "en") router.push("/privacy-survey-en");
			else if (locale.value == "tr") router.push("/privacy-survey-tr");
		};
		const surveyImage = computed(() => {
			return locale.value === "tr" ? "/letsfindouttr.png" : "/letsfindout.png";
		});
		const stage = ref(0);
		const currentPage = ref(1);
		const consentGiven = ref(false);
		const email = ref("");
		const emailError = ref("");
		const attemptedNext = ref(false);
		const isSubmitting = ref(false);
		const submitError = ref("");
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		const validateEmail = () => {
			if (!email.value.trim()) emailError.value = "survey.email-required-error";
			else if (!emailRegex.test(email.value.trim())) emailError.value = "survey.email-invalid-error";
			else emailError.value = "";
			return emailError.value === "";
		};
		const q1 = ref(12);
		const q2 = ref(12);
		const q3 = ref(12);
		const q4 = ref(12);
		const q5 = ref(12);
		const q6 = ref(12);
		const q7 = ref(12);
		const q8 = ref(12);
		const q9 = ref(12);
		const q10 = ref(12);
		const q11 = ref(12);
		const q12 = ref(12);
		const q13 = ref(12);
		const q14 = ref(12);
		const q15 = ref(12);
		const touched = ref({
			q1: false,
			q2: false,
			q3: false,
			q4: false,
			q5: false,
			q6: false,
			q7: false,
			q8: false,
			q9: false,
			q10: false,
			q11: false,
			q12: false,
			q13: false,
			q14: false,
			q15: false
		});
		const markTouched = (key) => {
			touched.value[key] = true;
		};
		const g1 = ref("");
		const g2 = ref("");
		const g3 = ref("");
		const g4 = ref("");
		const g5 = ref("");
		const g6 = ref("");
		const g7 = ref("");
		const mcqOptions1 = computed(() => [
			{
				label: t("survey.mcq1_opt1"),
				value: "A"
			},
			{
				label: t("survey.mcq1_opt2"),
				value: "B"
			},
			{
				label: t("survey.mcq1_opt3"),
				value: "C"
			}
		]);
		const mcqOptions2 = computed(() => [
			{
				label: t("survey.mcq2_opt1"),
				value: "A"
			},
			{
				label: t("survey.mcq2_opt2"),
				value: "B"
			},
			{
				label: t("survey.mcq2_opt3"),
				value: "C"
			}
		]);
		const mcqOptions3 = computed(() => [
			{
				label: t("survey.mcq3_opt1"),
				value: "A"
			},
			{
				label: t("survey.mcq3_opt2"),
				value: "B"
			},
			{
				label: t("survey.mcq3_opt3"),
				value: "C"
			}
		]);
		const mcqOptions4 = computed(() => [
			{
				label: t("survey.mcq4_opt1"),
				value: "A"
			},
			{
				label: t("survey.mcq4_opt2"),
				value: "B"
			},
			{
				label: t("survey.mcq4_opt3"),
				value: "C"
			}
		]);
		const mcqOptions5 = computed(() => [
			{
				label: t("survey.mcq5_opt1"),
				value: "A"
			},
			{
				label: t("survey.mcq5_opt2"),
				value: "B"
			},
			{
				label: t("survey.mcq5_opt3"),
				value: "C"
			},
			{
				label: t("survey.mcq5_opt4"),
				value: "D"
			}
		]);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_i18n_t = resolveComponent("i18n-t");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "survey-page-wrapper" }, _attrs))} data-v-08dbd1f3><section class="survey-section" data-v-08dbd1f3><div class="container" data-v-08dbd1f3><img class="survey-img"${ssrRenderAttr("src", surveyImage.value)} data-v-08dbd1f3></div>`);
			_push(ssrRenderComponent(HDivider_default, {
				class: "hdivider",
				style: {
					"padding-bottom": "40px",
					"width": "50%",
					"margin": "auto"
				}
			}, null, _parent));
			if (stage.value === 0) {
				_push(`<div class="survey-card welcome-stage" data-v-08dbd1f3><h2 class="card-title" data-v-08dbd1f3>`);
				_push(ssrRenderComponent(_component_i18n_t, {
					keypath: "survey.welcome.title",
					tag: "span"
				}, {
					"gr-name": withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<span class="brand-name" data-v-08dbd1f3${_scopeId}>Axonode</span>`);
						else return [createVNode("span", { class: "brand-name" }, "Axonode")];
					}),
					_: 1
				}, _parent));
				_push(`</h2><p class="card-subtitle" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.welcome.subtitle"))}</p><div class="button-container" data-v-08dbd1f3><button class="submit-button"${ssrIncludeBooleanAttr(!consentGiven.value) ? " disabled" : ""} data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.welcome.go"))}</button></div><label class="consent-checkbox" data-v-08dbd1f3><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(consentGiven.value) ? ssrLooseContain(consentGiven.value, null) : consentGiven.value) ? " checked" : ""} class="hidden-checkbox" data-v-08dbd1f3><span class="custom-checkbox" data-v-08dbd1f3></span><span class="consent-text" data-v-08dbd1f3>`);
				_push(ssrRenderComponent(_component_i18n_t, {
					keypath: "survey.welcome.acceptence",
					tag: "span"
				}, {
					go: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(_ctx.$t("survey.welcome.go"))}`);
						else return [createTextVNode(toDisplayString(_ctx.$t("survey.welcome.go")), 1)];
					}),
					"survey-policy": withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<a class="policy-link" data-v-08dbd1f3${_scopeId}>${ssrInterpolate(_ctx.$t("survey.welcome.policyLinkText"))}</a>`);
						else return [createVNode("a", {
							onClick: goToPrivacy,
							class: "policy-link"
						}, toDisplayString(_ctx.$t("survey.welcome.policyLinkText")), 1)];
					}),
					_: 1
				}, _parent));
				_push(`</span></label></div>`);
			} else if (stage.value === 1) {
				_push(`<div class="survey-card" data-v-08dbd1f3><h2 class="card-title" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.email.title"))}</h2><p class="card-subtitle" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.email.subtitle"))}</p>`);
				_push(ssrRenderComponent(InputQuestion_default, {
					answer: email.value,
					"onUpdate:answer": ($event) => email.value = $event,
					placeholder: _ctx.$t("survey.email.hint"),
					onBlur: validateEmail
				}, null, _parent));
				if (attemptedNext.value && emailError.value) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t(emailError.value))}</p>`);
				else _push(`<!---->`);
				_push(`<div class="button-container" data-v-08dbd1f3><button class="submit-button" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.button-keep"))}</button></div></div>`);
			} else if (stage.value === 2) {
				_push(`<div class="survey-card" data-v-08dbd1f3><h2 class="card-title" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.questions.title"))}</h2><p class="card-subtitle" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.questions.subtitle"))}</p><div class="questions-container" data-v-08dbd1f3><div data-v-08dbd1f3>`);
				if (currentPage.value === 1) {
					_push(`<div data-v-08dbd1f3>`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q1.value,
						"onUpdate:modelValue": ($event) => q1.value = $event,
						touched: touched.value.q1,
						onTouched: ($event) => markTouched("q1"),
						question: _ctx.$t("survey.questions.q1"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q1) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q2.value,
						"onUpdate:modelValue": ($event) => q2.value = $event,
						touched: touched.value.q2,
						onTouched: ($event) => markTouched("q2"),
						question: _ctx.$t("survey.questions.q2"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b"),
						inverted: ""
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q2) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q3.value,
						"onUpdate:modelValue": ($event) => q3.value = $event,
						touched: touched.value.q3,
						onTouched: ($event) => markTouched("q3"),
						question: _ctx.$t("survey.questions.q3"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b"),
						inverted: ""
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q3) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q4.value,
						"onUpdate:modelValue": ($event) => q4.value = $event,
						touched: touched.value.q4,
						onTouched: ($event) => markTouched("q4"),
						question: _ctx.$t("survey.questions.q4"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q4) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q5.value,
						"onUpdate:modelValue": ($event) => q5.value = $event,
						touched: touched.value.q5,
						onTouched: ($event) => markTouched("q5"),
						question: _ctx.$t("survey.questions.q5"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q5) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(`</div>`);
				} else if (currentPage.value === 2) {
					_push(`<div data-v-08dbd1f3>`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q6.value,
						"onUpdate:modelValue": ($event) => q6.value = $event,
						touched: touched.value.q6,
						onTouched: ($event) => markTouched("q6"),
						question: _ctx.$t("survey.questions.q6"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q6) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q7.value,
						"onUpdate:modelValue": ($event) => q7.value = $event,
						touched: touched.value.q7,
						onTouched: ($event) => markTouched("q7"),
						question: _ctx.$t("survey.questions.q7"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q7) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q8.value,
						"onUpdate:modelValue": ($event) => q8.value = $event,
						touched: touched.value.q8,
						onTouched: ($event) => markTouched("q8"),
						question: _ctx.$t("survey.questions.q8"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b"),
						inverted: ""
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q8) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q9.value,
						"onUpdate:modelValue": ($event) => q9.value = $event,
						touched: touched.value.q9,
						onTouched: ($event) => markTouched("q9"),
						question: _ctx.$t("survey.questions.q9"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b"),
						inverted: ""
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q9) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q10.value,
						"onUpdate:modelValue": ($event) => q10.value = $event,
						touched: touched.value.q10,
						onTouched: ($event) => markTouched("q10"),
						question: _ctx.$t("survey.questions.q10"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q10) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(`</div>`);
				} else if (currentPage.value === 3) {
					_push(`<div data-v-08dbd1f3>`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q11.value,
						"onUpdate:modelValue": ($event) => q11.value = $event,
						touched: touched.value.q11,
						onTouched: ($event) => markTouched("q11"),
						question: _ctx.$t("survey.questions.q11"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q11) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q12.value,
						"onUpdate:modelValue": ($event) => q12.value = $event,
						touched: touched.value.q12,
						onTouched: ($event) => markTouched("q12"),
						question: _ctx.$t("survey.questions.q12"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q12) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q13.value,
						"onUpdate:modelValue": ($event) => q13.value = $event,
						touched: touched.value.q13,
						onTouched: ($event) => markTouched("q13"),
						question: _ctx.$t("survey.questions.q13"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q13) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q14.value,
						"onUpdate:modelValue": ($event) => q14.value = $event,
						touched: touched.value.q14,
						onTouched: ($event) => markTouched("q14"),
						question: _ctx.$t("survey.questions.q14"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q14) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(ssrRenderComponent(SliderQuestion_default, {
						modelValue: q15.value,
						"onUpdate:modelValue": ($event) => q15.value = $event,
						touched: touched.value.q15,
						onTouched: ($event) => markTouched("q15"),
						question: _ctx.$t("survey.questions.q15"),
						leftLabel: _ctx.$t("survey.a"),
						rightLabel: _ctx.$t("survey.b")
					}, null, _parent));
					if (attemptedNext.value && !touched.value.q15) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.question-required-error"))}</p>`);
					else _push(`<!---->`);
					_push(`</div>`);
				} else if (currentPage.value === 4) {
					_push(`<div data-v-08dbd1f3>`);
					_push(ssrRenderComponent(MultipleChoiceQuestion_default, {
						modelValue: g1.value,
						"onUpdate:modelValue": ($event) => g1.value = $event,
						question: _ctx.$t("survey.mcq1"),
						options: mcqOptions1.value,
						name: "g1"
					}, null, _parent));
					_push(ssrRenderComponent(MultipleChoiceQuestion_default, {
						modelValue: g2.value,
						"onUpdate:modelValue": ($event) => g2.value = $event,
						question: _ctx.$t("survey.mcq2"),
						options: mcqOptions2.value,
						name: "g2"
					}, null, _parent));
					_push(ssrRenderComponent(MultipleChoiceQuestion_default, {
						modelValue: g3.value,
						"onUpdate:modelValue": ($event) => g3.value = $event,
						question: _ctx.$t("survey.mcq3"),
						options: mcqOptions3.value,
						name: "g3"
					}, null, _parent));
					_push(ssrRenderComponent(MultipleChoiceQuestion_default, {
						modelValue: g4.value,
						"onUpdate:modelValue": ($event) => g4.value = $event,
						question: _ctx.$t("survey.mcq4"),
						options: mcqOptions4.value,
						name: "g4"
					}, null, _parent));
					_push(ssrRenderComponent(MultipleChoiceQuestion_default, {
						modelValue: g5.value,
						"onUpdate:modelValue": ($event) => g5.value = $event,
						question: _ctx.$t("survey.mcq5"),
						options: mcqOptions5.value,
						name: "g5"
					}, null, _parent));
					_push(ssrRenderComponent(TextareaQuestion_default, {
						answer: g6.value,
						"onUpdate:answer": ($event) => g6.value = $event,
						question: _ctx.$t("survey.inq1"),
						placeholder: _ctx.$t("survey.inq1_placeholder")
					}, null, _parent));
					_push(ssrRenderComponent(TextareaQuestion_default, {
						answer: g7.value,
						"onUpdate:answer": ($event) => g7.value = $event,
						question: _ctx.$t("survey.inq2"),
						placeholder: _ctx.$t("survey.inq2_placeholder")
					}, null, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div></div>`);
				if (submitError.value) _push(`<p class="field-error" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t(submitError.value))}</p>`);
				else _push(`<!---->`);
				_push(`<div class="button-container" data-v-08dbd1f3>`);
				if (currentPage.value > 1) _push(`<button class="back-button" data-v-08dbd1f3>${ssrInterpolate(_ctx.$t("survey.button-back"))}</button>`);
				else _push(`<!---->`);
				_push(`<button class="submit-button"${ssrIncludeBooleanAttr(isSubmitting.value) ? " disabled" : ""} data-v-08dbd1f3>${ssrInterpolate(isSubmitting.value ? "Submitting..." : currentPage.value === 4 ? _ctx.$t("survey.button-send") : _ctx.$t("survey.button-keep"))}</button></div></div>`);
			} else _push(`<!---->`);
			_push(`</section></div>`);
		};
	}
});
// pages/survey.vue
var _sfc_setup = survey_vue_vue_type_script_setup_true_lang_default.setup;
survey_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/survey.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var survey_default = /*#__PURE__*/ _plugin_vue_export_helper_default(survey_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-08dbd1f3"]]);

export { survey_default as default };
//# sourceMappingURL=survey-BaY5gge4.mjs.map
