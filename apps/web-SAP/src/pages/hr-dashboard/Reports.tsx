import { Download, Calendar, Users, Clock, Home } from "lucide-react";
import StatsGrid from "../../components/common/StatsGrid";
import WeeklyBreakdownChart from "../../components/hr-dashboard/reports/WeeklyBreakdownChart";
import DepartmentDistributionChart from "../../components/hr-dashboard/reports/DepartmentDistributionChart";
import KeyInsights from "../../components/hr-dashboard/reports/KeyInsights";
import Button from "../../components/common/Button";
import GlobalLoader from "../../components/common/GlobalLoader";
import { useReportsStore } from "../../store/hr-dashboard/reportsStore";
import type { ReportStats } from "../../components/hr-dashboard/types/reportsTypes";

export default function HRReports() {
  const { data, loading } = useReportsStore();

  if (loading || !data) return <GlobalLoader />;

  const reportsStatsConfig = [
    {
      icon: Users,
      label: "Average Attendance",
      value: (s: ReportStats) => `${s.averageAttendance}%`,
      change: (s: ReportStats) => s.averageAttendanceChange,
      color: "bg-blue-500",
    },
    {
      icon: Clock,
      label: "Punctuality Rate",
      value: (s: ReportStats) => `${s.punctualityRate}%`,
      change: (s: ReportStats) => s.punctualityChange,
      color: "bg-green-500",
    },
    {
      icon: Home,
      label: "Remote Workers",
      value: (s: ReportStats) => `${s.remoteWorkers}%`,
      change: (s: ReportStats) => s.remoteChange,
      color: "bg-purple-500",
    },
    {
      icon: Calendar,
      label: "Avg Hours/Week",
      value: (s: ReportStats) => s.avgHoursPerWeek,
      change: (s: ReportStats) => s.hoursChange,
      color: "bg-teal-500",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 px-3 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            Attendance Reports
          </h2>
          <p className="text-sm text-gray-600">
            Weekly overview and analytics
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <Button variant="secondary" className="w-full sm:w-auto">
            <Calendar className="w-4 h-4" />
            Last 7 days
          </Button>
          <Button variant="dark" className="w-full sm:w-auto">
            <Download className="w-4 h-4" />
            Download Report
          </Button>
        </div>
      </div>

      <StatsGrid data={data.stats} config={reportsStatsConfig} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="lg:col-span-2">
          <WeeklyBreakdownChart data={data.weeklyBreakdown} />
        </div>
        <DepartmentDistributionChart
          data={data.departmentDistribution ?? []}
        />
      </div>

      <KeyInsights insights={data.keyInsights} />
    </div>
  );
}
