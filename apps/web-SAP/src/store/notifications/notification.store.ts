import { create } from "zustand";
import {
	markNotificationRead,
	markAllNotificationsRead,
} from "./notification.api";
import type { NotificationItem } from "./notification.types";
import { api } from "../api/axios";

type AnyRecord = Record<string, unknown>;

function isRecord(value: unknown): value is AnyRecord {
	return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function unwrapArray(payload: unknown): unknown[] {
	if (Array.isArray(payload)) return payload;
	if (!isRecord(payload)) return [];

	const data1 = payload["data"];
	if (Array.isArray(data1)) return data1;
	if (isRecord(data1)) {
		const data2 = data1["data"];
		if (Array.isArray(data2)) return data2;
		if (isRecord(data2)) {
			const data3 = data2["data"];
			if (Array.isArray(data3)) return data3;
		}
	}

	const items = payload["items"];
	if (Array.isArray(items)) return items;

	return [];
}

function coerceString(value: unknown, fallback = ""): string {
	if (typeof value === "string") return value;
	if (typeof value === "number") return String(value);
	return fallback;
}

interface NotificationState {
	items: NotificationItem[];
	unreadCount: number;
	loading: boolean;
	fetchAll: () => Promise<void>;
	markSingleRead: (id: string) => Promise<void>;
	markAllRead: () => Promise<void>;
	clearAll: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
	items: [],
	unreadCount: 0,
	loading: false,

	fetchAll: async () => {
		set({ loading: true });
		try {
			const res = await api.get("/api/notifications");

			const raw = res.data as any;
			const rawList = unwrapArray(raw);
			const unreadFromPayload =
				(raw?.data?.unreadCount as number | undefined) ??
				(raw?.unreadCount as number | undefined) ??
				undefined;

			const list: NotificationItem[] = rawList.map((n: any) => ({
				id: coerceString(n?.id ?? n?._id ?? n?.notificationId, ""),
				userId: coerceString(n?.userId ?? n?.user_id, ""),
				title: coerceString(n?.title ?? n?.heading, "Notification"),
				message: coerceString(n?.message ?? n?.body ?? n?.text, ""),
				type: coerceString(n?.type ?? n?.category, "info"),
				read: Boolean(n?.read ?? n?.isRead ?? n?.seen ?? false),
				readAt: (n?.readAt ?? n?.read_at ?? null) as any,
				createdAt: coerceString(n?.createdAt ?? n?.created_at, ""),
			}));

			const unreadComputed = list.filter((n) => !n.read).length;
			const unread =
				typeof unreadFromPayload === "number"
					? unreadFromPayload
					: unreadComputed;

			set({
				items: list,
				unreadCount: unread,
				loading: false,
			});
		} catch (e) {
			console.error("Notifications error", e);
			set({ loading: false });
		}
	},

	markSingleRead: async (id) => {
		set((s) => ({
			items: s.items.map((n) => (n.id === id ? { ...n, read: true } : n)),
			unreadCount: Math.max(0, s.unreadCount - 1),
		}));

		await markNotificationRead(id);
	},

	markAllRead: async () => {
		set((s) => ({
			items: s.items.map((n) => ({ ...n, read: true })),
			unreadCount: 0,
		}));

		await markAllNotificationsRead();
	},

	clearAll: () => {
		set({
			items: [],
			unreadCount: 0,
		});
	},
}));
