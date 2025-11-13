import { format } from 'date-fns';
import type { DashboardData } from '../types/dashboard';

const now = new Date();
const currentHour = now.getHours();

export const dashboardData: DashboardData = {
  greeting: currentHour < 12 ? 'Good morning' : currentHour < 17 ? 'Good afternoon' : 'Good evening',
  userName: 'John Doe',
  currentTime: format(now, 'hh:mm a'),
attendanceStatus: 'not-started',
  checkInTime: '09:15 AM',
  location: 'HQ Office',
  timeElapsed: '6h 23m',
  stats: {
    daysPresent: { current: 5, total: 5  },
    lateArrivals: { current: 1, total: 5, badge: '1 time' },
    totalHours: { value: '42.5h', badge: 'This week' },
    wfhDays: { current: 1, total: 5, badge: 'Approved' },
  },
  recentActivity: [
    {
      id: '1',
      date: 'Nov 6, 2025',
      timeRange: '09:15 AM - 06:00 PM',
      duration: '8h 45m',
      status: 'On Time',
    },
    {
      id: '2',
      date: 'Nov 5, 2025',
      timeRange: '08:52 AM - 05:45 PM',
      duration: '8h 53m',
      status: 'On Time',
    },
    {
      id: '3',
      date: 'Nov 4, 2025',
      timeRange: '10:15 AM - 06:15 PM',
      duration: '8h 0m',
      status: 'Late',
    },
  ],
};