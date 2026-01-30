import { useMutation } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { authApi } from "./auth.api";
import { useAuthStore } from "./auth.store";
import type { AxiosError } from "axios";

/* ================= REFRESH ================= */
export function useRefreshMutation() {
  const { refreshToken, user, setSession } = useAuthStore();
  return useMutation({
    mutationFn: async () => {
      if (!refreshToken) throw new Error("No refresh token available");
      return authApi.refresh(refreshToken);
    },
    onSuccess: (data) => {
      if (!user) return;
      setSession({
        user,
        refreshToken: data.refreshToken ?? refreshToken,
        accessToken: data.accessToken ,
      });
    },
    onError: (err: AxiosError<{ message?: string }>) => {
      console.error("Refresh failed:", err.response?.data?.message ?? err.message);
    },
  });
}

/* ================= LOGOUT ================= */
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
