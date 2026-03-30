import { useEffect } from "react";
import { queryClient } from "../../queryClient";
import { AUTH_ME_QUERY_KEY, AUTH_ME_STALE_TIME_MS, authApi } from "./auth.api";
import { useAuthStore } from "./auth.store";

const ME_SYNC_INTERVAL_MS = 2 * 60 * 1000;

export function useAuthInit() {
	useEffect(() => {
		const { refreshToken } = useAuthStore.getState();
		if (!refreshToken) return;

		let cancelled = false;

		const syncMe = async () => {
			const { user, setUser } = useAuthStore.getState();
			if (!user) return;

			try {
				const me = await queryClient.fetchQuery({
					queryKey: AUTH_ME_QUERY_KEY,
					queryFn: authApi.me,
					staleTime: AUTH_ME_STALE_TIME_MS,
				});
				if (cancelled) return;
				setUser({ ...user, ...me });
			} catch {
				// ignore
			}
		};

		void syncMe();

		const onFocus = () => void syncMe();
		const onVisibility = () => {
			if (document.visibilityState === "visible") void syncMe();
		};

		window.addEventListener("focus", onFocus);
		document.addEventListener("visibilitychange", onVisibility);

		const interval = window.setInterval(
			() => void syncMe(),
			ME_SYNC_INTERVAL_MS
		);

		return () => {
			cancelled = true;
			window.removeEventListener("focus", onFocus);
			document.removeEventListener("visibilitychange", onVisibility);
			window.clearInterval(interval);
		};
	}, []);
}
