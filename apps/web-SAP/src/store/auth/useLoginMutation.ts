import { useMutation } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { queryClient } from "../../queryClient";
import { AUTH_ME_QUERY_KEY, authApi } from "./auth.api";
import { useAuthStore } from "./auth.store";
import type { LoginRequest, NormalizedLoginResponse } from "./auth.type";
import type { AxiosError } from "axios";

function isEmployeeRole(role?: string) {
	const r = (role ?? "").toUpperCase();
	return r === "EMPLOYEE" || r === "USER";
}

function isSuperAdminRole(role?: string) {
	const r = (role ?? "").toUpperCase();
	return r === "SUPER_ADMIN" || r === "SUPERADMIN";
}

function getSuperAdminPortalUrl() {
	return import.meta.env.VITE_SUPER_ADMIN_PORTAL_URL?.trim();
}

function getRedirectPath(role?: string) {
	return isEmployeeRole(role) ? "/employee-dashboard" : "/hr-dashboard";
}

export function useLoginMutation() {
	const router = useRouter();
	const setSession = useAuthStore((s) => s.setSession);

	return useMutation<
		NormalizedLoginResponse,
		AxiosError<{ message: string }>,
		LoginRequest
	>({
		mutationFn: authApi.login,

		onSuccess: (data) => {
			setSession({
				user: data.user,
				refreshToken: data.refreshToken ?? null,
				accessToken: data.accessToken,
			});

			document.cookie = `token=${data.accessToken}; path=/;`;
			queryClient.setQueryData(AUTH_ME_QUERY_KEY, data.user);

			const superAdminPortalUrl = getSuperAdminPortalUrl();
			if (isSuperAdminRole(data.user.role) && superAdminPortalUrl) {
				window.location.assign(superAdminPortalUrl);
				return;
			}

			router.history.push(getRedirectPath(data.user.role));
		},

		onError: (err) => {
			console.error(
				"Login failed:",
				err.response?.status,
				err.response?.data?.message ?? err.message
			);
		},
	});
}
