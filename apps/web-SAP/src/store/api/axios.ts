import axios from "axios";
import { queryClient } from "../../queryClient";
import { AUTH_ME_QUERY_KEY } from "../auth/auth.api";
import { useAuthStore } from "../auth/auth.store";
import { authApi } from "../auth/auth.api";

const BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");
const NORMALIZED_BASE_URL = BASE_URL?.replace(/\/api$/i, "");

export const api = axios.create({
	baseURL: NORMALIZED_BASE_URL,
	withCredentials: true,
	headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
	const token = useAuthStore.getState().accessToken;
	if (token && config.headers) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

type RefreshResult = Awaited<ReturnType<typeof authApi.refresh>>;
let inFlightRefresh: Promise<RefreshResult> | null = null;

function isAuthEndpoint(url?: string) {
	// Don't attempt token refresh for auth endpoints (e.g. failed login).
	const u = url ?? "";
	return (
		u.includes("/api/auth/login") ||
		u.includes("/api/auth/logout") ||
		u.includes("/api/auth/refresh")
	);
}

api.interceptors.response.use(
	(res) => res,
	async (error) => {
		const originalRequest = error.config;
		const { refreshToken, user } = useAuthStore.getState();

		if (
			error.response?.status === 401 &&
			!originalRequest._retry &&
			!isAuthEndpoint(originalRequest?.url) &&
			refreshToken
		) {
			originalRequest._retry = true;

			try {
				// Single-flight refresh: if multiple requests 401 simultaneously (common after
				// tab inactivity), only refresh once to avoid invalidating rotated tokens.
				if (!inFlightRefresh) {
					inFlightRefresh = authApi
						.refresh(refreshToken)
						.finally(() => (inFlightRefresh = null));
				}

				const data = await inFlightRefresh;

				useAuthStore.getState().setSession({
					user: data.user ?? user ?? null,
					accessToken: data.accessToken,
					// Some backends only rotate access tokens on refresh and omit refreshToken.
					// Preserve the existing refreshToken in that case to avoid forcing logout later.
					refreshToken: data.refreshToken ?? refreshToken,
				});
				queryClient.setQueryData(AUTH_ME_QUERY_KEY, data.user);

				originalRequest.headers = originalRequest.headers ?? {};
				originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;

				return api(originalRequest);
			} catch {
				useAuthStore.getState().clearSession();
				window.location.href = "/login";
			}
		}

		return Promise.reject(error);
	}
);
