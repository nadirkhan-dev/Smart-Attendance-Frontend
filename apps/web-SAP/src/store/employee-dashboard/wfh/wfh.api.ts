
import type { WfhRequest, CreateWfhRequest, UpdateWfhStatusRequest } from "./wfh.type";
import { api } from "../../api/axios";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const wfhApi = {
  listMyRequests: () =>
    api.get<ApiResponse<WfhRequest[]>>("/api/wfh/me").then((res) => res.data.data),

  create: (body: CreateWfhRequest) =>
    api.post<ApiResponse<WfhRequest>>("/api/wfh", body).then((res) => res.data.data),

  approveOrReject: (id: string, body: UpdateWfhStatusRequest) =>
    api.patch<ApiResponse<WfhRequest>>(`/api/wfh/${id}/status`, body).then((res) => res.data.data),
};