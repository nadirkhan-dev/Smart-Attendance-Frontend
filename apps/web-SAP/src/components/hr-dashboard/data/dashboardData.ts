import type { DashboardData } from '../types/dashboard';
export const mockDashboardData: DashboardData = {
  stats: {
    totalEmployees: 248,
    checkedIn: 186,
    absentToday: 24,
    lateArrivals: 8,
    totalEmployeesChange: 12,
    checkedInPercent: 75,
    absentChange: -3,
    lateChange: -2,
  },
  weeklyAttendance: [
    { day: 'Mon', attendance: 260 },
    { day: 'Tue', attendance: 255 },
    { day: 'Wed', attendance: 250 },
    { day: 'Thu', attendance: 245 },
    { day: 'Fri', attendance: 230 },
    { day: 'Sat', attendance: 130 },
    { day: 'Sun', attendance: 0 },
  ],
  lateArrivals: [
    { id: '1', name: 'John Doe', department: 'Engineering', time: '10:15 AM' },
    { id: '2', name: 'Alice', department: 'Design', time: '10:32 AM' },
    { id: '3', name: 'Tom Rodriguez', department: 'Sales', time: '11:05 AM' },
  ],
  recentCheckIns: [
    { id: '1', name: 'Abdullah', department: 'Engineering', time: '04:45 AM' },
    { id: '2', name: 'Ali Asghar', department: 'Engineering', time: '04:22 AM' },
    { id: '3', name: 'Hafsa Malik', department: 'Engineering', time: '04:03 AM' },
    { id: '4', name: 'John Doe', department: 'Marketing', time: '09:12 AM' },
    { id: '5', name: 'Sara', department: 'Engineering', time: '09:15 AM' },
    { id: '6', name: 'Emily', department: 'Sales', time: '09:18 AM' },
  ],
};