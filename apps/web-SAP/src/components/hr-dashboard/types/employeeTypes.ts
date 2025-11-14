export type EmployeeStatus = 'Checked In' | 'Late' | 'Remote' | 'Absent';

export interface Employee {
  id: string;
  name: string;
  department: string;
  status: EmployeeStatus;
  checkIn: string;
  checkOut: string;
  avatar?: string;
}

export interface EmployeeStats {
  totalEmployees: number;
  departments: string[];
}