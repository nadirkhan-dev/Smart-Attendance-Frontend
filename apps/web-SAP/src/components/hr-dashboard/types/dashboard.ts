export interface Employee {
  id: string;
  name: string;
  department: string;
  time: string;
  avatar?:string
}


export interface HrSummary {
  totalEmployees: number;        // total employees in org
  lateArrivals: number;          // late arrivals today
  missingCheckouts: number;      // missing checkouts today
  pendingWFHRequests?: number;   // optional
  remoteWorkers?: number;        // optional

  // today's attendance status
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

// export interface HrActivity {
//   id: string;
//  
// }

export interface HrActivityUI {
  id: string;
  name: string;
  department: string;
  time: string;
  avatar?: string;
}


export interface HrActivity {
  id: string;
   name: string;
  department: string;
  time: string;
 avatar?: string;
  userId: string;
  checkInTime: string;
  checkOutTime?: string | null;
  lateArrival: boolean;
  missingCheckout: boolean;
  user: {
    id: string;
    name: string;
    department: string;
    email: string;
    avatar:string;
  };
}

export interface HrActivityResponse {
  recentActivity: HrActivity[];
}

export interface HrLateArrival {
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
  lateArrivals: HrLateArrival[];
  recentCheckIns: HrActivityUI[];
}
