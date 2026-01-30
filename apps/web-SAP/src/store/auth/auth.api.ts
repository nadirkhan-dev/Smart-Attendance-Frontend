import { api } from "../api/axios";
import { refreshApi } from "../api/refresh";
import type {
  LoginRequest,
  LoginResponse,
  NormalizedLoginResponse,
  LogoutResponse,
  MeResponse,
} from "./auth.type";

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

/* Auth API */
export const authApi = {
  login: async (body: LoginRequest): Promise<NormalizedLoginResponse> => {
    const res = await api.post<LoginResponse>("/api/auth/login", body);
    return normalizeLoginResponse(res.data);
  },

 refresh: async (refreshToken: string) => {
  const res = await refreshApi.post("/api/auth/refresh", { refreshToken });

  return {
    accessToken: res.data.data.accessToken,
    refreshToken: res.data.data.refreshToken ?? null,
    user: res.data.data.user,
  };
},

  logout: async (): Promise<LogoutResponse> => {
    const res = await api.post<LogoutResponse>("/api/auth/logout");
    return res.data;
  },

  me: async (): Promise<MeResponse> => {
    const res = await api.get<MeResponse>("/api/auth/me");
    return res.data;
  },
};
