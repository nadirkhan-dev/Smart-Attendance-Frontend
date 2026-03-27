export type ShiftsTabId = "myShift" | "requestChange" | "myRequests";

export type ShiftOption = "evening" | "night" | null;

export type ShiftRequestStatus = "pending" | "approved" | "rejected";
export type RequestStatus = "all" | ShiftRequestStatus;

export type ShiftRequest = {
	id: number;
	status: ShiftRequestStatus;
	requestedOn: string;
	from: { name: string; time: string };
	to: { name: string; time: string };
	effectiveFrom: string;
};
