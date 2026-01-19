
import { api } from "../../api/axios";
import type { HistoryResponse } from "./history.type";

export const fetchHistoryApi = async (): Promise<HistoryResponse> => {
  const res = await api.get<HistoryResponse>("/api/mobile/history");
  return res.data;
};
