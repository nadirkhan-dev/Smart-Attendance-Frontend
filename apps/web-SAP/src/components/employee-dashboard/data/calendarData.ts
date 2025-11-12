import type{ AttendanceDay } from '../types/calendar';

export const initialData: AttendanceDay[] = [
  { date: '2025-11-01', status: 'on-time', checkIn: '09:00 AM', checkOut: '06:00 PM', duration: '9h 0m', location: 'HQ Office' },
  { date: '2025-11-02', status: 'on-time', checkIn: '08:45 AM', checkOut: '05:45 PM', duration: '9h 0m', location: 'HQ Office' },
  { date: '2025-11-03', status: 'wfh', checkIn: '09:15 AM', checkOut: '06:15 PM', duration: '9h 0m', location: 'Remote' },
  { date: '2025-11-04', status: 'late', checkIn: '10:15 AM', checkOut: '06:15 PM', duration: '8h 0m', location: 'HQ Office' },
  { date: '2025-11-05', status: 'on-time', checkIn: '08:52 AM', checkOut: '05:45 PM', duration: '8h 53m', location: 'HQ Office', dailyReport: 'Completed project documentation and attended team meeting.' },
  { date: '2025-11-06', status: 'in-progress', checkIn: '09:15 AM', duration: '8h 45m', location: 'HQ Office', dailyReport: 'Current day - in progress' },
];