export interface ReportStats {
  averageAttendance: number;
  punctualityRate: number;
  remoteWorkers: number;
  avgHoursPerWeek: number;
  averageAttendanceChange: number;
  punctualityChange: number;
  remoteChange: number;
  hoursChange: number;
}

export interface WeeklyBreakdown {
  day: string;
  present: number;
  late: number;
  absent: number;
}

export interface DepartmentDistribution {
  department: string;
  count: number;
  color: string;
}

export interface KeyInsight {
  title: string;
  value: string;
  subtitle: string;
}

export interface ReportsData {
  stats: ReportStats;
  weeklyBreakdown: WeeklyBreakdown[];
  departmentDistribution: DepartmentDistribution[];
  keyInsights: KeyInsight[];
}