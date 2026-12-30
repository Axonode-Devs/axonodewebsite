import { f as useNuxtApp, g as useAppConfig, a1 as useAsyncData } from '../virtual/entry.mjs';
import { Icon } from './iconify-BlYLHi2P.mjs';
import { s as setupIconify, l as loadIcon } from './shared-C4JslYPi.mjs';
import { r as useResolvedName, n as resolveCustomizeFn } from './components-l2dONGOV.mjs';
import { defineComponent, onServerPrefetch, h } from 'vue';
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
import 'vue/server-renderer';

// node_modules/.pnpm/@nuxt+icon@2.6.2_@nuxt+sche_0ee1e749939ff76df91e82bd65cdef79/node_modules/@nuxt/icon/dist/runtime/components/svg.js
var NuxtIconSvg = /* @__PURE__ */ defineComponent({
	name: "NuxtIconSvg",
	props: {
		name: {
			type: String,
			required: true
		},
		customize: {
			type: [
				Function,
				Boolean,
				null
			],
			default: null,
			required: false
		}
	},
	setup(props, { slots }) {
		setupIconify();
		useNuxtApp();
		const options = useAppConfig().icon;
		const name = useResolvedName(() => props.name);
		const storeKey = "i-" + name.value;
		if (name.value) onServerPrefetch(async () => {
			await useAsyncData(storeKey, async () => await loadIcon(name.value, options.fetchTimeout), { deep: false });
		});
		return () => h(Icon, {
			icon: name.value,
			ssr: true,
			customise: resolveCustomizeFn(props.customize, options.customize)
		}, slots);
	}
});

export { NuxtIconSvg };
//# sourceMappingURL=svg-CgVWsmce.mjs.map
