import { api } from "../../api/axios";
import type { HrRequest } from "./hr-requests.type";

export const hrRequestsApi = {
	listAll: async (): Promise<HrRequest[]> => {
		const res = await api.get("/api/wfh");
		return res.data.data.data;
	},

	updateStatus: async (
		id: string,
		status: "APPROVED" | "REJECTED",
		comment?: string
	) => {
		const action = status === "APPROVED" ? "approve" : "reject";
		const res = await api.put(`/api/wfh/${id}/${action}`, {
			status,
			comment,
		});
		return res.data.data.data;
	},
};
