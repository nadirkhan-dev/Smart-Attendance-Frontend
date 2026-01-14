import { useMutation } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { authApi } from "./auth.api";
import { useAuthStore } from "./auth.store";
import type { LoginRequest } from "./auth.type";
import { ApiError } from "../api/client";

function getRedirectPath(role?: string) {
  if (role === "USER") return "/employee-dashboard";
  return "/hr-dashboard";
}

export function useLoginMutation() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation({
    mutationFn: (body: LoginRequest) => authApi.login(body),

    onSuccess: (data) => {
      setSession({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? null,
      });

      router.history.push(getRedirectPath(data.user.role));
    },

    onError: (err) => {
      if (err instanceof ApiError) {
        console.error("Login failed:", err.status, err.body);
      } else {
        console.error("Login failed:", err);
      }
    },
  });
}

export function useRefreshMutation() {
  const { user, refreshToken, setSession, clearSession } = useAuthStore();

  return useMutation({
    mutationFn: () => {
      if (!refreshToken) throw new Error("No refresh token found");
      return authApi.refresh(refreshToken);
    },

    onSuccess: (data) => {
      if (!user || !refreshToken) return;

      setSession({
        user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? refreshToken,
      });
    },

    onError: (err) => {
      clearSession();
      if (err instanceof ApiError)
        console.error("Refresh failed:", err.status, err.body);
      else console.error("Refresh failed:", err);
    },
  });
}
