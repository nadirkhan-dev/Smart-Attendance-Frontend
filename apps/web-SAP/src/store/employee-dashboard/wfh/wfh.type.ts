
export interface WfhRequest {
  id: string;
  startDate?: string;
  endDate?: string;
  reason: string;
  type: "FULL_DAY" | "HALF_DAY";
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  updatedAt: string;
  comment?: string; // Added for HR feedback if applicable
}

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