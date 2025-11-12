export type AttendanceStatus = 'checked-in' | 'checked-out' | 'not-started';

export interface AttendanceLog {
  id: string;
  date: string;
  timeRange: string;
  duration: string;
  status: 'On Time' | 'Late';
}

export interface DashboardData {
  greeting: string;
  userName: string;
  currentTime: string;
  attendanceStatus: AttendanceStatus;
  checkInTime?: string;
  location?: string;
  timeElapsed?: string;
  stats: {
    daysPresent: { current: number; total: number };
    lateArrivals: { current: number; total: number; badge?: string };
    totalHours: { value: string; badge?: string };
    wfhDays: { current: number; total: number; badge?: string };
  };
  recentActivity: Array<AttendanceLog>;
}