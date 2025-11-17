import type{ ReportsData } from '../types/reportsTypes';

export const reportsData: ReportsData = {
  stats: {
    averageAttendance: 94.2,
    punctualityRate: 91.8,
    remoteWorkers: 18,
    avgHoursPerWeek: 42.5,
    averageAttendanceChange: 2.1,
    punctualityChange: 1.5,
    remoteChange: -3.2,
    hoursChange: 0.8,
  },
  weeklyBreakdown: [
    { day: 'Mon', present: 245, late: 8, absent: 10 },
    { day: 'Tue', present: 248, late: 6, absent: 7 },
    { day: 'Wed', present: 242, late: 10, absent: 9 },
    { day: 'Thu', present: 250, late: 5, absent: 3 },
    { day: 'Fri', present: 238, late: 12, absent: 8 },
  ],
  departmentDistribution: [
    { department: 'Engineering', count: 92, color: '#3b82f6' },
    { department: 'Design', count: 34, color: '#00aa87' },
    { department: 'Product', count: 28, color: '#8b5cf6' },
    { department: 'Marketing', count: 45, color: '#f59e0b' },
    { department: 'Sales', count: 49, color: '#ec4899' },
  ],
  keyInsights: [
    { title: 'Best Day', value: 'Thursday', subtitle: '98.8% attendance' },
    { title: 'Top Department', value: 'Engineering', subtitle: '96.2% on-time rate' },
    { title: 'Trend', value: 'Improving', subtitle: '+2.3% vs last week' },
  ],
};