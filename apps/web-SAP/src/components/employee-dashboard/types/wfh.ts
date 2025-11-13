export type WFHStatus = 'approved' | 'pending' | 'rejected';

export interface WFHRequest {
  id: string;
  date: string; 
  reason: string;
  submittedOn: string; 
  status: WFHStatus;
  hrFeedback?: string;
}