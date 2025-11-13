export interface ProfileData {
  name: string;
  title: string;
  department: string;
  email: string;
  phone: string;
  office: string;
  employeeId: string;
  joinDate: string; 
  emergencyContact: {
    name: string;
    phone: string;
  };
  stats: {
    attendanceRate: number;
    daysPresent: number;
    totalDays: number;
    totalHours: number;
    onTimeRate: number;
  };
}