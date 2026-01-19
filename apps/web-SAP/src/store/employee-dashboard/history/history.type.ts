
export interface HistoryApiItem {
  id: number;
  date: string;
  checkIn?: string | null;
  checkOut?: string | null;
  status: 'on-time' | 'late' | 'wfh' | 'absent';
  location?: string | null;
  reportId?: number | null;
}

export interface HistoryResponse {
  data: HistoryApiItem[];
}

export interface HistoryItem extends HistoryApiItem {
  duration?: string;
  hasReport: boolean;
}
