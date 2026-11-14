import { e as __exportAll, f as __reExport, g as useNuxtApp } from '../virtual/entry.mjs';
import axios from 'axios';
import { ref, computed } from 'vue';
import * as import_F__Business_Websites_axonode_axonodewebsite_node_modules__pnpm_pinia_3_0_4_typescript_6_0_3_vue_3_5_39_typescript_6_0_3__node_modules_pinia_dist_pinia_prod_cjs from 'pinia';

// api/error.ts
var ApiError = class extends Error {
	code;
	status;
	details;
	constructor(code, message, status, details = []) {
		super(message);
		this.name = "ApiError";
		this.code = code;
		this.status = status;
		this.details = details;
	}
};
// api/client.ts
var accessToken = null;
function setAccessToken(token) {
	accessToken = token;
}
function clearAccessToken() {
	accessToken = null;
}
var apiClient = axios.create({
	baseURL: "/api/v1",
	headers: { "Content-Type": "application/json" },
	withCredentials: true
});
apiClient.interceptors.request.use((config) => {
	const token = accessToken;
	const isRefreshRequest = config.url?.includes("/auth/tokens");
	if (token && !isRefreshRequest) config.headers.Authorization = `Bearer ${token}`;
	return config;
});
var isRefreshing = false;
var failedQueue = [];
var processQueue = (error, token = null) => {
	failedQueue.forEach((p) => error ? p.reject(error) : p.resolve(token));
	failedQueue = [];
};
apiClient.interceptors.response.use((response) => response, async (error) => {
	const original = error.config;
	if (!original) return Promise.reject(_normalizeError(error));
	const is401 = error.response?.status === 401;
	const isAuthRequest = original.url?.includes("/sessions") || original.url?.includes("/tokens");
	if (!is401 || isAuthRequest || original._retry) return Promise.reject(_normalizeError(error));
	if (isRefreshing) return new Promise((resolve, reject) => {
		failedQueue.push({
			resolve,
			reject
		});
	}).then((token) => {
		original.headers.Authorization = `Bearer ${token}`;
		return apiClient(original);
	}).catch((err) => Promise.reject(err));
	original._retry = true;
	isRefreshing = true;
	try {
		const { data } = await apiClient.post("/auth/tokens", {});
		const newToken = data.data.access_token;
		setAccessToken(newToken);
		processQueue(null, newToken);
		original.headers.Authorization = `Bearer ${newToken}`;
		return apiClient(original);
	} catch (refreshError) {
		processQueue(refreshError, null);
		clearAccessToken();
		return Promise.reject(_normalizeError(refreshError));
	} finally {
		isRefreshing = false;
	}
});
var _normalizeError = (err) => {
	if (err instanceof ApiError) return err;
	const axiosErr = err;
	const response = axiosErr.response;
	const data = (response?.data)?.error;
	return new ApiError(data?.code || "UNKNOWN_ERROR", data?.message || axiosErr.message || "An unexpected error occurred.", response?.status || 500, data?.details || []);
};

// node_modules/.pnpm/@pinia+nuxt@1.0.3_@nuxt+sch_026de9878009aa0887405701d1b7dfcd/node_modules/@pinia/nuxt/dist/runtime/composables.js
var composables_exports = /* @__PURE__ */ __exportAll({ usePinia: () => usePinia });
__reExport(composables_exports, import_F__Business_Websites_axonode_axonodewebsite_node_modules__pnpm_pinia_3_0_4_typescript_6_0_3_vue_3_5_39_typescript_6_0_3__node_modules_pinia_dist_pinia_prod_cjs);
var usePinia = () => useNuxtApp().$pinia;
// api/authService.ts
var authService = {
	async signIn(email, password) {
		const { data } = await apiClient.post("/auth/sessions", {
			email,
			password
		});
		const session = data.data;
		setAccessToken(session.access_token);
		return session;
	},
	async activateAccount(setupToken, username, newPassword) {
		const { data } = await apiClient.post("/auth/credentials", {
			username,
			password: newPassword
		}, { headers: { Authorization: `Bearer ${setupToken}` } });
		const session = data.data;
		setAccessToken(session.access_token);
		return session.user;
	},
	async signOut() {
		try {
			await apiClient.post("/auth/logout");
		} catch (err) {
			console.warn("[auth] logout request failed:", err?.message || err);
			throw err;
		}
		clearAccessToken();
	},
	async isSessionAlive() {
		try {
			await apiClient.post("/auth/tokens");
			return true;
		} catch {
			return false;
		}
	},
	async fetchSession() {
		let refreshRes;
		try {
			refreshRes = await apiClient.post("/auth/tokens");
		} catch (err) {
			if (err?.response?.status === 401) {
				clearAccessToken();
				return null;
			}
			throw err;
		}
		const accessToken = refreshRes.data.data.access_token;
		setAccessToken(accessToken);
		return (await apiClient.get("/auth/me")).data.data.user;
	}
};
// stores/auth.ts
var useAuthStore = (0, composables_exports.defineStore)("auth", () => {
	const user = ref(null);
	let initPromise = null;
	const isAuthenticated = computed(() => !!user.value);
	const isAdmin = computed(() => user.value?.role === "admin");
	const sessionStuck = ref(false);
	async function login(email, password) {
		const data = await authService.signIn(email, password);
		user.value = data.user;
		sessionStuck.value = false;
		return data.user;
	}
	async function logout() {
		try {
			await authService.signOut();
		} finally {
			user.value = null;
			initPromise = null;
		}
		sessionStuck.value = await authService.isSessionAlive();
	}
	function init() {
		if (!initPromise) initPromise = authService.fetchSession().then((u) => {
			if (u) user.value = u;
		}).catch((err) => {
			console.warn("[auth] session init failed:", err?.message || err);
			initPromise = null;
		});
		return initPromise;
	}
	return {
		user,
		isAuthenticated,
		isAdmin,
		sessionStuck,
		login,
		logout,
		init
	};
});

export { useAuthStore as u };
//# sourceMappingURL=auth-DEhWmAm9.mjs.map
