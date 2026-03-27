import { useEffect, type FunctionComponent } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider } from "@tanstack/react-router";
import type { TanstackRouter } from "./main";
import { useAuthInit } from "./store/auth/useAuthInit";
import { useAuthStore } from "./store/auth/auth.store";
import { Toaster } from "react-hot-toast";
import GlobalLoader from "./components/common/Skeleton";
import { queryClient } from "./queryClient";

import { generateToken, setupForegroundListener } from "./firebase/firebase";
import { registerFcmToken } from "./store/notifications/fcm.api";
import { realtimeWebSocket } from "./services/realtimeWebSocket";
import { useNotificationStore } from "./store/notifications/notification.store";

type AppProps = { router: TanstackRouter };

const App: FunctionComponent<AppProps> = ({ router }) => {
	useAuthInit();
	const accessToken = useAuthStore((s) => s.accessToken);

	useEffect(() => {
		if (!accessToken) return;

		let cancelled = false;
		let cleanup: undefined | (() => void);

		async function initFCM() {
			const token = await generateToken();
			if (cancelled) return;

			if (token) {
				try {
					const key = "webSAP_fcmToken_v1";
					const existing = localStorage.getItem(key);
					if (existing !== token) {
						await registerFcmToken(token);
						localStorage.setItem(key, token);
					}
				} catch {
					// ignore
				}
			}

			cleanup = setupForegroundListener();
		}

		void initFCM();

		return () => {
			cancelled = true;
			cleanup?.();
		};
	}, [accessToken]);

	useEffect(() => {
		if (!accessToken) return;
		try {
			void useNotificationStore.getState().fetchAll();
		} catch {
			// ignore
		}
	}, [accessToken]);

	useEffect(() => {
		if (!accessToken) {
			realtimeWebSocket.disconnect();
			return;
		}

		realtimeWebSocket.connect(accessToken);
		return () => realtimeWebSocket.disconnect();
	}, [accessToken]);

	return (
		<QueryClientProvider client={queryClient}>
			<GlobalLoader />
			<Toaster />
			<RouterProvider router={router} />
			<ReactQueryDevtools initialIsOpen={false} position="bottom" />
		</QueryClientProvider>
	);
};

export default App;
