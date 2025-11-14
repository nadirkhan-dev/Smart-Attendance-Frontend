import type { Employee, EmployeeStats } from "../types/employeeTypes";

export const employeeStats: EmployeeStats = {
  totalEmployees: 12,
  departments: ['All Departments', 'Engineering', 'Design', 'Product', 'Marketing', 'Sales'],
};

export const employeeData: Employee[] = [
  { id: '1', name: 'Alex Thompson', department: 'Engineering', status: 'Checked In', checkIn: '08:45 AM', checkOut: '-' },
  { id: '2', name: 'Maria Garcia', department: 'Design', status: 'Checked In', checkIn: '08:52 AM', checkOut: '-' },
  { id: '3', name: 'James Wilson', department: 'Product', status: 'Late', checkIn: '10:15 AM', checkOut: '-' },
  { id: '4', name: 'Emily Chen', department: 'Marketing', status: 'Checked In', checkIn: '09:12 AM', checkOut: '-' },
  { id: '5', name: 'David Park', department: 'Engineering', status: 'Checked In', checkIn: '09:15 AM', checkOut: '-' },
  { id: '6', name: 'Sarah Johnson', department: 'Sales', status: 'Remote', checkIn: '09:00 AM', checkOut: '-' },
  { id: '7', name: 'Michael Brown', department: 'Engineering', status: 'Late', checkIn: '10:32 AM', checkOut: '-' },
  { id: '8', name: 'Lisa Anderson', department: 'Design', status: 'Checked In', checkIn: '08:58 AM', checkOut: '-' },
  { id: '9', name: 'Tom Rodriguez', department: 'Sales', status: 'Absent', checkIn: '-', checkOut: '-' },
  { id: '10', name: 'Rachel Kim', department: 'Product', status: 'Checked In', checkIn: '09:05 AM', checkOut: '-' },
  { id: '11', name: 'Brian Lee', department: 'Marketing', status: 'Remote', checkIn: '09:30 AM', checkOut: '-' },
  { id: '12', name: 'Olivia Chen', department: 'Engineering', status: 'Checked In', checkIn: '08:40 AM', checkOut: '-' },
];