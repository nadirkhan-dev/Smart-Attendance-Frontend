
export type AttendanceStatusType =
  | "not-started"
  | "checked-in"
  | "checked-out";

export interface AttendanceStatusData {
  attendanceStatus: AttendanceStatusType;
  checkInTime?: string;
  isSteppedOut: boolean;
  location: string;
}


export interface MobileHomeStats {
  daysPresent: number;
  totalDays: number;
  totalHours: number;
  todayHours: number;
  averageHours: number;
}
export interface AttendanceLog {
  id: string;
  date: string;
  timeRange: string;
  duration: string;
  status: "Late" | "On Time";
}

export interface HomeStats {
  daysPresent: {
    current: number;
    total: number;
  };
  totalHours: {
    value: string;
    badge?: string;
  };
  todayHours: {
    value: string;
    badge?: string;
  };
  averagePerDay: {
    value: string;
    badge?: string;
  };
}
