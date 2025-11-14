export interface Employee {
  id: string;
  name: string;
  department: string;
  time: string;
  avatar?: string;
}

export interface DashboardStats {
  totalEmployees: number;
  checkedIn: number;
  absentToday: number;
  lateArrivals: number;
  totalEmployeesChange: number;
  checkedInPercent: number;
  absentChange: number;
  lateChange: number;
}

export interface AttendanceData {
  day: string;
  attendance: number;
}

export interface DashboardData {
  stats: DashboardStats;
  weeklyAttendance: AttendanceData[];
  lateArrivals: Employee[];
  recentCheckIns: Employee[];
}