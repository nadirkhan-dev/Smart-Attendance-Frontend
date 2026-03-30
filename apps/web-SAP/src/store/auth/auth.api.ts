import { api } from "../api/axios";
import { refreshApi } from "../api/refresh";
import type {
	LoginRequest,
	LoginResponse,
	NormalizedLoginResponse,
	LogoutResponse,
	MeResponse,
} from "./auth.type";

export const AUTH_ME_QUERY_KEY = ["auth", "me"] as const;
export const AUTH_ME_STALE_TIME_MS = 1000 * 60 * 5;

function normalizeLoginResponse(res: LoginResponse): NormalizedLoginResponse {
	if ("user" in res) {
		return {
			user: res.user,
			accessToken: res.accessToken,
			refreshToken: res.refreshToken ?? null,
		};
	}
	return {
		user: res.data.user,
		accessToken: res.data.accessToken,
		refreshToken: res.data.refreshToken ?? null,
	};
}

export const authApi = {
	/* LOGIN */
	login: async (body: LoginRequest): Promise<NormalizedLoginResponse> => {
		const res = await api.post<LoginResponse>("/api/auth/login", body);
		return normalizeLoginResponse(res.data);
	},

	/* REFRESH */
	refresh: async (refreshToken: string) => {
		const res = await refreshApi.post("/api/auth/refresh", { refreshToken });
		return {
			accessToken: res.data.data.accessToken,
			refreshToken: res.data.data.refreshToken ?? null,
			user: res.data.data.user,
		};
	},

	/* LOGOUT */
	logout: async (): Promise<LogoutResponse> => {
		const res = await api.post<LogoutResponse>("/api/auth/logout");
		return res.data;
	},
	/* ME */
	me: async (): Promise<MeResponse> => {
		const res = await api.get<MeResponse>("/api/users/me");
		return res.data;
	},
};
