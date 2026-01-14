import { apiFetch } from "../api/client";
import type {
  LoginRequest,
  LoginResponse,
  NormalizedLoginResponse,
} from "./auth.type";

export type RefreshResponse = {
  accessToken: string;
  refreshToken?: string | null;
};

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
  login: async (body: LoginRequest): Promise<NormalizedLoginResponse> => {
    const res = await apiFetch<LoginResponse>("/api/auth/login", {
      method: "POST",
      body,
    });
    return normalizeLoginResponse(res);
  },

  refresh: (refreshToken: string) =>
    apiFetch<RefreshResponse>("/api/auth/refresh", {
      method: "POST",
      body: { refreshToken },
    }),
};
