export type AttendanceStatus = 'Present' | 'Late' | 'Absent' | 'Missing Checkout' | 'Remote';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  name: string;
  employeeCode: string;
  department: string;
  checkIn: string;
  checkOut: string;
  duration: string;
  location: string;
  status: AttendanceStatus;
  date: string; 
}

export interface AttendanceStats {
  totalRecords: number;
  missingCheckoutCount: number;
}