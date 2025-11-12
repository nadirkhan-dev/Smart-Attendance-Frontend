export type AttendanceStatus = 'on-time' | 'late' | 'wfh' | 'absent' | 'in-progress';

export interface AttendanceDay {
  date: string; 
  status: AttendanceStatus;
  checkIn?: string;
  checkOut?: string;
  duration?: string;
  location?: string;
  dailyReport?: string;
}

export interface CalendarData {
  currentMonth: string; 
  days: AttendanceDay[];
}