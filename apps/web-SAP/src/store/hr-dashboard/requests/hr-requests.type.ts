export type HrRequestStatus = "PENDING" | "APPROVED" | "REJECTED";
export type HrRequestType = "WFH" | "LEAVE" | "HALF_DAY" | "SHIFT";

export interface HrRequest {
	id: string;
	user: {
		id: string;
		name: string;
		email: string;
	};
	type: HrRequestType;
	reason: string;
	startDate: string;
	endDate: string;
	status: HrRequestStatus;
	createdAt: string;
	hrComment?: string;
	actionable?: boolean;
	source?: "wfh" | "shift";
}
