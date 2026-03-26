import { create } from "zustand";
import { api } from "../api/axios";
import { useAuthStore } from "../auth/auth.store";
import type { Employee } from "../../components/hr-dashboard/types/employeeTypes";

type FetchEmployeesOptions = {
	force?: boolean;
	silent?: boolean;
};

const EMPLOYEES_STALE_MS = 5 * 60 * 1000;

export type InvitePayload = {
	name: string;
	email: string;
	role?: string;
	department?: string;
	contact?: string;
	shiftId?: string;
	organizationId?: string;
};

type ApiRecord = Record<string, unknown>;

function isRecord(value: unknown): value is ApiRecord {
	return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function unwrapItem(payload: unknown): unknown {
	if (!isRecord(payload)) return payload;
	const data1 = payload["data"];
	if (isRecord(data1)) {
		const data2 = data1["data"];
		if (isRecord(data2)) return data2["data"] ?? data2;
		return data2 ?? data1;
	}

	return payload;
}

function unwrapArray(payload: unknown): unknown[] {
	const item = unwrapItem(payload);
	if (Array.isArray(item)) return item;
	return Array.isArray(payload) ? payload : [];
}

function coerceString(value: unknown, fallback: string): string {
	if (typeof value === "string" && value.trim()) return value;
	if (typeof value === "number") return String(value);
	return fallback;
}

function mapUserToEmployee(input: unknown): Employee {
	const user = isRecord(input) ? input : ({} satisfies ApiRecord);
	const statusRaw = user["status"];
	const status =
		statusRaw === "ACTIVE" || statusRaw === "INACTIVE" ? statusRaw : "INACTIVE";

	return {
		id: coerceString(user["id"] ?? user["_id"] ?? user["userId"], ""),
		name: coerceString(user["name"], "Unknown"),
		email: coerceString(user["email"], "—"),
		department: coerceString(user["department"], "—"),
		role: coerceString(user["role"], "—"),
		status,
		createdAt: coerceString(user["createdAt"], ""),
	};
}

export const useHrEmployeesStore = create<{
	employees: Employee[];
	loading: boolean;
	lastFetchedEmployeesAt: number | null;

	fetchEmployees: (options?: FetchEmployeesOptions) => Promise<void>;
	updateUser: (id: string, payload: Partial<Employee>) => Promise<void>;
	deleteUser: (id: string) => Promise<void>;
	updateUserRole: (id: string, role: string) => Promise<void>;
	inviteEmployee: (payload: InvitePayload) => Promise<void>;
}>((set, get) => ({
	employees: [],
	loading: true,
	lastFetchedEmployeesAt: null,

	fetchEmployees: async (options) => {
		const { force = false, silent = false } = options ?? {};
		const lastFetchedEmployeesAt = get().lastFetchedEmployeesAt;
		if (
			!force &&
			lastFetchedEmployeesAt !== null &&
			Date.now() - lastFetchedEmployeesAt < EMPLOYEES_STALE_MS
		) {
			return;
		}

		if (!silent && get().employees.length === 0) set({ loading: true });
		try {
			const response = await api.get<unknown>("/api/users");
			const users = unwrapArray(response.data);
			const mapped = users.map(mapUserToEmployee);
			set({
				employees: mapped,
				loading: false,
				lastFetchedEmployeesAt: Date.now(),
			});
		} catch (error) {
			console.error("Employees API error:", error);
			set({
				employees: [],
				loading: false,
				lastFetchedEmployeesAt: Date.now(),
			});
		}
	},

	updateUser: async (id, payload) => {
		const previousEmployees = get().employees;
		const targetEmployee = previousEmployees.find(
			(employee) => String(employee.id) === String(id)
		);

		// Optimistic UI update for employee lists
		set({
			employees: previousEmployees.map((employee) =>
				String(employee.id) === String(id)
					? { ...employee, ...payload }
					: employee
			),
		});

		// If this is the logged-in user, update the header immediately.
		const auth = useAuthStore.getState();
		const currentUser = auth.user;
		const isSelf =
			currentUser &&
			(String(currentUser.id) === String(id) ||
				(targetEmployee?.email &&
					currentUser.email &&
					String(targetEmployee.email).toLowerCase() ===
						String(currentUser.email).toLowerCase()));

		if (isSelf && payload.name && currentUser) {
			auth.setUser({ ...currentUser, name: payload.name });
		}

		try {
			await api.patch(`/api/users/${id}`, payload);
			// Refresh in background so UI doesn't wait for another API call.
			void get().fetchEmployees({ force: true, silent: true });
		} catch (error) {
			// Rollback optimistic update on error
			set({ employees: previousEmployees });
			throw error;
		}
	},

	deleteUser: async (id) => {
		await api.delete(`/api/users/${id}`);
		set({
			employees: get().employees.filter((employee) => employee.id !== id),
		});
	},

	updateUserRole: async (id, role) => {
		await api.put(`/api/users/${id}/role`, { role });
		await get().fetchEmployees({ force: true, silent: true });
	},

	// ✅ NEW INVITE API
	inviteEmployee: async (payload) => {
		try {
			const response = await api.post<unknown>("/api/users/invite", payload);
			const invitedUser = unwrapItem(response.data);
			const invitedUserRecord = isRecord(invitedUser) ? invitedUser : null;
			const invitedUserId = invitedUserRecord
				? (invitedUserRecord["id"] ??
					invitedUserRecord["_id"] ??
					invitedUserRecord["userId"])
				: null;
			const invitedUserIdString =
				invitedUserId === null ? "" : coerceString(invitedUserId, "");

			// If the invite endpoint doesn't persist shift assignment, attempt to set it explicitly.
			if (payload.shiftId && invitedUserIdString) {
				try {
					await api.patch(`/api/users/${invitedUserIdString}`, {
						shiftId: payload.shiftId,
					});
				} catch (error) {
					console.error("Assign shift after invite failed:", error);
				}
			}

			if (invitedUserIdString) {
				const optimistic = mapUserToEmployee(invitedUser);
				set((state) => ({
					employees: [optimistic, ...state.employees],
				}));
			}

			// Refresh in background so UI doesn't wait for a second API call
			void get().fetchEmployees({ force: true, silent: true });
		} catch (error) {
			console.error("Invite employee error:", error);
			throw error;
		}
	},
}));
