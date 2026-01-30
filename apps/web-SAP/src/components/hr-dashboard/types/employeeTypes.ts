export type EmployeeStatus = "Checked In" | "Late" | "Remote" | "Absent";

// components/hr-dashboard/types/employeeTypes.ts
export interface Employee {
	id: string;
	name: string;
	email: string;
	department: string;
	role: string;
	status: "ACTIVE" | "INACTIVE";
}
