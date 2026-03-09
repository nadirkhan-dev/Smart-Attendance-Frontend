// TypeScript IntelliSense for VITE_ .env variables.
// VITE_ prefixed variables are exposed to the client while non-VITE_ variables aren't
// https://vitejs.dev/guide/env-and-mode.html

/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_APP_TITLE: string;
	readonly VITE_SUPER_ADMIN_PORTAL_URL?: string;
	readonly VITE_SET_PASSWORD_ENDPOINT?: string;
	// more env variables...
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
