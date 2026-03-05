import { Download, Calendar, Users, Clock, Home } from "lucide-react";
import StatsGrid from "../../components/common/StatsGrid";
import WeeklyBreakdownChart from "../../components/hr-dashboard/reports/WeeklyBreakdownChart";
import DepartmentDistributionChart from "../../components/hr-dashboard/reports/DepartmentDistributionChart";
import KeyInsights from "../../components/hr-dashboard/reports/KeyInsights";
import Button from "../../components/common/Button";
import { useReportsStore } from "../../store/hr-dashboard/reportsStore";
import type { ReportStats } from "../../components/hr-dashboard/types/reportsTypes";

export default function HRReports() {
  const { data, loading } = useReportsStore();

  if (loading || !data) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <h1 className="text-gray-500">Loading...</h1>
      </div>
    );
  }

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
    <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-10 space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            Attendance Reports
          </h2>
          <p className="text-sm text-gray-600">
            Weekly overview and analytics
          </p>
        </div>

        <div className="flex flex-wrap gap-2 sm:justify-end">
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

      {/* Stats */}
      <StatsGrid data={data.stats} config={reportsStatsConfig} />

      {/* Charts layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">

        {/* Weekly full width until XL */}
        <div className="xl:col-span-2 w-full">
          <WeeklyBreakdownChart data={data.weeklyBreakdown} />
        </div>

        {/* Department always below until XL */}
        <div className="w-full">
          <DepartmentDistributionChart
            data={data.departmentDistribution ?? []}
          />
        </div>

      </div>

      <KeyInsights insights={data.keyInsights} />
    </div>
  );
}
