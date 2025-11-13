import type{ HistoryEntry, HistoryStats } from '../types/history';

export const historyData: HistoryEntry[] = [
  { id: '1', date: '2025-11-06', checkIn: '09:15 AM', checkOut: '06:00 PM', duration: '8h 45m', location: 'HQ Office', status: 'on-time', hasReport: true },
  { id: '2', date: '2025-11-05', checkIn: '08:52 AM', checkOut: '05:45 PM', duration: '8h 53m', location: 'HQ Office', status: 'on-time', hasReport: true },
  { id: '3', date: '2025-11-04', checkIn: '10:15 AM', checkOut: '06:15 PM', duration: '8h 0m', location: 'HQ Office', status: 'late', hasReport: true },
  { id: '4', date: '2025-11-03', checkIn: '09:00 AM', checkOut: '05:30 PM', duration: '8h 30m', location: 'Remote', status: 'wfh', hasReport: true },
  { id: '5', date: '2025-11-02', checkIn: '08:55 AM', checkOut: '05:45 PM', duration: '8h 50m', location: 'HQ Office', status: 'on-time', hasReport: true },
  { id: '6', date: '2025-11-01', checkIn: '09:00 AM', checkOut: '05:30 PM', duration: '8h 30m', location: 'HQ Office', status: 'on-time', hasReport: true },
  { id: '7', date: '2025-10-31', checkIn: null, checkOut: null, duration: null, location: null, status: 'absent', hasReport: false },
  { id: '8', date: '2025-10-30', checkIn: '09:10 AM', checkOut: '05:40 PM', duration: '8h 30m', location: 'HQ Office', status: 'on-time', hasReport: true },
];

export const historyStats: HistoryStats = {
  totalRecords: 8,
  attendanceRate: 87.5,
  totalHours: 56.0,
  reportsSubmitted: 7,
};