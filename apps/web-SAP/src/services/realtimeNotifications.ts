import toast from "react-hot-toast";
import { queryClient } from "../queryClient";
import { useNotificationStore } from "../store/notifications/notification.store";

type NotificationLike = {
	title?: string;
	body?: string;
};

export function handleRealtimeNotification(input: NotificationLike) {
	const title = input.title?.trim() || "New notification";
	const body = input.body?.trim() || "You have a new update";

	try {
		toast(`${title}: ${body}`, { duration: 5000 });
	} catch {
		// ignore
	}

	try {
		queryClient.invalidateQueries({ queryKey: ["hr-requests"] });
		queryClient.invalidateQueries({ queryKey: ["shift-requests"] });
	} catch {
		// ignore
	}

	try {
		void useNotificationStore.getState().fetchAll();
	} catch {
		// ignore
	}
}
