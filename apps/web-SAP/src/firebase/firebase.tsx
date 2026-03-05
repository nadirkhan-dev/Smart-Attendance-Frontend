import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import type { FCMPayload, FCMDataPayload } from "../types/fcm.ds";

const firebaseConfig = {
    apiKey: "AIzaSyAP_6YyJUYRmLIP0lxgpbrkE2QsuO7ujrg",
    authDomain: "checkpoint-ce2fb.firebaseapp.com",
    projectId: "checkpoint-ce2fb",
    storageBucket: "checkpoint-ce2fb.firebasestorage.app",
    messagingSenderId: "1012085665829",
    appId: "1:1012085665829:web:9682b6e9a69a5bb2050fcc",
    measurementId: "G-2PELSRT854"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export const generateToken = async (): Promise<string | null> => {
    const permission = await Notification.requestPermission();
    console.log(permission);

    if (permission !== "granted") return null;

    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');

    const token = await getToken(messaging, {
        vapidKey: "BElbJD2aex852cOyGEnILgNBCz9SIZ_Q65UC86M7A8ykxWVSH_2NiTEs8cbJbYH4auYHiXlJlu_pXgyAHQAOCj8",
        serviceWorkerRegistration: registration
    });

    console.log("FCM Token:", token);
    return token;
};

export const setupForegroundListener = () => {
    onMessage(messaging, (payload: FCMPayload) => {
        const data: FCMDataPayload | undefined = payload.data;
        const title = data?.title || payload.notification?.title || "Foreground Message";
        const body = data?.body || payload.notification?.body || "You have a new message";
        const icon = data?.icon || payload.notification?.image || "/favicon.ico";

        console.log("Foreground message:", payload);
        new Notification(title, { body, icon });
    });
};
