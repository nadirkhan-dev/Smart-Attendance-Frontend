
import { create } from "zustand";
import { fetchHistoryApi } from "./history.api";
import type { HistoryItem, HistoryApiItem } from "./history.type";

interface HistoryState {
  history: HistoryItem[];
  loading: boolean;
  error: string | null;
  fetchHistory: () => Promise<void>;
}

function calculateDuration(checkIn?: string | null, checkOut?: string | null) {
  if (!checkIn || !checkOut) return undefined;
  return `${checkIn} - ${checkOut}`;
}

export const useHistoryStore = create<HistoryState>((set) => ({
  history: [],
  loading: false,
  error: null,

  fetchHistory: async () => {
    try {
      set({ loading: true, error: null });

      const res = await fetchHistoryApi();

      const normalized: HistoryItem[] = res.data.map(
        (item: HistoryApiItem) => ({
          ...item,
          duration: calculateDuration(item.checkIn, item.checkOut),
          hasReport: Boolean(item.reportId),
        })
      );

      set({ history: normalized, loading: false });
    } catch (err: any) {
      set({
        loading: false,
        error:
          err?.response?.data?.message ||
          err.message ||
          "Failed to fetch history",
      });
    }
  },
}));
