import toast from "react-hot-toast";
import { queryClient } from "../queryClient";
import { useNotificationStore } from "../store/notifications/notification.store";

type NotificationLike = {
	title?: string;
	body?: string;
};

const REALTIME_QUERY_KEYS = [
	["hr-requests"],
	["shift-requests"],
	["wfh", "me"],
	["profile-me"],
	["attendance-status"],
	["mobile-home-stats"],
	["history"],
	["attendance-calendar"],
] as const;

export function handleRealtimeNotification(input: NotificationLike) {
	const title = input.title?.trim() || "New notification";
	const body = input.body?.trim() || "You have a new update";

	try {
		toast(`${title}: ${body}`, { duration: 5000 });
	} catch {
		// ignore
	}

	try {
		for (const queryKey of REALTIME_QUERY_KEYS) {
			void queryClient.invalidateQueries({ queryKey: [...queryKey] });
			void queryClient.refetchQueries({
				queryKey: [...queryKey],
				type: "active",
			});
		}
	} catch {
		// ignore
	}

	try {
		void useNotificationStore.getState().fetchAll();
	} catch {
		// ignore
	}
}
