export type AttendanceStatus = 'on-time' | 'late' | 'wfh' | 'absent';

export interface HistoryEntry {
  id: string;
  date: string; 
  checkIn: string | null;
  checkOut: string | null;
  duration: string | null;
  location: string | null;
  status: AttendanceStatus;
  hasReport: boolean;
}

export interface HistoryStats {
  totalRecords: number;
  attendanceRate: number;
  totalHours: number;
  reportsSubmitted: number;
}