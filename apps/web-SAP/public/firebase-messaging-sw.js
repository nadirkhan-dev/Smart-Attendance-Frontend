importScripts(
	"https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js"
);
importScripts(
	"https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js"
);

// Activate updated worker ASAP.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
	event.waitUntil(self.clients.claim());
});

// Initialize Firebase
firebase.initializeApp({
	apiKey: "AIzaSyAP_6YyJUYRmLIP0lxgpbrkE2QsuO7ujrg",
	authDomain: "checkpoint-ce2fb.firebaseapp.com",
	projectId: "checkpoint-ce2fb",
	storageBucket: "checkpoint-ce2fb.firebasestorage.app",
	messagingSenderId: "1012085665829",
	appId: "1:1012085665829:web:9682b6e9a69a5bb2050fcc",
	measurementId: "G-2PELSRT854",
});

const messaging = firebase.messaging();

function broadcastToClients(message) {
	return self.clients
		.matchAll({ type: "window", includeUncontrolled: true })
		.then((clients) => {
			for (const client of clients) {
				client.postMessage(message);
			}
		});
}

messaging.onBackgroundMessage(function (payload) {
	const title = payload.data?.title || "Background Notification";
	const body = payload.data?.body || "You have a new message";
	const icon = payload.data?.icon || "/favicon.ico";

	self.registration.showNotification(title, { body, icon });

	// Notify open tabs to refresh in-app data (no polling needed).
	broadcastToClients({ type: "FCM_BACKGROUND_MESSAGE", payload });
});

self.addEventListener("push", function (event) {
	// Ensure tabs get notified even if FCM doesn't call onBackgroundMessage
	// (e.g. notification-only payloads).
	let payload = null;
	try {
		payload = event.data ? event.data.json() : null;
	} catch {
		payload = null;
	}

	const title =
		payload?.data?.title ||
		payload?.notification?.title ||
		"Background Notification";
	const body =
		payload?.data?.body ||
		payload?.notification?.body ||
		"You have a new message";
	const icon =
		payload?.data?.icon || payload?.notification?.image || "/favicon.ico";

	event.waitUntil(
		broadcastToClients({
			type: "PUSH_NOTIFICATION",
			title,
			body,
			icon,
		})
	);
});

self.addEventListener("notificationclick", function (event) {
	event.notification.close();

	event.waitUntil(
		self.clients
			.matchAll({ type: "window", includeUncontrolled: true })
			.then((clientsArr) => {
				for (const client of clientsArr) {
					if ("focus" in client) return client.focus();
				}
				if (self.clients.openWindow) return self.clients.openWindow("/");
			})
	);
});
