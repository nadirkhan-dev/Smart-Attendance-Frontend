import { AxiosError } from "axios";
import { api } from "../../api/axios";

export type CreateShiftRequestBody = {
	requestedShiftId: string;
	reason: string;
	effectiveDate: string;
};

function handleError(err: unknown): never {
	if ((err as AxiosError)?.isAxiosError) {
		const error = err as AxiosError<{ message?: string }>;
		throw new Error(error.response?.data?.message || "API error");
	}
	throw new Error("Unknown error");
}

export const shiftRequestsApi = {
	listAvailableShifts: async () => {
		try {
			const res = await api.get("/api/shifts");
			return res.data;
		} catch (err) {
			handleError(err);
		}
	},

	listMyRequests: async ({
		status,
		page,
		limit,
	}: {
		status?: string;
		page?: number;
		limit?: number;
	} = {}) => {
		try {
			const params = Object.fromEntries(
				Object.entries({ status, page, limit }).filter(
					([, value]) => value !== undefined && value !== null && value !== ""
				)
			);
			const res = await api.get("/api/shift-requests/me", {
				params: Object.keys(params).length > 0 ? params : undefined,
			});
			return res.data;
		} catch (err) {
			handleError(err);
		}
	},

	create: async (body: CreateShiftRequestBody) => {
		try {
			const res = await api.post("/api/shift-requests", body);
			return res.data;
		} catch (err) {
			handleError(err);
		}
	},

	remove: async (id: string | number) => {
		try {
			const res = await api.delete(`/api/shift-requests/${id}`);
			return res.data;
		} catch (err) {
			handleError(err);
		}
	},
};
