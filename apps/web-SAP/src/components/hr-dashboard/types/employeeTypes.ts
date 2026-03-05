export type EmployeeStatus = "Checked In" | "Late" | "Remote" | "Absent";

export interface Employee {
	id: string;
	name: string;
	email: string;
	department: string;
	role: string;
	status?: "ACTIVE" | "INACTIVE";
	createdAt: string;
}
