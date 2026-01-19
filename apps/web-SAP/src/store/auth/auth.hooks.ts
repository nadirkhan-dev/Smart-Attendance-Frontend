import { useMutation } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { authApi, ApiError } from "./auth.api";
import { useAuthStore } from "./auth.store";
import type { LoginRequest } from "./auth.type";

/* =========================
   HELPERS
========================= */
function isEmployeeRole(role?: string) {
  const r = (role ?? "").toUpperCase();
  return r === "EMPLOYEE" || r === "USER";
}

function getRedirectPath(role?: string) {
  return isEmployeeRole(role) ? "/employee-dashboard" : "/hr-dashboard";
}

/* =========================
   LOGIN MUTATION
========================= */
export function useLoginMutation() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation({
    mutationFn: (body: LoginRequest) => authApi.login(body),

    onSuccess: (data) => {
      setSession({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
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

/* =========================
   REFRESH MUTATION
========================= */
export function useRefreshMutation() {
  const { user, refreshToken, setSession, clearSession } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      if (!refreshToken) throw new Error("No refresh token available");
      return authApi.refresh(refreshToken);
    },

    onSuccess: (data) => {
      if (!user) return;
      setSession({
        user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? refreshToken,
      });
    },

    onError: () => {
      clearSession();
    },
  });
}

/* =========================
   LOGOUT MUTATION
========================= */
export function useLogoutMutation() {
  const router = useRouter();
  const clearSession = useAuthStore((s) => s.clearSession);

  return useMutation({
    mutationFn: () => authApi.logout(),

    onSettled: () => {
      clearSession();
      router.history.push("/login");
    },
  });
}


