import { api } from "../../api/axios";
import type { HistoryApiItem, HistoryResponse } from "./history.type";

export const fetchHistoryApi = async (): Promise<HistoryApiItem[]> => {
	const res = await api.get<HistoryResponse>("/api/mobile/history");
	return res.data.data.data;
};
