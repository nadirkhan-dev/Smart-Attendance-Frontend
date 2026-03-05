export interface NotificationApiItem {
	id: string;
	userId: string;
	title: string;
	message: string;
	type: string;
	read: boolean; // 👈 match backend
	readAt: string | null;
	createdAt: string;
}

export interface NotificationItem extends NotificationApiItem {}
