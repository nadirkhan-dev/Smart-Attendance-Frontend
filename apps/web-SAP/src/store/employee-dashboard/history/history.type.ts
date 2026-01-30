export interface HistoryApiItem {
	id: string;
	userId: string;
	checkInTime?: string | null;
	checkOutTime?: string | null;
	checkInLocation?: string | null;
	status: "LATE" | "ABSENT" | "PRESENT";
	workFromHome: boolean;
	notes?: string | null;
	createdAt: string;
}

export interface HistoryResponse {
	success: boolean;
	message: string;
	data: {
		data: HistoryApiItem[];
		pagination: {
			page: number;
			limit: number;
			total: number;
			totalPages: number;
		};
	};
}

export interface HistoryItem {
	id: string;
	date: string;
	checkIn?: string | null;
	checkOut?: string | null;
	location?: string | null;
	status: "on-time" | "late" | "wfh" | "absent";
	duration?: string | null;
	hasReport: boolean;
}
