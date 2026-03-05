import { create } from "zustand";
import {
	markNotificationRead,
	markAllNotificationsRead,
} from "./notification.api";
import type { NotificationItem } from "./notification.types";
import { api } from "../api/axios";

interface NotificationState {
	items: NotificationItem[];
	unreadCount: number;
	loading: boolean;
	fetchAll: () => Promise<void>;
	markSingleRead: (id: string) => Promise<void>;
	markAllRead: () => Promise<void>;
}

export const useNotificationStore = create<NotificationState>((set) => ({
	items: [],
	unreadCount: 0,
	loading: false,

	fetchAll: async () => {
		set({ loading: true });
		try {
			const res = await api.get("/api/notifications");

			const rawList = res.data?.data?.data;
			const unread = res.data?.data?.unreadCount ?? 0;

			// ✅ Map each item to NotificationItem so TS knows the type
			const list: NotificationItem[] = Array.isArray(rawList)
				? rawList.map((n: any) => ({
						id: n.id,
						userId: n.userId,
						title: n.title,
						message: n.message,
						type: n.type,
						read: n.read,
						readAt: n.readAt,
						createdAt: n.createdAt,
					}))
				: [];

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
}));
