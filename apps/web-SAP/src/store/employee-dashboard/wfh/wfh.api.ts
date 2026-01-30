import { api } from "../../api/axios";
import type { WfhRequest, CreateWfhRequest } from "./wfh.type";

export const wfhApi = {
	listMyRequests: async (): Promise<WfhRequest[]> => {
		const res = await api.get("/api/wfh/me");
		const payload = res.data?.data.data;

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
		const r = res.data.data.data;

		return {
			...r,
			startDate: r.startDate ?? r.date,
			endDate: r.endDate ?? r.startDate ?? r.date,
		};
	},
};
