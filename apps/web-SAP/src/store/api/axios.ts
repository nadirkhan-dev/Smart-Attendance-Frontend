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

api.interceptors.response.use(
	(res) => res,
	async (error) => {
		const originalRequest = error.config;
		const { refreshToken } = useAuthStore.getState();

		if (
			error.response?.status === 401 &&
			!originalRequest._retry &&
			refreshToken
		) {
			originalRequest._retry = true;

			try {
				const data = await authApi.refresh(refreshToken);

				useAuthStore.getState().setSession({
					user: data.user,
					accessToken: data.accessToken,
					refreshToken: data.refreshToken ?? null,
				});
				queryClient.setQueryData(AUTH_ME_QUERY_KEY, data.user);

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
