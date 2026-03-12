import axios from "axios";
import toast from "react-hot-toast";
import {
  clearAuthStorage,
  getStoredRefreshToken,
  getStoredToken,
  setStoredRefreshToken,
  setStoredToken,
} from "@/lib/auth-storage";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "",
});

const rawClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "",
});

apiClient.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

function parseAccessTokenFromResponse(data: any): string {
  return (
    data?.accessToken ||
    data?.token ||
    data?.jwt ||
    data?.data?.accessToken ||
    data?.data?.token ||
    data?.data?.jwt ||
    ""
  );
}

function parseRefreshTokenFromResponse(data: any): string {
  return data?.refreshToken || data?.data?.refreshToken || "";
}

async function refreshTokenIfPossible() {
  const refreshToken = getStoredRefreshToken();
  if (!refreshToken) return null;

  const refreshPath =
    import.meta.env.VITE_AUTH_REFRESH_PATH || "/api/auth/refresh";
  const { data } = await rawClient.post(refreshPath, { refreshToken });
  const nextAccessToken = parseAccessTokenFromResponse(data);
  if (!nextAccessToken) return null;

  setStoredToken(nextAccessToken);
  const nextRefreshToken = parseRefreshTokenFromResponse(data);
  if (nextRefreshToken) {
    setStoredRefreshToken(nextRefreshToken);
  }
  return nextAccessToken;
}

apiClient.interceptors.response.use(
  (response) => {
    const contentType = String(response.headers?.["content-type"] ?? "");
    const data = response.data;
    const looksLikeHtml =
      contentType.includes("text/html") ||
      (typeof data === "string" &&
        (data.toLowerCase().includes("<!doctype html") ||
          data.toLowerCase().includes("<html")));

    if (looksLikeHtml) {
      const error = new Error(
        "API request returned HTML (likely hitting the Vite dev server). Check VITE_API_BASE_URL or proxy config.",
      ) as Error & { response?: any };
      error.response = response;
      toast.error(
        "API error: backend not reached. Check VITE_API_BASE_URL or proxy.",
      );
      return Promise.reject(error);
    }

    return response;
  },
  async (error) => {
    const originalRequest = error.config ?? {};
    const status = error?.response?.status;
    const message = String(error?.response?.data?.message ?? "").toLowerCase();
    const isAuthFailure = status === 401 || message.includes("invalid token");
    const isLoginOrRefreshCall =
      String(originalRequest?.url ?? "").includes(
        import.meta.env.VITE_AUTH_LOGIN_PATH || "/api/auth/login",
      ) ||
      String(originalRequest?.url ?? "").includes(
        import.meta.env.VITE_AUTH_REFRESH_PATH || "/api/auth/refresh",
      );

    if (!isAuthFailure || originalRequest._retry || isLoginOrRefreshCall) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshTokenIfPossible().finally(() => {
          refreshPromise = null;
        });
      }

      const nextToken = await refreshPromise;
      if (!nextToken) {
        clearAuthStorage();
        window.dispatchEvent(new Event("auth:logout"));
        return Promise.reject(error);
      }

      originalRequest.headers = {
        ...(originalRequest.headers || {}),
        Authorization: `Bearer ${nextToken}`,
      };
      return apiClient(originalRequest);
    } catch (refreshError) {
      clearAuthStorage();
      window.dispatchEvent(new Event("auth:logout"));
      return Promise.reject(refreshError);
    }
  },
);
