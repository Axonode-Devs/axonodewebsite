import { d as defineNuxtRouteMiddleware, n as navigateTo } from '../virtual/entry.mjs';
import { u as useAuthStore } from './auth-DEhWmAm9.mjs';
import 'vue';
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
import 'node:module';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:net';
import 'pinia';
import 'vue/server-renderer';
import 'axios';

// middleware/auth.ts
var auth_default = defineNuxtRouteMiddleware(() => {
	if (!useAuthStore().isAuthenticated) return navigateTo("/login");
});

export { auth_default as default };
//# sourceMappingURL=auth-CFB9ub1o.mjs.map
