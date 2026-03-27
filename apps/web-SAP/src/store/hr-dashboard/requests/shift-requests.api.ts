import { api } from "../../api/axios";

type ApiRecord = Record<string, unknown>;

function isRecord(value: unknown): value is ApiRecord {
	return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function unwrapArray(payload: unknown): unknown[] {
	if (Array.isArray(payload)) return payload;
	if (!isRecord(payload)) return [];

	const data1 = payload["data"];
	if (Array.isArray(data1)) return data1;
	if (isRecord(data1)) {
		const data2 = data1["data"];
		if (Array.isArray(data2)) return data2;
		if (isRecord(data2)) {
			const data3 = data2["data"];
			if (Array.isArray(data3)) return data3;
		}
	}

	return [];
}

export const shiftRequestsApi = {
	listAll: async (params?: {
		status?: string;
		page?: number;
		limit?: number;
	}): Promise<unknown[]> => {
		const fetchPath = async (path: string) => {
			const res = await api.get(path, { params });
			return unwrapArray(res.data);
		};

		try {
			return await fetchPath("/api/shift-requests");
		} catch (error: any) {
			const status = error?.response?.status;
			if (status === 404) {
				return await fetchPath("/api/shift-requests");
			}
			throw error;
		}
	},

	review: async (
		id: string,
		input: { status: "APPROVED" | "REJECTED"; hrFeedback?: string }
	) => {
		const putPath = async (path: string) => {
			const res = await api.put(`${path}/${id}/review`, input);
			return res.data?.data?.data ?? res.data?.data ?? res.data;
		};

		try {
			return await putPath("/api/shift-requests");
		} catch (error: any) {
			const status = error?.response?.status;
			if (status === 404) {
				return await putPath("/api/shift-requests");
			}
			throw error;
		}
	},
};
