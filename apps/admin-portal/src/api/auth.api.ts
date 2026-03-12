import { apiClient } from "@/lib/api-client";
import type { AuthUser } from "@/lib/auth-storage";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResult {
  token: string;
  refreshToken?: string;
  user: AuthUser;
}

type LoginResponse = {
  success?: boolean;
  message?: string;
  token?: string;
  accessToken?: string;
  jwt?: string;
  refreshToken?: string;
  user?: Record<string, unknown>;
  data?: {
    token?: string;
    accessToken?: string;
    jwt?: string;
    refreshToken?: string;
    user?: Record<string, unknown>;
  };
};

function parseUser(raw: unknown): AuthUser {
  const user = (raw ?? {}) as Record<string, unknown>;
  return {
    id: (user.id ?? user._id ?? "") as string,
    name: (user.name ?? user.fullName ?? user.username ?? "") as string,
    email: (user.email ?? "") as string,
    role: (user.role ?? "") as string,
  };
}

function extractToken(payload: LoginResponse): string {
  return (
    payload.accessToken ||
    payload.token ||
    payload.jwt ||
    payload.data?.accessToken ||
    payload.data?.token ||
    payload.data?.jwt ||
    ""
  );
}

function extractUser(payload: LoginResponse): AuthUser {
  return parseUser(payload.user ?? payload.data?.user ?? {});
}

function extractRefreshToken(payload: LoginResponse): string {
  return payload.refreshToken || payload.data?.refreshToken || "";
}

export async function login(payload: LoginPayload): Promise<LoginResult> {
  const loginPath = import.meta.env.VITE_AUTH_LOGIN_PATH || "/api/auth/login";
  const { data } = await apiClient.post<LoginResponse>(loginPath, payload);

  const token = extractToken(data);
  if (!token) {
    throw new Error(data?.message || "Login succeeded but no token returned");
  }

  return {
    token,
    refreshToken: extractRefreshToken(data) || undefined,
    user: extractUser(data),
  };
}

export async function refreshAccessToken(refreshToken: string) {
  const refreshPath =
    import.meta.env.VITE_AUTH_REFRESH_PATH || "/api/auth/refresh";
  const { data } = await apiClient.post<LoginResponse>(refreshPath, {
    refreshToken,
  });

  const token = extractToken(data);
  if (!token) {
    throw new Error(
      data?.message || "Refresh succeeded but no access token returned",
    );
  }

  return {
    token,
    refreshToken: extractRefreshToken(data) || refreshToken,
  };
}
