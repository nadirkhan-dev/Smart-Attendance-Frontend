import { api } from "../../api/axios";
import type { HrRequest } from "./hr-requests.type";

export const hrRequestsApi = {
  listAll: async (): Promise<HrRequest[]> => {
    const res = await api.get("/api/attendance/wfh-requests");
    return res.data.data.data;
  },

  updateStatus: async (
    id: string,
    status: "APPROVED" | "REJECTED",
    comment?: string
  ) => {
    const res = await api.put(
      `/api/attendance/wfh-request/${id}`,
      {
        status,
        comment,
      }
    );
    return res.data.data.data;
  },
};
