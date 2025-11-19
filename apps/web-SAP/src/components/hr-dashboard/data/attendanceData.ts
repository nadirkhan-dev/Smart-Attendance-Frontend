
import type { AttendanceRecord, AttendanceStats } from "../types/attendanceTypes";

export const attendanceStats: AttendanceStats = {
  totalRecords: 8,
  missingCheckoutCount: 2,
};

export const attendanceData: AttendanceRecord[] = [
  {
    id: '1',
    employeeId: 'EMP-001',
    name: 'Alex Thompson',
    employeeCode: 'EMP-001',
    department: 'Engineering',
    checkIn: '08:45 AM',
    checkOut: '05:30 PM',
    duration: '8h 45m',
    location: 'HQ Office',
    status: 'Present',
    date: '2025-11-17',
  },
  {
    id: '2',
    employeeId: 'EMP-002',
    name: 'Maria Garcia',
    employeeCode: 'EMP-002',
    department: 'Design',
    checkIn: '08:52 AM',
    checkOut: '05:45 PM',
    duration: '8h 53m',
    location: 'HQ Office',
    status: 'Present',
    date: '2025-11-17',
  },
  {
    id: '3',
    employeeId: 'EMP-003',
    name: 'James Wilson',
    employeeCode: 'EMP-003',
    department: 'Product',
    checkIn: '10:15 AM',
    checkOut: '-',
    duration: '-',
    location: 'HQ Office',
    status: 'Late',
    date: '2025-11-17',
  },
  {
    id: '4',
    employeeId: 'EMP-004',
    name: 'Emily Chen',
    employeeCode: 'EMP-004',
    department: 'Marketing',
    checkIn: '09:12 AM',
    checkOut: '-',
    duration: '-',
    location: 'Remote',
    status: 'Missing Checkout',
    date: '2025-11-17',
  },
  {
    id: '5',
    employeeId: 'EMP-005',
    name: 'David Park',
    employeeCode: 'EMP-005',
    department: 'Engineering',
    checkIn: '09:15 AM',
    checkOut: '06:00 PM',
    duration: '8h 45m',
    location: 'HQ Office',
    status: 'Present',
    date: '2025-11-17',
  },
];

export const departmentList = [
  "Engineering",
  "Design",
  "Product",
  "Marketing",
];

export const locationList = [
  "HQ Office",
  "Remote",
];