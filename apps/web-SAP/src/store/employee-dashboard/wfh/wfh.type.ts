export type WfhRequest = {
	id: string;
	userId: string;

	startDate: string;
	endDate?: string | null;

	reason: string;
	status: "PENDING" | "APPROVED" | "REJECTED";

	approvedBy?: string | null;
	approvedAt?: string | null;

	createdAt: string;
	updatedAt: string;
	comment?: string;
	attachments?: string[];
};

export interface CreateWfhRequest {
	startDate?: string;
	endDate?: string;
	reason: string;
	type?: "FULL_DAY" | "HALF_DAY";
}

export interface UpdateWfhStatusRequest {
	status: "APPROVED" | "REJECTED";
	comment?: string;
}

export type WFHModalOutput = CreateWfhRequest;
