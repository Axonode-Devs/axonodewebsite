import { addAPIProvider, _api, setCustomIconsLoader, getIcon, loadIcon as loadIcon$1 } from './iconify-BlYLHi2P.mjs';
import { a0 as applyIconifyConfig } from '../virtual/entry.mjs';

// node_modules/.pnpm/@nuxt+icon@2.6.2_@nuxt+sche_0ee1e749939ff76df91e82bd65cdef79/node_modules/@nuxt/icon/dist/runtime/components/shared.js
function setupIconify() {
	applyIconifyConfig({
		addAPIProvider,
		_api,
		setCustomIconsLoader
	});
}
async function loadIcon(name, timeout) {
	if (!name) return null;
	setupIconify();
	const _icon = getIcon(name);
	if (_icon) return _icon;
	let timeoutWarn;
	const load = loadIcon$1(name).catch(() => {
		console.warn(`[Icon] failed to load icon \`${name}\``);
		return null;
	});
	if (timeout > 0) await Promise.race([load, new Promise((resolve) => {
		timeoutWarn = setTimeout(() => {
			console.warn(`[Icon] loading icon \`${name}\` timed out after ${timeout}ms`);
			resolve();
		}, timeout);
	})]).finally(() => clearTimeout(timeoutWarn));
	else await load;
	return getIcon(name);
}

export { loadIcon as l, setupIconify as s };
//# sourceMappingURL=shared-C4JslYPi.mjs.map
