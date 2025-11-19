import { Download, Calendar, Users, Clock, Home } from 'lucide-react';
import WeeklyBreakdownChart from '../../components/hr-dashboard/reports/WeeklyBreakdownChart';
import DepartmentDistributionChart from '../../components/hr-dashboard/reports/DepartmentDistributionChart';
import KeyInsights from '../../components/hr-dashboard/reports/KeyInsights';
import Button from '../../components/common/Button';
import { reportsData } from '../../components/hr-dashboard/data/reportsData';
import type{ ReportStats } from '../../components/hr-dashboard/types/reportsTypes';
import StatsGrid from '../../components/common/StatsGrid';

export default function HRReports() {
  const reportsStatsConfig = [
  {
    icon: Users,
    label: 'Average Attendance',
    value: (s: ReportStats) => `${s.averageAttendance}%`,
    change: (s: ReportStats) => s.averageAttendanceChange,
    color: 'bg-blue-500',
  },
  {
    icon: Clock,
    label: 'Punctuality Rate',
    value: (s: ReportStats) => `${s.punctualityRate}%`,
    change: (s: ReportStats) => s.punctualityChange,
    color: 'bg-green-500',
  },
  {
    icon: Home,
    label: 'Remote Workers',
    value: (s: ReportStats) => `${s.remoteWorkers}%`,
    change: (s: ReportStats) => s.remoteChange,
    color: 'bg-purple-500',
  },
  {
    icon: Calendar,
    label: 'Avg Hours/Week',
    value: (s: ReportStats) => s.avgHoursPerWeek,
    change: (s: ReportStats) => s.hoursChange,
    color: 'bg-teal-500',
  },
];
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Attendance Reports</h2>
          <p className="text-sm text-gray-600">Weekly overview and analytics</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary">
            <Calendar className="w-4 h-4" />
            Last 7 days
          </Button>
          <Button variant="dark">
            <Download className="w-4 h-4" />
            Download Report
          </Button>
        </div>
      </div>
<StatsGrid data={reportsData.stats} config={reportsStatsConfig} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
        <div className="lg:col-span-2">
          <WeeklyBreakdownChart data={reportsData.weeklyBreakdown} />
        </div>
        <DepartmentDistributionChart data={reportsData.departmentDistribution} />
      </div>
      <KeyInsights insights={reportsData.keyInsights} />
    </div>
  );
}