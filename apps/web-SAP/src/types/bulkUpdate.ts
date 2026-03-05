export type UserStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";

export interface BulkUpdatePayload {
	updates: {
		id: string; // USER ID
		data: {
			department?: string;
			location?: string;
			status?: UserStatus;
			role?: string;
		};
	}[];
}
