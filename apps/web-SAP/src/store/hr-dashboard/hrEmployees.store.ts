import { create } from "zustand";
import { api } from "../api/axios";
import type { Employee } from "../../components/hr-dashboard/types/employeeTypes";

const mapUserToEmployee = (user: any): Employee => ({
	id: user.id,
	name: user.name ?? "Unknown",
	email: user.email ?? "—",
	department: user.department ?? "—",
	role: user.role ?? "—",
	status: user.status === "ACTIVE" ? "ACTIVE" : "INACTIVE",
});

export const useHrEmployeesStore = create<{
	employees: Employee[];
	loading: boolean;
	fetchEmployees: () => Promise<void>;
}>((set) => ({
	employees: [],
	loading: false,

	fetchEmployees: async () => {
		set({ loading: true });
		try {
			const res = await api.get("/api/users");
			const users = res.data?.data?.data ?? [];

			const mapped = Array.isArray(users) ? users.map(mapUserToEmployee) : [];

			set({ employees: mapped, loading: false });
		} catch (err) {
			console.error("Employees API error:", err);
			set({ employees: [], loading: false });
		}
	},
}));
