importScripts(
	"https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js"
);
importScripts(
	"https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js"
);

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

messaging.onBackgroundMessage(function (payload) {
	const title = payload.data?.title || "Background Notification";
	const body = payload.data?.body || "You have a new message";
	const icon = payload.data?.icon || "/favicon.ico";

	self.registration.showNotification(title, { body, icon });
});
