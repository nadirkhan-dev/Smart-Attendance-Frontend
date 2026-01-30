export interface HrSummary {
  todayStatus: {
    checkedIn: boolean;
    checkedOut: boolean;
    status: string | null;
    checkInTime: string | null;
    checkOutTime: string | null;
  };
  hoursToday: number;
  monthlyStats: {
    presentDays: number;
    totalHours: number;
    averageHoursPerDay: number;
  };
}
export interface HrTrend {
  date: string;
  present: number;
  late: number;
  absent: number;
}

export interface HrActivity {
  id: string;
  name: string;
  department: string;
  time: string;
  avatar?: string;
}

export interface HrActivityResponse {
  recentActivity: HrActivity[];
}

export interface HrActivityApi {
  success: boolean;
  message: string;
  data: HrActivityResponse;
}
export interface Employee {
  id: string;         
  name: string;
  department: string;
  time: string;
  avatar?: string;
}