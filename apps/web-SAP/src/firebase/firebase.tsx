import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import type { FCMPayload, FCMDataPayload } from "../types/fcm.ds";
import { handleRealtimeNotification } from "../services/realtimeNotifications";

const firebaseConfig = {
	apiKey:
		import.meta.env.VITE_FIREBASE_API_KEY ??
		"AIzaSyAP_6YyJUYRmLIP0lxgpbrkE2QsuO7ujrg",
	authDomain:
		import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ??
		"checkpoint-ce2fb.firebaseapp.com",
	projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? "checkpoint-ce2fb",
	storageBucket:
		import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ??
		"checkpoint-ce2fb.firebasestorage.app",
	messagingSenderId:
		import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "1012085665829",
	appId:
		import.meta.env.VITE_FIREBASE_APP_ID ??
		"1:1012085665829:web:9682b6e9a69a5bb2050fcc",
	measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID ?? "G-2PELSRT854",
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export const generateToken = async (): Promise<string | null> => {
	if (typeof Notification === "undefined") return null;

	let permission = Notification.permission;
	if (permission === "default") {
		permission = await Notification.requestPermission();
	}

	if (permission !== "granted") return null;

	const registration = await navigator.serviceWorker.register(
		"/firebase-messaging-sw.js"
	);

	const token = await getToken(messaging, {
		vapidKey:
			import.meta.env.VITE_FIREBASE_VAPID_KEY ??
			"BElbJD2aex852cOyGEnILgNBCz9SIZ_Q65UC86M7A8ykxWVSH_2NiTEs8cbJbYH4auYHiXlJlu_pXgyAHQAOCj8",
		serviceWorkerRegistration: registration,
	});
	return token;
};

export const setupForegroundListener = () => {
	const handleIncoming = (payload: FCMPayload) => {
		const data: FCMDataPayload | undefined = payload.data;
		const title =
			data?.title || payload.notification?.title || "New notification";
		const body =
			data?.body || payload.notification?.body || "You have a new message";
		const icon = data?.icon || payload.notification?.image || "/favicon.ico";

		console.log("FCM message:", payload);

		handleRealtimeNotification({ title, body });

		try {
			if (
				typeof Notification !== "undefined" &&
				Notification.permission === "granted"
			) {
				new Notification(title, { body, icon });
			}
		} catch {
			// ignore
		}

		// (In-app refresh/toast handled via handleRealtimeNotification)
	};

	const unsubscribe = onMessage(messaging, handleIncoming);

	const onSwMessage = (event: MessageEvent) => {
		const data = (event as any)?.data;
		if (!data) return;

		if (data.type === "FCM_BACKGROUND_MESSAGE") {
			handleIncoming(data.payload as FCMPayload);
			return;
		}

		if (data.type === "PUSH_NOTIFICATION") {
			handleRealtimeNotification({
				title: data.title,
				body: data.body,
			});
			return;
		}
	};

	try {
		navigator.serviceWorker?.addEventListener("message", onSwMessage);
	} catch {
		// ignore
	}

	return () => {
		try {
			unsubscribe();
		} catch {
			// ignore
		}

		try {
			navigator.serviceWorker?.removeEventListener("message", onSwMessage);
		} catch {
			// ignore
		}
	};
};
