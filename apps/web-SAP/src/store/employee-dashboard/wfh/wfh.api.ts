import { api } from "../../api/axios";
import type { WfhRequest, CreateWfhRequest } from "./wfh.type";

function extractPayload(data: any) {
	return data?.data?.data ?? data?.data ?? data;
}

export const wfhApi = {
	listMyRequests: async (): Promise<WfhRequest[]> => {
		const res = await api.get("/api/wfh/me");
		const payload = extractPayload(res.data);

		const list = Array.isArray(payload)
			? payload
			: Array.isArray(payload?.items)
				? payload.items
				: Array.isArray(payload?.rows)
					? payload.rows
					: [];

		return list.map((r: any) => ({
			...r,
			startDate: r.startDate ?? r.date,
			endDate: r.endDate ?? r.startDate ?? r.date,
		}));
	},

	create: async (body: CreateWfhRequest): Promise<WfhRequest> => {
		const res = await api.post("/api/wfh", body);
		const r = extractPayload(res.data);

		if (!r || typeof r !== "object") {
			throw new Error("Invalid WFH create response");
		}

		return {
			...r,
			startDate: r.startDate ?? r.date,
			endDate: r.endDate ?? r.startDate ?? r.date,
		};
	},
};
