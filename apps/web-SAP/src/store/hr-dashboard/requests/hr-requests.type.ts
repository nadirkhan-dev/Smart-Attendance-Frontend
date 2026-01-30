export type HrRequestStatus = "PENDING" | "APPROVED" | "REJECTED";
export type HrRequestType = "WFH" | "LEAVE" | "HALF_DAY";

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
}
