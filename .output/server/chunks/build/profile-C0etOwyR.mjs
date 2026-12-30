import { _ as _plugin_vue_export_helper_default, a as useHead } from '../virtual/entry.mjs';
import { s as ssrRenderList$2 } from './render-list-CIvZfhUz.mjs';
import { u as useI18n } from './vue-i18n-ISINNRZ3.mjs';
import { u as useAuthStore } from './auth-SvMqTbHw.mjs';
import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { useRouter } from 'vue-router';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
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
import 'axios';

// pages/profile.vue?vue&type=script&setup=true&lang.ts
var profile_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "profile",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ title: "Profil | Axonode" });
		useRouter();
		const { t } = useI18n();
		const authStore = useAuthStore();
		const formatDate = (value) => {
			const date = new Date(value);
			return isNaN(date.getTime()) ? value : date.toLocaleDateString(void 0, {
				year: "numeric",
				month: "long",
				day: "numeric"
			});
		};
		const interestAreas = [
			"technology",
			"design",
			"business",
			"creative"
		];
		const interestSubLabel = (key) => {
			for (const area of interestAreas) {
				const path = `application_form.interest_areas.${area}.sub.${key}`;
				if (t(path) !== path) return t(path);
			}
			return key;
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "profile-page" }, _attrs))} data-v-ee8bd86e><div class="profile-wrapper" data-v-ee8bd86e>`);
			if (unref(authStore).user) {
				_push(`<div class="profile-container" data-v-ee8bd86e><aside class="sidebar" data-v-ee8bd86e><div class="avatar-block" data-v-ee8bd86e><div class="avatar" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.email?.[0]?.toUpperCase() ?? "?")}</div><p class="avatar-email" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.email)}</p><div class="user-meta" data-v-ee8bd86e><span class="status-pill" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.role === "admin" ? _ctx.$t("profile.account.role_admin") : _ctx.$t("profile.account.role_default"))}</span></div></div><div class="sidebar-footer" data-v-ee8bd86e><button class="sign-out-btn" data-v-ee8bd86e><span data-v-ee8bd86e>â†º</span> ${ssrInterpolate(_ctx.$t("profile.actions.sign_out"))}</button></div></aside><main class="content" data-v-ee8bd86e><section class="section" data-v-ee8bd86e><div class="section-header" data-v-ee8bd86e><h2 data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.account.title"))}</h2><p class="section-sub" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.account.subtitle"))}</p></div><div class="detail-card" data-v-ee8bd86e><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.account.id_label"))}</span><span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.id)}</span></div><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.account.username_label"))}</span><span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.username)}</span></div><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.account.email_label"))}</span><span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.email)}</span></div><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.account.role_label"))}</span><span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.role === "admin" ? _ctx.$t("profile.account.role_admin") : _ctx.$t("profile.account.role_default"))}</span></div><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.account.status_label"))}</span><span class="detail-value" data-v-ee8bd86e><span class="${ssrRenderClass([{ "status-inactive": !unref(authStore).user.is_active }, "status-pill"])}" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.is_active ? _ctx.$t("profile.account.status_active") : _ctx.$t("profile.account.status_inactive"))}</span></span></div><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.account.created_label"))}</span><span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(formatDate(unref(authStore).user.created_at))}</span></div></div></section><section class="section" data-v-ee8bd86e><div class="section-header" data-v-ee8bd86e><h2 data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.profile.title"))}</h2><p class="section-sub" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.profile.subtitle"))}</p></div>`);
				if (unref(authStore).user.profile) {
					_push(`<div class="detail-card" data-v-ee8bd86e><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.profile.fullname_label"))}</span><span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.profile.fullname)}</span></div><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.profile.english_label"))}</span><span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.profile.english_level ? _ctx.$t(`profile.profile.english_levels.${unref(authStore).user.profile.english_level}`) : _ctx.$t("profile.profile.not_provided"))}</span></div><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.profile.experience_label"))}</span><span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.profile.experience_level ? _ctx.$t(`profile.profile.experience_levels.${unref(authStore).user.profile.experience_level}`) : _ctx.$t("profile.profile.not_provided"))}</span></div><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.profile.main_interest_label"))}</span><span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(unref(authStore).user.profile.main_interest ? _ctx.$t(`application_form.interest_areas.${unref(authStore).user.profile.main_interest}.label`) : _ctx.$t("profile.profile.not_provided"))}</span></div><div class="detail-row" data-v-ee8bd86e><span class="detail-label" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.profile.sub_interest_label"))}</span>`);
					if (unref(authStore).user.profile.sub_interest?.length) {
						_push(`<span class="detail-value tag-list" data-v-ee8bd86e><!--[-->`);
						ssrRenderList$2(unref(authStore).user.profile.sub_interest, (interest) => {
							_push(`<span class="status-pill" data-v-ee8bd86e>${ssrInterpolate(interestSubLabel(interest))}</span>`);
						});
						_push(`<!--]--></span>`);
					} else _push(`<span class="detail-value" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.profile.not_provided"))}</span>`);
					_push(`</div></div>`);
				} else _push(`<p class="empty-profile" data-v-ee8bd86e>${ssrInterpolate(_ctx.$t("profile.profile.empty"))}</p>`);
				_push(`</section></main></div>`);
			} else _push(`<!---->`);
			_push(`</div></div>`);
		};
	}
});
// pages/profile.vue
var _sfc_setup = profile_vue_vue_type_script_setup_true_lang_default.setup;
profile_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/profile.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var profile_default = /*#__PURE__*/ _plugin_vue_export_helper_default(profile_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ee8bd86e"]]);

export { profile_default as default };
//# sourceMappingURL=profile-C0etOwyR.mjs.map
