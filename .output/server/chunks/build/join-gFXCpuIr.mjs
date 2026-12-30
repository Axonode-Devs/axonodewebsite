import { _ as _plugin_vue_export_helper_default, a as useHead, b as useRouter, u as useRoute } from '../virtual/entry.mjs';
import { s as ssrRenderList$2 } from './render-list-CIvZfhUz.mjs';
import { u as useI18n } from './vue-i18n-ISINNRZ3.mjs';
import { defineComponent, ref, reactive, computed, watch, resolveComponent, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderClass } from 'vue/server-renderer';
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

// components/InfoCard.vue
var _sfc_main = {
	__name: "InfoCard",
	__ssrInlineRender: true,
	setup(__props) {
		const isVisible = ref(true);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<!--[-->`);
			if (isVisible.value) _push(`<div class="mobile-backdrop" data-v-ef407684></div>`);
			else _push(`<!---->`);
			if (isVisible.value) {
				_push(`<div class="info-box-wrapper" data-v-ef407684><button class="mobile-close-btn" data-v-ef407684>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "xmark"] }, null, _parent));
				_push(`</button><div class="info-content" data-v-ef407684><div class="header" data-v-ef407684>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, {
					icon: ["far", "lightbulb"],
					class: "icon-glow"
				}, null, _parent));
				_push(`<h3 data-v-ef407684>${ssrInterpolate(_ctx.$t("info_card.header.title"))}</h3></div><ul class="info-list" data-v-ef407684><li data-v-ef407684><div class="icon-box" data-v-ef407684>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "users"] }, null, _parent));
				_push(`</div><div class="text" data-v-ef407684><strong data-v-ef407684>${ssrInterpolate(_ctx.$t("info_card.items.community.title"))}</strong><span data-v-ef407684>${ssrInterpolate(_ctx.$t("info_card.items.community.description"))}</span></div></li><li data-v-ef407684><div class="icon-box" data-v-ef407684>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "user-check"] }, null, _parent));
				_push(`</div><div class="text" data-v-ef407684><strong data-v-ef407684>${ssrInterpolate(_ctx.$t("info_card.items.review.title"))}</strong><span data-v-ef407684>${ssrInterpolate(_ctx.$t("info_card.items.review.description"))}</span></div></li><li data-v-ef407684><div class="icon-box" data-v-ef407684>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "rocket"] }, null, _parent));
				_push(`</div><div class="text" data-v-ef407684><strong data-v-ef407684>${ssrInterpolate(_ctx.$t("info_card.items.next_steps.title"))}</strong><span data-v-ef407684>${ssrInterpolate(_ctx.$t("info_card.items.next_steps.description"))}</span></div></li></ul><div class="mini-footer" data-v-ef407684><span data-v-ef407684>${ssrInterpolate(_ctx.$t("info_card.footer"))}</span></div></div></div>`);
			} else _push(`<!---->`);
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$1 = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/InfoCard.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var InfoCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["__scopeId", "data-v-ef407684"]]);
// pages/join.vue?vue&type=script&setup=true&lang.ts
var join_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "join",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Bize Katıl | Axonode" });
		const { t } = useI18n({ useScope: "global" });
		useRouter();
		useRoute();
		const currentStep = ref(1);
		const isSubmitting = ref(false);
		const isSubmitted = ref(false);
		const inviteToken = ref(null);
		const inviteNote = ref(null);
		const stepError = ref("");
		const submitError = ref("");
		const form = reactive({
			fullname: "",
			email: "",
			birthdate: "",
			contact_type: "",
			contact_value: "",
			english_level: "",
			experience_level: "junior",
			reason: "",
			main_interest: [],
			sub_interest: [],
			other_interest: "",
			invite_token: null,
			agreed_to_terms: false,
			parental_consent: false,
			parent_mail: ""
		});
		const contactTypes = {
			discord: null,
			phone: null,
			instagram: null,
			telegram: null,
			linkedin: null
		};
		const englishLevels = {
			a1_a2: { value: "A1-A2" },
			b1_b2: { value: "B1-B2" },
			c1: { value: "C1" },
			c2: { value: "C2" }
		};
		const experienceLevels = {
			newbie: null,
			junior: null,
			mid: null,
			senior: null
		};
		const interestAreas = [
			{
				id: "technology",
				sub: [
					{ id: "frontend" },
					{ id: "backend" },
					{ id: "ai" },
					{ id: "system_design" },
					{ id: "embedded" },
					{ id: "cybersecurity" },
					{ id: "gamedev" }
				]
			},
			{
				id: "design",
				sub: [
					{ id: "uiux" },
					{ id: "graphic" },
					{ id: "3d" },
					{ id: "motion" }
				]
			},
			{
				id: "business",
				sub: [
					{ id: "startup" },
					{ id: "marketing" },
					{ id: "sales" },
					{ id: "product" }
				]
			},
			{
				id: "creative",
				sub: [
					{ id: "music" },
					{ id: "writing" },
					{ id: "film" },
					{ id: "content" }
				]
			},
			{
				id: "other",
				sub: []
			}
		];
		const selectedInterests = computed(() => interestAreas.filter((interest) => form.main_interest.includes(interest.id)));
		const minBirthdate = computed(() => {
			const d = /* @__PURE__ */ new Date();
			d.setFullYear(d.getFullYear() - 100);
			return d.toISOString().split("T")[0];
		});
		const maxBirthdate = computed(() => {
			const d = /* @__PURE__ */ new Date();
			d.setFullYear(d.getFullYear() - 13);
			return d.toISOString().split("T")[0];
		});
		const isMinor = computed(() => {
			if (!form.birthdate) return false;
			const birth = new Date(form.birthdate);
			const today = /* @__PURE__ */ new Date();
			let age = today.getFullYear() - birth.getFullYear();
			const monthDiff = today.getMonth() - birth.getMonth();
			if (monthDiff < 0 || monthDiff === 0 && today.getDate() < birth.getDate()) age--;
			return age < 18;
		});
		watch(() => form.main_interest, () => {
			form.sub_interest = [];
			if (!form.main_interest.includes("other")) form.other_interest = "";
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			const _component_i18n_t = resolveComponent("i18n-t");
			const _component_router_link = resolveComponent("router-link");
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "application-section" }, _attrs))} data-v-0d8257b8><div class="background-mesh" data-v-0d8257b8></div><div class="container" data-v-0d8257b8><div class="layout-grid" data-v-0d8257b8><div class="form-wrapper" data-v-0d8257b8>`);
			if (isSubmitted.value) {
				_push(`<div class="success-state" data-v-0d8257b8><div class="success-icon" data-v-0d8257b8>`);
				_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "circle-check"] }, null, _parent));
				_push(`</div><h2 class="title" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.success.title"))} <span class="gradient-text" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.success.title_highlight"))}</span></h2><p data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.success.message"))}</p><button class="submit-btn mt-input" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.nav.back_to_home"))}</button></div>`);
			} else {
				_push(`<!--[--><div class="form-header" data-v-0d8257b8><h2 class="title" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.header.title"))} <span class="gradient-text" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.header.title_highlight"))}</span></h2><div class="stepper" data-v-0d8257b8><!--[-->`);
				ssrRenderList$2(3, (step) => {
					_push(`<div class="${ssrRenderClass(["step", { active: currentStep.value >= step }])}" data-v-0d8257b8><span class="step-number" data-v-0d8257b8>${ssrInterpolate(step)}</span></div>`);
				});
				_push(`<!--]--></div>`);
				if (inviteToken.value) _push(`<div class="invited-badge" data-v-0d8257b8>${ssrInterpolate(inviteNote.value ? _ctx.$t("application_form.header.invited_badge_for", { name: inviteNote.value }) : _ctx.$t("application_form.header.invited_badge"))}</div>`);
				else _push(`<!---->`);
				_push(`</div><form class="axonode-form" data-v-0d8257b8>`);
				if (currentStep.value === 1) {
					_push(`<div class="step-content" data-v-0d8257b8><h3 class="section-title" data-v-0d8257b8>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["far", "id-card"] }, null, _parent));
					_push(` ${ssrInterpolate(_ctx.$t("application_form.steps.personal_info.section_title"))}</h3><div class="form-row" data-v-0d8257b8><div class="form-group" data-v-0d8257b8><label for="fullname" data-v-0d8257b8>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "user"] }, null, _parent));
					_push(` ${ssrInterpolate(_ctx.$t("application_form.steps.personal_info.fullname.label"))} <span class="req" data-v-0d8257b8>*</span></label><input type="text" id="fullname"${ssrRenderAttr("value", form.fullname)}${ssrRenderAttr("placeholder", _ctx.$t("application_form.steps.personal_info.fullname.placeholder"))} required data-v-0d8257b8></div><div class="form-group" data-v-0d8257b8><label for="email" data-v-0d8257b8>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "envelope"] }, null, _parent));
					_push(` ${ssrInterpolate(_ctx.$t("application_form.steps.personal_info.email.label"))} <span class="req" data-v-0d8257b8>*</span></label><input type="email" id="email"${ssrRenderAttr("value", form.email)}${ssrRenderAttr("placeholder", _ctx.$t("application_form.steps.personal_info.email.placeholder"))} required data-v-0d8257b8></div></div><div class="form-group" data-v-0d8257b8><label for="contact" data-v-0d8257b8>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "phone"] }, null, _parent));
					_push(` ${ssrInterpolate(_ctx.$t("application_form.steps.personal_info.contact.label"))} <span class="req" data-v-0d8257b8>*</span></label><div class="form-group-row" data-v-0d8257b8><input type="text" id="contact"${ssrRenderAttr("value", form.contact_value)}${ssrRenderAttr("placeholder", _ctx.$t("application_form.steps.personal_info.contact.placeholder"))} class="contact-input" required data-v-0d8257b8><select class="contact-select" required data-v-0d8257b8><option value="" disabled data-v-0d8257b8${ssrIncludeBooleanAttr(Array.isArray(form.contact_type) ? ssrLooseContain(form.contact_type, "") : ssrLooseEqual(form.contact_type, "")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("application_form.steps.personal_info.contact.platform_placeholder"))}</option><!--[-->`);
					ssrRenderList$2(contactTypes, (_, key) => {
						_push(`<option${ssrRenderAttr("value", key)} data-v-0d8257b8${ssrIncludeBooleanAttr(Array.isArray(form.contact_type) ? ssrLooseContain(form.contact_type, key) : ssrLooseEqual(form.contact_type, key)) ? " selected" : ""}>${ssrInterpolate(_ctx.$t(`application_form.steps.personal_info.contact.types.${key}`))}</option>`);
					});
					_push(`<!--]--></select></div></div><div class="form-group" data-v-0d8257b8><label for="birthdate" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.steps.personal_info.birthdate.label"))} <span class="req" data-v-0d8257b8>*</span></label><input type="date" id="birthdate"${ssrRenderAttr("value", form.birthdate)}${ssrRenderAttr("min", minBirthdate.value)}${ssrRenderAttr("max", maxBirthdate.value)} required data-v-0d8257b8></div></div>`);
				} else _push(`<!---->`);
				if (currentStep.value === 2) {
					_push(`<div class="step-content" data-v-0d8257b8><h3 class="section-title" data-v-0d8257b8>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "laptop-code"] }, null, _parent));
					_push(` ${ssrInterpolate(_ctx.$t("application_form.steps.profile.section_title"))}</h3><div class="form-group" data-v-0d8257b8><label data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.steps.profile.main_interest.label"))} <span class="req" data-v-0d8257b8>*</span></label><div class="grid-options" data-v-0d8257b8><!--[-->`);
					ssrRenderList$2(interestAreas, (area) => {
						_push(`<label class="${ssrRenderClass([{ active: form.main_interest.includes(area.id) }, "option-card"])}" data-v-0d8257b8><input type="checkbox"${ssrRenderAttr("value", area.id)}${ssrIncludeBooleanAttr(Array.isArray(form.main_interest) ? ssrLooseContain(form.main_interest, area.id) : form.main_interest) ? " checked" : ""} data-v-0d8257b8><span data-v-0d8257b8>${ssrInterpolate(_ctx.$t(`application_form.interest_areas.${area.id}.label`))}</span></label>`);
					});
					_push(`<!--]--></div></div>`);
					if (form.main_interest.includes("other")) _push(`<div class="form-group" data-v-0d8257b8><label data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.steps.profile.other_interest.label"))} <span class="req" data-v-0d8257b8>*</span></label><textarea rows="4"${ssrRenderAttr("placeholder", unref(t)("application_form.steps.profile.other_interest.placeholder"))} required data-v-0d8257b8>${ssrInterpolate(form.other_interest)}</textarea></div>`);
					else _push(`<!---->`);
					if (selectedInterests.value.some((interest) => interest.sub?.length)) {
						_push(`<div class="form-group mt-input" data-v-0d8257b8><label data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.steps.profile.sub_interest.label"))} <span class="req" data-v-0d8257b8>*</span></label><div class="grid-options" data-v-0d8257b8><!--[-->`);
						ssrRenderList$2(selectedInterests.value, (interest) => {
							_push(`<!--[--><!--[-->`);
							ssrRenderList$2(interest.sub, (sub) => {
								_push(`<label class="${ssrRenderClass([{ active: form.sub_interest.includes(sub.id) }, "option-card"])}" data-v-0d8257b8><input type="checkbox"${ssrRenderAttr("value", sub.id)}${ssrIncludeBooleanAttr(Array.isArray(form.sub_interest) ? ssrLooseContain(form.sub_interest, sub.id) : form.sub_interest) ? " checked" : ""} data-v-0d8257b8><span data-v-0d8257b8>${ssrInterpolate(_ctx.$t(`application_form.interest_areas.${interest.id}.sub.${sub.id}`))}</span></label>`);
							});
							_push(`<!--]--><!--]-->`);
						});
						_push(`<!--]--></div></div>`);
					} else _push(`<!---->`);
					_push(`<div class="form-row mt-input" data-v-0d8257b8><div class="form-group" data-v-0d8257b8><label data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.steps.profile.english_level.label"))}</label><select required data-v-0d8257b8><option value="" disabled data-v-0d8257b8${ssrIncludeBooleanAttr(Array.isArray(form.english_level) ? ssrLooseContain(form.english_level, "") : ssrLooseEqual(form.english_level, "")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("application_form.steps.profile.english_level.placeholder"))}</option><!--[-->`);
					ssrRenderList$2(englishLevels, (_, key) => {
						_push(`<option${ssrRenderAttr("value", englishLevels[key].value)} data-v-0d8257b8${ssrIncludeBooleanAttr(Array.isArray(form.english_level) ? ssrLooseContain(form.english_level, englishLevels[key].value) : ssrLooseEqual(form.english_level, englishLevels[key].value)) ? " selected" : ""}>${ssrInterpolate(_ctx.$t(`application_form.steps.profile.english_level.levels.${key}`))}</option>`);
					});
					_push(`<!--]--></select></div><div class="form-group" data-v-0d8257b8><label data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.steps.profile.experience_level.label"))}</label><select required data-v-0d8257b8><!--[-->`);
					ssrRenderList$2(experienceLevels, (_, key) => {
						_push(`<option${ssrRenderAttr("value", key)} data-v-0d8257b8${ssrIncludeBooleanAttr(Array.isArray(form.experience_level) ? ssrLooseContain(form.experience_level, key) : ssrLooseEqual(form.experience_level, key)) ? " selected" : ""}>${ssrInterpolate(_ctx.$t(`application_form.steps.profile.experience_level.levels.${key}`))}</option>`);
					});
					_push(`<!--]--></select></div></div></div>`);
				} else _push(`<!---->`);
				if (currentStep.value === 3) {
					_push(`<div class="step-content" data-v-0d8257b8><h3 class="section-title" data-v-0d8257b8>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "rocket"] }, null, _parent));
					_push(` ${ssrInterpolate(_ctx.$t("application_form.steps.final.section_title"))}</h3><div class="form-group" data-v-0d8257b8><label for="reason" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.steps.final.reason.label"))} <span class="req" data-v-0d8257b8>*</span></label><textarea id="reason" rows="10"${ssrRenderAttr("placeholder", _ctx.$t("application_form.steps.final.reason.placeholder"))} required data-v-0d8257b8>${ssrInterpolate(form.reason)}</textarea></div><div class="form-group agreement-group mt-input" data-v-0d8257b8><label class="checkbox-container" data-v-0d8257b8><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(form.agreed_to_terms) ? ssrLooseContain(form.agreed_to_terms, null) : form.agreed_to_terms) ? " checked" : ""} required data-v-0d8257b8><span class="checkmark" data-v-0d8257b8></span><span class="agreement-text" data-v-0d8257b8>`);
					_push(ssrRenderComponent(_component_i18n_t, {
						keypath: "application_form.steps.final.agreement.text",
						scope: "global"
					}, {
						tos: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(_component_router_link, {
								to: "/terms",
								target: "_blank",
								class: "legal-link"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`${ssrInterpolate(_ctx.$t("application_form.steps.final.agreement.link_tos"))}`);
									else return [createTextVNode(toDisplayString(_ctx.$t("application_form.steps.final.agreement.link_tos")), 1)];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(_component_router_link, {
								to: "/terms",
								target: "_blank",
								class: "legal-link"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("application_form.steps.final.agreement.link_tos")), 1)]),
								_: 1
							})];
						}),
						coc: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(_component_router_link, {
								to: "/conduct",
								target: "_blank",
								class: "legal-link"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`${ssrInterpolate(_ctx.$t("application_form.steps.final.agreement.link_coc"))}`);
									else return [createTextVNode(toDisplayString(_ctx.$t("application_form.steps.final.agreement.link_coc")), 1)];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(_component_router_link, {
								to: "/conduct",
								target: "_blank",
								class: "legal-link"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("application_form.steps.final.agreement.link_coc")), 1)]),
								_: 1
							})];
						}),
						prc: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(_component_router_link, {
								to: "/privacy",
								target: "_blank",
								class: "legal-link"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`${ssrInterpolate(_ctx.$t("application_form.steps.final.agreement.link_prc"))}`);
									else return [createTextVNode(toDisplayString(_ctx.$t("application_form.steps.final.agreement.link_prc")), 1)];
								}),
								_: 1
							}, _parent, _scopeId));
							else return [createVNode(_component_router_link, {
								to: "/privacy",
								target: "_blank",
								class: "legal-link"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("application_form.steps.final.agreement.link_prc")), 1)]),
								_: 1
							})];
						}),
						_: 1
					}, _parent));
					_push(`</span></label></div>`);
					if (isMinor.value) _push(`<div class="form-row" data-v-0d8257b8><div class="form-group agreement-group mt-input parental-consent" data-v-0d8257b8><label class="checkbox-container" data-v-0d8257b8><input type="checkbox"${ssrIncludeBooleanAttr(Array.isArray(form.parental_consent) ? ssrLooseContain(form.parental_consent, null) : form.parental_consent) ? " checked" : ""} required data-v-0d8257b8><span class="checkmark" data-v-0d8257b8></span><span class="agreement-text" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.steps.final.parental_consent.text"))}</span></label></div><div class="form-group mt-input" data-v-0d8257b8><label for="parent_mail" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.steps.final.parental_consent.mail"))}</label><input id="parent_mail" type="email"${ssrRenderAttr("value", form.parent_mail)} placeholder="mail@gmail.com" required data-v-0d8257b8></div></div>`);
					else _push(`<!---->`);
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`<div class="form-footer" data-v-0d8257b8>`);
				if (stepError.value) {
					_push(`<div class="form-error" data-v-0d8257b8>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "triangle-exclamation"] }, null, _parent));
					_push(` ${ssrInterpolate(stepError.value)}</div>`);
				} else _push(`<!---->`);
				if (submitError.value) {
					_push(`<div class="form-error form-error--api" data-v-0d8257b8>`);
					_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "circle-xmark"] }, null, _parent));
					_push(` ${ssrInterpolate(submitError.value)}</div>`);
				} else _push(`<!---->`);
				_push(`<div class="form-footer-actions" data-v-0d8257b8>`);
				if (currentStep.value > 1) _push(`<button type="button" class="back-btn" data-v-0d8257b8>${ssrInterpolate(_ctx.$t("application_form.buttons.back"))}</button>`);
				else _push(`<!---->`);
				_push(`<button type="submit" class="submit-btn"${ssrIncludeBooleanAttr(isSubmitting.value) ? " disabled" : ""} data-v-0d8257b8><span data-v-0d8257b8>${ssrInterpolate(currentStep.value === 3 ? isSubmitting.value ? _ctx.$t("application_form.buttons.submitting") : _ctx.$t("application_form.buttons.submit") : _ctx.$t("application_form.buttons.next"))}</span>`);
				if (!isSubmitting.value) _push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", currentStep.value === 3 ? "paper-plane" : "arrow-right"] }, null, _parent));
				else _push(`<!---->`);
				_push(`</button></div></div></form><!--]-->`);
			}
			_push(`</div><div class="sidebar" data-v-0d8257b8>`);
			_push(ssrRenderComponent(InfoCard_default, null, null, _parent));
			_push(`</div></div></div></section>`);
		};
	}
});
// pages/join.vue
var _sfc_setup = join_vue_vue_type_script_setup_true_lang_default.setup;
join_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/join.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var join_default = /*#__PURE__*/ _plugin_vue_export_helper_default(join_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0d8257b8"]]);

export { join_default as default };
//# sourceMappingURL=join-gFXCpuIr.mjs.map
