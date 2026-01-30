import { useQuery } from "@tanstack/react-query";
import { fetchHistoryApi } from "./history.api";
import type { HistoryApiItem, HistoryItem } from "./history.type";

const historyKeys = {
	all: ["history"] as const,
};

function calculateDuration(checkIn?: string | null, checkOut?: string | null) {
	if (!checkIn || !checkOut) return undefined;
	const start = new Date(checkIn).getTime();
	const end = new Date(checkOut).getTime();
	const diff = Math.floor((end - start) / 60000);
	const h = Math.floor(diff / 60);
	const m = diff % 60;
	return `${h}h ${m}m`;
}

function normalizeStatus(item: HistoryApiItem): HistoryItem["status"] {
	if (item.workFromHome) return "wfh";
	if (item.status === "LATE") return "late";
	if (item.status === "ABSENT") return "absent";
	return "on-time";
}

function normalize(rows: HistoryApiItem[]): HistoryItem[] {
	return rows.map((item: any) => {
		// force guaranteed string
		const rawDate =
			item.checkInTime ?? item.createdAt ?? new Date().toISOString();

		return {
			id: item.id,

			// always string now
			date: rawDate.split("T")[0],

			checkIn: item.checkInTime
				? new Date(item.checkInTime).toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit",
					})
				: null,

			checkOut: item.checkOutTime
				? new Date(item.checkOutTime).toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit",
					})
				: null,

			location: item.checkInLocation ?? null,

			status: normalizeStatus(item),

			// always string or null
			duration: calculateDuration(item.checkInTime, item.checkOutTime) ?? null,

			hasReport: Boolean(item.notes),
		};
	});
}

export function useHistory() {
	return useQuery({
		queryKey: historyKeys.all,
		queryFn: fetchHistoryApi,
		select: normalize,
		staleTime: 1000 * 60 * 5,
		gcTime: 1000 * 60 * 30,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
	});
}
