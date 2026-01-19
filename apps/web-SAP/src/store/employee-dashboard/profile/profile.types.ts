export interface MonthlyStats {
  attendanceRate: number;
  daysPresent: number;
  totalHours: number;
  onTimePercentage: number;
  workingDays: number;
}

export interface ProfileUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  contact: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  monthlyStats: MonthlyStats;
}

export interface ProfileResponse {
  success: boolean;
  message: string;
  data: ProfileUser;
}
