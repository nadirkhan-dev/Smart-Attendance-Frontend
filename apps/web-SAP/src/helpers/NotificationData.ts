export interface WebNotification {
	id: string;
	title: string;
	message: string;
	unread: boolean;
	role: "HR" | "EMPLOYEE";
	createdAt: string;
}

export const WEB_NOTIFICATIONS: WebNotification[] = [
	{
		id: "1",
		title: "New Employee Joined",
		message: "Ali Raza joined the IT department",
		unread: false,
		role: "HR",
		createdAt: "2026-02-01",
	},
	{
		id: "2",
		title: "Late Arrival",
		message: "Ahmed was late today",
		unread: false,
		role: "HR",
		createdAt: "2026-02-02",
	},
	{
		id: "3",
		title: "Leave Approved",
		message: "Your leave request was approved",
		unread: false,
		role: "EMPLOYEE",
		createdAt: "2026-02-02",
	},
	{
		id: "4",
		title: "WFH Request",
		message: "Your WFH request is pending",
		unread: false,
		role: "EMPLOYEE",
		createdAt: "2026-01-30",
	},
];
