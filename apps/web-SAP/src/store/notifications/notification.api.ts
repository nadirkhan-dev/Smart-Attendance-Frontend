import { api } from "../api/axios";

export const fetchNotifications = async () => {
	const res = await api.get("/api/notifications");
	const list = res.data?.data?.data;
	return Array.isArray(list) ? list : [];
};

export const markNotificationRead = async (id: string) => {
	await api.put(`/api/notifications/${id}/read`);
};

export const markAllNotificationsRead = async () => {
	await api.put("/api/notifications/read-all");
};
