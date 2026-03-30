import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../../queryClient";
import { AUTH_ME_QUERY_KEY } from "./auth.api";
import { authApi } from "./auth.api";
import { useAuthStore } from "./auth.store";
import type { AxiosError } from "axios";
import { useRouter } from "@tanstack/react-router";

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
				accessToken: data.accessToken,
			});
			queryClient.setQueryData(AUTH_ME_QUERY_KEY, data.user);
		},
		onError: (err: AxiosError<{ message?: string }>) => {
			console.error(
				"Refresh failed:",
				err.response?.data?.message ?? err.message
			);
		},
	});
}

/* ================= LOGOUT ================= */
export function useLogoutMutation() {
	const router = useRouter();
	return useMutation({
		mutationFn: async () => {
			// Don't block logout UX on a slow/stuck network call.
			// Fire-and-forget server logout, then immediately clear local session.
			void authApi.logout().catch(() => {});
			try {
				useAuthStore.getState().clearSession();
				queryClient.removeQueries({ queryKey: AUTH_ME_QUERY_KEY });
			} catch {
				// ignore
			}

			// Prefer SPA navigation to avoid full reload / route-mask quirks.
			try {
				await router.navigate({ to: "/login", replace: true });
			} catch {
				window.location.replace("/login");
			}
		},
	});
}
