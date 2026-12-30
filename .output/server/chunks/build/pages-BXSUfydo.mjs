import { _ as _plugin_vue_export_helper_default, a as useHead } from '../virtual/entry.mjs';
import { s as ssrRenderList$2 } from './render-list-CIvZfhUz.mjs';
import { u as useI18n } from './vue-i18n-ISINNRZ3.mjs';
import { H as HDivider_default } from './HDivider-3HywKByX.mjs';
import { defineComponent, mergeProps, unref, ref, resolveComponent, withCtx, createVNode, toDisplayString, createTextVNode, openBlock, createBlock, useSSRContext } from 'vue';
import { i as publicAssetsURL } from '../_/nitro.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrRenderClass } from 'vue/server-renderer';
import 'node:module';
import 'node:buffer';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import 'vue-router';
import 'pinia';
import 'tailwindcss/colors';
import 'node:events';
import 'consola';
import 'node:crypto';
import 'sitemapd/parse';
import '@iconify/utils';

// components/WhatWeDo.vue
var _sfc_main$7 = {
	__name: "WhatWeDo",
	__ssrInlineRender: true,
	setup(__props) {
		ref(null);
		const activeIndex = ref(0);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
			_push(`<section${ssrRenderAttrs(mergeProps({
				class: "about-section",
				id: "whatwedo"
			}, _attrs))} data-v-aad7a628><div class="container" data-v-aad7a628><div class="header-content" data-v-aad7a628><h2 class="title" data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.title.main"))} <span class="pastel-text1" data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.title.gradient1"))}</span><span class="pastel-text2" data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.title.gradient2"))}</span></h2></div><div class="cards-grid" data-v-aad7a628><div class="feature-card card-blue" data-v-aad7a628><div class="glow-bg" aria-hidden="true" data-v-aad7a628></div><div class="card-content" data-v-aad7a628><div class="icon-wrapper blue" data-v-aad7a628>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "code"] }, null, _parent));
			_push(`</div><h3 data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.cards.software.title"))}</h3><p data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.cards.software.text"))}</p></div></div><div class="feature-card card-purple" data-v-aad7a628><div class="glow-bg" aria-hidden="true" data-v-aad7a628></div><div class="card-content" data-v-aad7a628><div class="icon-wrapper purple" data-v-aad7a628>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "brush"] }, null, _parent));
			_push(`</div><h3 data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.cards.designers.title"))}</h3><p data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.cards.designers.text"))}</p></div></div><div class="feature-card card-pink" data-v-aad7a628><div class="glow-bg" aria-hidden="true" data-v-aad7a628></div><div class="card-content" data-v-aad7a628><div class="icon-wrapper pink" data-v-aad7a628>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "people-group"] }, null, _parent));
			_push(`</div><h3 data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.cards.entrepreneurs.title"))}</h3><p data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.cards.entrepreneurs.text"))}</p></div></div><div class="feature-card card-orange" data-v-aad7a628><div class="glow-bg" aria-hidden="true" data-v-aad7a628></div><div class="card-content" data-v-aad7a628><div class="icon-wrapper orange" data-v-aad7a628>`);
			_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fas", "lightbulb"] }, null, _parent));
			_push(`</div><h3 data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.cards.other.title"))}</h3><p data-v-aad7a628>${ssrInterpolate(_ctx.$t("what_we_do.cards.other.text"))}</p></div></div></div><div class="carousel-dots" role="tablist"${ssrRenderAttr("aria-label", _ctx.$t("what_we_do.title.main"))} data-v-aad7a628><!--[-->`);
			ssrRenderList$2(4, (n) => {
				_push(`<button class="${ssrRenderClass([{ active: activeIndex.value === n - 1 }, "dot"])}" role="tab"${ssrRenderAttr("aria-selected", activeIndex.value === n - 1)}${ssrRenderAttr("aria-label", `Slide ${n}`)} data-v-aad7a628></button>`);
			});
			_push(`<!--]--></div></div></section>`);
		};
	}
};
var _sfc_setup$10 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/WhatWeDo.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var WhatWeDo_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$7, [["__scopeId", "data-v-aad7a628"]]);
// assets/video.mp4
var video_default = __buildAssetsURL("video.BVmulFZs.mp4");
// components/AboutDetails.vue?vue&type=script&setup=true&lang.ts
var AboutDetails_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AboutDetails",
	__ssrInlineRender: true,
	setup(__props) {
		const teamMembers = ref([
			{
				name: "Yaser Durubi",
				role: "team.roles.head_productions",
				username: "kaiross12",
				color: "#a59ce6",
				bio_key: "team.bios.yaser_durubi",
				links: [
					{
						label: "GitHub",
						url: "https://github.com/kaiross12"
					},
					{
						label: "Discord",
						url: "https://discord.com/users/832944025216352287"
					},
					{
						label: "Instagram",
						url: "https://www.instagram.com/yaserr_d/"
					}
				]
			},
			{
				name: "Bersis Sevimli",
				role: "team.roles.head_executive",
				username: "bersisse",
				color: "#78dee7",
				bio_key: "team.bios.bersis_sevimli",
				links: [{
					label: "GitHub",
					url: "https://github.com/bersisse"
				}, {
					label: "LinkedIn",
					url: "#"
				}]
			},
			{
				name: "Kaan Uygun",
				role: "team.roles.head_pr",
				username: "Kaan610",
				color: "#fe78b0",
				bio_key: "team.bios.kaan_uygun",
				links: []
			}
		].map((m) => ({ ...m })));
		const selectedMember = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_i18n_t = resolveComponent("i18n-t");
			_push(`<section${ssrRenderAttrs(mergeProps({
				class: "details-section",
				id: "about"
			}, _attrs))} data-v-97376523><div class="container" data-v-97376523><h1 class="section-title" data-v-97376523>${ssrInterpolate(_ctx.$t("about_us.header.title"))}</h1><div class="top-container" data-v-97376523><div class="video-section" data-v-97376523><video${ssrRenderAttr("src", video_default)} autoplay loop muted playsinline data-v-97376523></video></div><div class="text-section" data-v-97376523><p class="text-header" data-v-97376523>${ssrInterpolate(_ctx.$t("about_section.title"))}</p>`);
			_push(ssrRenderComponent(_component_i18n_t, {
				keypath: "about_section.sub-text",
				tag: "p",
				class: "text",
				scope: "global"
			}, {
				i1: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="italic-hg" data-v-97376523${_scopeId}>${ssrInterpolate(_ctx.$t("about_section.sub.i1"))}</span>`);
					else return [createVNode("span", { class: "italic-hg" }, toDisplayString(_ctx.$t("about_section.sub.i1")), 1)];
				}),
				b1: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="bold-hg" data-v-97376523${_scopeId}>${ssrInterpolate(_ctx.$t("about_section.sub.b1"))}</span>`);
					else return [createVNode("span", { class: "bold-hg" }, toDisplayString(_ctx.$t("about_section.sub.b1")), 1)];
				}),
				b2: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="bold-hg" data-v-97376523${_scopeId}>${ssrInterpolate(_ctx.$t("about_section.sub.b2"))}</span>`);
					else return [createVNode("span", { class: "bold-hg" }, toDisplayString(_ctx.$t("about_section.sub.b2")), 1)];
				}),
				i2: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="italic-hg" data-v-97376523${_scopeId}>${ssrInterpolate(_ctx.$t("about_section.sub.i2"))}</span>`);
					else return [createVNode("span", { class: "italic-hg" }, toDisplayString(_ctx.$t("about_section.sub.i2")), 1)];
				}),
				b3: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="bold-hg" data-v-97376523${_scopeId}>${ssrInterpolate(_ctx.$t("about_section.sub.b3"))}</span>`);
					else return [createVNode("span", { class: "bold-hg" }, toDisplayString(_ctx.$t("about_section.sub.b3")), 1)];
				}),
				i3: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="italic-hg" data-v-97376523${_scopeId}>${ssrInterpolate(_ctx.$t("about_section.sub.i3"))}</span>`);
					else return [createVNode("span", { class: "italic-hg" }, toDisplayString(_ctx.$t("about_section.sub.i3")), 1)];
				}),
				b4: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="bold-hg" data-v-97376523${_scopeId}>${ssrInterpolate(_ctx.$t("about_section.sub.b4"))}</span>`);
					else return [createVNode("span", { class: "bold-hg" }, toDisplayString(_ctx.$t("about_section.sub.b4")), 1)];
				}),
				b5: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="bold-hg" data-v-97376523${_scopeId}>${ssrInterpolate(_ctx.$t("about_section.sub.b5"))}</span>`);
					else return [createVNode("span", { class: "bold-hg" }, toDisplayString(_ctx.$t("about_section.sub.b5")), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div class="mini-divider" data-v-97376523></div><div class="founders-section" data-v-97376523><!--[-->`);
			ssrRenderList$2(teamMembers.value, (member, index) => {
				_push(`<div class="card" data-v-97376523><div class="card-top" data-v-97376523><img${ssrRenderAttr("src", member.avatarUrl || `https://github.com/${member.username}.png`)}${ssrRenderAttr("alt", member.name)} class="profile-picture" style="${ssrRenderStyle({ borderColor: member.color })}" data-v-97376523><div class="card-info" data-v-97376523><div class="name" data-v-97376523>${ssrInterpolate(member.name)}</div><div class="role" style="${ssrRenderStyle({ color: member.color })}" data-v-97376523>${ssrInterpolate(_ctx.$t(member.role))}</div></div></div><div class="card-bottom" data-v-97376523><p class="description" data-v-97376523>${ssrInterpolate(_ctx.$t(member.bio_key))}</p></div></div>`);
			});
			_push(`<!--]--></div></div>`);
			if (selectedMember.value) {
				_push(`<div class="modal-overlay" data-v-97376523><div class="modal-card" data-v-97376523><button class="modal-close" data-v-97376523>✕</button><div class="modal-id-header" data-v-97376523><img${ssrRenderAttr("src", selectedMember.value.avatarUrl || `https://github.com/${selectedMember.value.username}.png`)}${ssrRenderAttr("alt", selectedMember.value.name)} class="modal-avatar" style="${ssrRenderStyle({ border: `2px solid ${selectedMember.value.color}` })}" data-v-97376523><div class="modal-id-text" data-v-97376523><h3 class="modal-name" data-v-97376523>${ssrInterpolate(selectedMember.value.name)}</h3><span class="modal-role" style="${ssrRenderStyle({ color: selectedMember.value.color })}" data-v-97376523>${ssrInterpolate(_ctx.$t(selectedMember.value.role))}</span></div></div><div class="modal-divider" data-v-97376523></div><div class="modal-body" data-v-97376523><p class="modal-bio" data-v-97376523>${ssrInterpolate(_ctx.$t(selectedMember.value.bio_key))}</p>`);
				if (selectedMember.value.links && selectedMember.value.links.length) {
					_push(`<div class="links-list" data-v-97376523><!--[-->`);
					ssrRenderList$2(selectedMember.value.links, (link, idx) => {
						_push(`<a${ssrRenderAttr("href", link.url)} target="_blank" rel="noopener noreferrer" class="link-item" style="${ssrRenderStyle({ "--member-color": selectedMember.value.color })}" data-v-97376523><span class="link-label" data-v-97376523>${ssrInterpolate(link.label)}</span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-97376523><path d="M7 7h10v10M7 17L17 7" data-v-97376523></path></svg></a>`);
					});
					_push(`<!--]--></div>`);
				} else _push(`<!---->`);
				_push(`</div></div></div>`);
			} else _push(`<!---->`);
			_push(`</section>`);
		};
	}
});
// components/AboutDetails.vue
var _sfc_setup$9 = AboutDetails_vue_vue_type_script_setup_true_lang_default.setup;
AboutDetails_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AboutDetails.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var AboutDetails_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AboutDetails_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-97376523"]]), { __name: "AboutDetails" });
// \0virtual:public?%2FComp%202_1.mp4
var _virtual_public__2FComp_202_1_default = publicAssetsURL("/Comp 2_1.mp4");
// assets/Animations/RevealAnimation.vue
var _sfc_main$6 = {
	__name: "RevealAnimation",
	__ssrInlineRender: true,
	props: { reveal_text: {
		type: String,
		required: true
	} },
	setup(__props) {
		const container = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "container",
				ref: container,
				class: "text-container"
			}, _attrs))} data-v-c1b07fbf><div class="reveal-wrapper" data-v-c1b07fbf><h1 class="reveal-text" data-v-c1b07fbf>${ssrInterpolate(__props.reveal_text)}</h1></div></div>`);
		};
	}
};
var _sfc_setup$8 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("assets/Animations/RevealAnimation.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var RevealAnimation_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["__scopeId", "data-v-c1b07fbf"]]);
// assets/Animations/RevealDescription.vue
var _sfc_main$5 = {
	__name: "RevealDescription",
	__ssrInlineRender: true,
	props: { reveal_text: {
		type: String,
		required: true
	} },
	setup(__props) {
		const container = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "container",
				ref: container,
				class: "text-container"
			}, _attrs))} data-v-b69a1d18><div class="reveal-wrapper" data-v-b69a1d18><p class="reveal-text" data-v-b69a1d18>${ssrInterpolate(__props.reveal_text)}</p></div></div>`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("assets/Animations/RevealDescription.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var RevealDescription_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["__scopeId", "data-v-b69a1d18"]]);
// \0virtual:public?%2Fdashboard.png
var _virtual_public__2Fdashboard_default = publicAssetsURL("/dashboard.png");
// assets/Animations/DashboardAnimation.vue
var _sfc_main$4 = {
	__name: "DashboardAnimation",
	__ssrInlineRender: true,
	props: { reveal_text: {
		type: String,
		required: true
	} },
	setup(__props) {
		const container = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "container",
				ref: container,
				class: "text-container"
			}, _attrs))} data-v-6d910526><div class="reveal-wrapper" data-v-6d910526><img${ssrRenderAttr("src", _virtual_public__2Fdashboard_default)} class="reveal-text" data-v-6d910526></div></div>`);
		};
	}
};
var _sfc_setup$6 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("assets/Animations/DashboardAnimation.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var DashboardAnimation_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["__scopeId", "data-v-6d910526"]]);
// components/Hero.vue
var _sfc_main$3 = {
	__name: "Hero",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({
				class: "background",
				id: "hero"
			}, _attrs))} data-v-15be2f17><video${ssrRenderAttr("src", _virtual_public__2FComp_202_1_default)} autoplay muted loop playsinline data-v-15be2f17></video><div class="hero-section" data-v-15be2f17><div class="main-content" data-v-15be2f17>`);
			_push(ssrRenderComponent(RevealAnimation_default, { reveal_text: "Meet With Axonode" }, null, _parent));
			_push(ssrRenderComponent(RevealDescription_default, {
				class: "subtext",
				reveal_text: unref(t)("hero.subtext")
			}, null, _parent));
			_push(`</div><div class="dashboard-img" data-v-15be2f17><div class="dashboard-box" data-v-15be2f17>`);
			_push(ssrRenderComponent(DashboardAnimation_default, null, null, _parent));
			_push(`</div></div></div></section>`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Hero.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var Hero_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["__scopeId", "data-v-15be2f17"]]);
// components/WhatIsAxonode.vue
var _sfc_main$2 = /*@__PURE__*/ Object.assign({ name: "WhatIsAxonode" }, {
	__name: "WhatIsAxonode",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({
				class: "what-is-section",
				id: "what-is"
			}, _attrs))} data-v-63944e01><div class="container" data-v-63944e01><div class="what-card" data-v-63944e01><svg class="node-motif" viewBox="0 0 120 100" aria-hidden="true" data-v-63944e01><line class="motif-line" x1="20" y1="30" x2="62" y2="58" data-v-63944e01></line><line class="motif-line" x1="62" y1="58" x2="98" y2="38" data-v-63944e01></line><line class="motif-line" x1="62" y1="58" x2="88" y2="84" data-v-63944e01></line><circle class="motif-node pulse-1" cx="20" cy="30" r="4" data-v-63944e01></circle><circle class="motif-node pulse-2" cx="98" cy="38" r="5" data-v-63944e01></circle><circle class="motif-node pulse-3" cx="88" cy="84" r="3" data-v-63944e01></circle><circle class="motif-node motif-hub" cx="62" cy="58" r="6" data-v-63944e01></circle></svg><h2 class="brand-line" data-v-63944e01><span class="ax" data-v-63944e01>${ssrInterpolate(unref(t)("what_is.part1"))}</span><span class="plus" data-v-63944e01>+</span><span class="node" data-v-63944e01>${ssrInterpolate(unref(t)("what_is.part2"))}</span></h2><p class="story" data-v-63944e01><span class="def-line" data-v-63944e01><span class="ax" data-v-63944e01>${ssrInterpolate(unref(t)("what_is.defs.axon_term"))}</span><em data-v-63944e01>${ssrInterpolate(unref(t)("what_is.defs.axon"))}</em></span><span class="def-line" data-v-63944e01><span class="node" data-v-63944e01>${ssrInterpolate(unref(t)("what_is.defs.node_term"))}</span><em data-v-63944e01>${ssrInterpolate(unref(t)("what_is.defs.node"))}</em></span><span class="story-line" data-v-63944e01>${ssrInterpolate(unref(t)("what_is.rest"))}</span></p></div></div></section>`);
		};
	}
});
var _sfc_setup$4 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/WhatIsAxonode.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var WhatIsAxonode_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["__scopeId", "data-v-63944e01"]]);
// components/ContactSection.vue
var _sfc_main$1 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	const _component_font_awesome_icon = resolveComponent("font-awesome-icon");
	_push(`<section${ssrRenderAttrs(mergeProps({
		class: "contact-section",
		id: "contact"
	}, _attrs))} data-v-893f32b0><div class="container" data-v-893f32b0><div class="contact-content" data-v-893f32b0><p class="eyebrow" data-v-893f32b0>${ssrInterpolate(_ctx.$t("contact.header.eyebrow"))}</p><h2 class="title" data-v-893f32b0>${ssrInterpolate(_ctx.$t("contact.header.title"))} <span class="gradient-text" data-v-893f32b0>${ssrInterpolate(_ctx.$t("contact.header.gradient"))}</span></h2><p class="description" data-v-893f32b0>${ssrInterpolate(_ctx.$t("contact.header.description"))}</p><div class="contact-links" data-v-893f32b0><a href="mailto:contact@contact.axonode.org" class="link-item" data-v-893f32b0><div class="icon-box" data-v-893f32b0>`);
	_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["far", "envelope"] }, null, _parent));
	_push(`</div><span data-v-893f32b0>contact@axonode.org</span></a><a href="https://www.instagram.com/axonode_org/" class="link-item" data-v-893f32b0><div class="icon-box" data-v-893f32b0>`);
	_push(ssrRenderComponent(_component_font_awesome_icon, { icon: ["fab", "instagram"] }, null, _parent));
	_push(`</div><span data-v-893f32b0>DM Us</span></a></div></div></div></section>`);
}
var _sfc_setup$3 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ContactSection.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var ContactSection_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1], ["__scopeId", "data-v-893f32b0"]]), { __name: "ContactSection" });
// components/JoinUsSection.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_router_link = resolveComponent("router-link");
	_push(`<section${ssrRenderAttrs(mergeProps({
		class: "join-section",
		id: "join"
	}, _attrs))} data-v-137bfece><div class="container" data-v-137bfece><div class="join-card" data-v-137bfece><div class="glow glow-1" aria-hidden="true" data-v-137bfece></div><div class="glow glow-2" aria-hidden="true" data-v-137bfece></div><p class="eyebrow" data-v-137bfece>${ssrInterpolate(_ctx.$t("join_us.eyebrow"))}</p><h2 class="title" data-v-137bfece>${ssrInterpolate(_ctx.$t("join_us.title"))} <span class="gradient-text" data-v-137bfece>${ssrInterpolate(_ctx.$t("join_us.title_gradient"))}</span></h2><p class="description" data-v-137bfece>${ssrInterpolate(_ctx.$t("join_us.description"))}</p><div class="cta-container" data-v-137bfece>`);
	_push(ssrRenderComponent(_component_router_link, {
		to: "/join",
		class: "join-btn"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`${ssrInterpolate(_ctx.$t("join_us.button"))} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-137bfece${_scopeId}><path d="M5 12h14M12 5l7 7-7 7" data-v-137bfece${_scopeId}></path></svg>`);
			else return [createTextVNode(toDisplayString(_ctx.$t("join_us.button")) + " ", 1), (openBlock(), createBlock("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, [createVNode("path", { d: "M5 12h14M12 5l7 7-7 7" })]))];
		}),
		_: 1
	}, _parent));
	_push(`<p class="cta-note" data-v-137bfece>${ssrInterpolate(_ctx.$t("join_us.note"))}</p></div></div></div></section>`);
}
var _sfc_setup$2 = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/JoinUsSection.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var JoinUsSection_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-137bfece"]]), { __name: "JoinUsSection" });
// components/FaqSection.vue?vue&type=script&setup=true&lang.ts
var FaqSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FaqSection",
	__ssrInlineRender: true,
	setup(__props) {
		const items = [
			{
				q: "faq.items.q1",
				a: "faq.items.a1"
			},
			{
				q: "faq.items.q2",
				a: "faq.items.a2"
			},
			{
				q: "faq.items.q3",
				a: "faq.items.a3"
			},
			{
				q: "faq.items.q4",
				a: "faq.items.a4"
			},
			{
				q: "faq.items.q5",
				a: "faq.items.a5"
			},
			{
				q: "faq.items.q6",
				a: "faq.items.a6"
			}
		];
		const openIndex = ref(0);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({
				class: "faq-section",
				id: "faq"
			}, _attrs))} data-v-83c5da73><div class="container" data-v-83c5da73><p class="eyebrow" data-v-83c5da73>${ssrInterpolate(_ctx.$t("faq.eyebrow"))}</p><h2 class="title" data-v-83c5da73>${ssrInterpolate(_ctx.$t("faq.title"))} <span class="gradient-text" data-v-83c5da73>${ssrInterpolate(_ctx.$t("faq.title_gradient"))}</span></h2><p class="subtitle" data-v-83c5da73>${ssrInterpolate(_ctx.$t("faq.subtitle"))}</p><div class="faq-list" data-v-83c5da73><!--[-->`);
			ssrRenderList$2(items, (item, index) => {
				_push(`<div class="${ssrRenderClass([{ open: openIndex.value === index }, "faq-item"])}" data-v-83c5da73><button class="faq-question"${ssrRenderAttr("aria-expanded", openIndex.value === index)}${ssrRenderAttr("aria-controls", `faq-answer-${index}`)} data-v-83c5da73><span data-v-83c5da73>${ssrInterpolate(_ctx.$t(item.q))}</span><svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-v-83c5da73><path d="M6 9l6 6 6-6" data-v-83c5da73></path></svg></button><div${ssrRenderAttr("id", `faq-answer-${index}`)} class="faq-answer" role="region" data-v-83c5da73><div class="faq-answer-inner" data-v-83c5da73><p data-v-83c5da73>${ssrInterpolate(_ctx.$t(item.a))}</p></div></div></div>`);
			});
			_push(`<!--]--></div></div></section>`);
		};
	}
});
// components/FaqSection.vue
var _sfc_setup$1 = FaqSection_vue_vue_type_script_setup_true_lang_default.setup;
FaqSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FaqSection.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var FaqSection_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(FaqSection_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-83c5da73"]]), { __name: "FaqSection" });
// pages/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({
			title: "Axonode | Connecting Innovators",
			meta: [{
				name: "description",
				content: "Axonode; benzer fikirli yazılımcılar, tasarımcılar ve üreticileri projeler etrafında buluşturan bir topluluk."
			}, {
				property: "og:title",
				content: "Axonode | Connecting Innovators"
			}]
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "home-container" }, _attrs))} data-v-fe7f5e7e>`);
			_push(ssrRenderComponent(Hero_default, null, null, _parent));
			_push(ssrRenderComponent(WhatIsAxonode_default, null, null, _parent));
			_push(ssrRenderComponent(HDivider_default, null, null, _parent));
			_push(ssrRenderComponent(AboutDetails_default, null, null, _parent));
			_push(ssrRenderComponent(WhatWeDo_default, null, null, _parent));
			_push(ssrRenderComponent(JoinUsSection_default, null, null, _parent));
			_push(ssrRenderComponent(HDivider_default, null, null, _parent));
			_push(ssrRenderComponent(ContactSection_default, null, null, _parent));
			_push(ssrRenderComponent(FaqSection_default, null, null, _parent));
			_push(`</div>`);
		};
	}
});
// pages/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-fe7f5e7e"]]);

export { pages_default as default };
//# sourceMappingURL=pages-BXSUfydo.mjs.map
