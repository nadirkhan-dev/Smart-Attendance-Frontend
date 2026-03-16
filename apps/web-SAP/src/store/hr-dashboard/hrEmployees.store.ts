import { create } from "zustand";
import { api } from "../api/axios";
import type { Employee } from "../../components/hr-dashboard/types/employeeTypes";

export type InvitePayload = {
	name: string;
	email: string;
	role?: string;
	department?: string;
	contact?: string;
	shiftId?: string;
	organizationId?: string;
};

const mapUserToEmployee = (user: any): Employee => ({
	id: user.id,
	name: user.name ?? "Unknown",
	email: user.email ?? "—",
	department: user.department ?? "—",
	role: user.role ?? "—",
	status: user.status === "ACTIVE" ? "ACTIVE" : "INACTIVE",
	createdAt: user.createdAt,
});

export const useHrEmployeesStore = create<{
	employees: Employee[];
	loading: boolean;

	fetchEmployees: () => Promise<void>;
	updateUser: (id: string, payload: Partial<Employee>) => Promise<void>;
	deleteUser: (id: string) => Promise<void>;
	updateUserRole: (id: string, role: string) => Promise<void>;
	inviteEmployee: (payload: InvitePayload) => Promise<void>;
}>((set, get) => ({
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

	updateUser: async (id, payload) => {
		await api.patch(`/api/users/${id}`, payload);
		await get().fetchEmployees();
	},

	deleteUser: async (id) => {
		await api.delete(`/api/users/${id}`);
		set({
			employees: get().employees.filter((e) => e.id !== id),
		});
	},

	updateUserRole: async (id, role) => {
		await api.put(`/api/users/${id}/role`, { role });
		await get().fetchEmployees();
	},

	// ✅ NEW INVITE API
	inviteEmployee: async (payload) => {
		try {
			const res = await api.post("/api/users/invite", payload);
			const invitedUser =
				res.data?.data?.data ?? res.data?.data ?? res.data?.user ?? null;

			if (invitedUser?.id) {
				const optimistic = mapUserToEmployee(invitedUser);
				set((s) => ({
					employees: [optimistic, ...s.employees],
				}));
			}

			// Refresh in background so UI doesn't wait for a second API call
			void get().fetchEmployees();
		} catch (err) {
			console.error("Invite employee error:", err);
			throw err;
		}
	},
}));
