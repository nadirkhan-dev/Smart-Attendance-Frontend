import { useEffect, useState } from 'react';
import WeeklyAttendanceChart from '../../components/hr-dashboard/dashboard/WeeklyAttendanceChart';
import EmployeeList from '../../components/hr-dashboard/dashboard/EmployeeList';
import { mockDashboardData } from '../../components/hr-dashboard/data/dashboardData';
import type { DashboardData, DashboardStats } from '../../components/hr-dashboard/types/dashboard';
import { Users, Clock, AlertCircle, Calendar } from 'lucide-react';
import StatsGrid from '../../components/common/StatsGrid';

export default function HRDashboard() {
  const [data, setData] = useState<DashboardData>(mockDashboardData);

useEffect(() => {
  const handler = (event_: Event) => {
    const customEvent = event_ as CustomEvent<unknown>;
    const results = customEvent.detail;

    if (!Array.isArray(results) || results.length === 0) {
      setData(mockDashboardData);
      return;
    }

    const names = (results)
      .filter((item): item is { name: string } =>
        typeof item === 'object' && item !== null && 'name' in item && typeof (item as { name: unknown }).name === 'string'
      )
      .map(item => item.name);

    if (names.length === 0) {
      setData(mockDashboardData);
      return;
    }

    setData({
      ...mockDashboardData,
      lateArrivals: mockDashboardData.lateArrivals.filter(emp => names.includes(emp.name)),
      recentCheckIns: mockDashboardData.recentCheckIns.filter(emp => names.includes(emp.name)),
    });
  };

  window.addEventListener('global-search', handler);
  return () => window.removeEventListener('global-search', handler);
}, []);
  const dashboardStatsConfig = [
    {
      icon: Users,
      label: 'Total Employees',
      value: (s: DashboardStats) => s.totalEmployees,
      change: (s: DashboardStats) => s.totalEmployeesChange,
      color: 'bg-blue-500',
    },
    {
      icon: Clock,
      label: 'Checked In',
      value: (s: DashboardStats) => s.checkedIn,
      change: (s: DashboardStats) => `${s.checkedInPercent}%`,
      color: 'bg-primary',
    },
    {
      icon: AlertCircle,
      label: 'Absent Today',
      value: (s: DashboardStats) => s.absentToday,
      change: (s: DashboardStats) => s.absentChange,
      color: 'bg-orange-500',
    },
    {
      icon: Calendar,
      label: 'Late Arrivals',
      value: (s: DashboardStats) => s.lateArrivals,
      change: (s: DashboardStats) => s.lateChange,
      color: 'bg-purple-500',
    },
  ]

  return (
    <div className="space-y-6">
      <StatsGrid data={data.stats} config={dashboardStatsConfig} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WeeklyAttendanceChart data={data.weeklyAttendance} />
        </div>
        <EmployeeList
          employees={data.lateArrivals}
          title="Late Arrivals"
          subtitle="Today"
        />
      </div>

      <EmployeeList
        employees={data.recentCheckIns}
        title="Recent Check-ins"
        subtitle="Latest activity"
      />
    </div>
  );
}
