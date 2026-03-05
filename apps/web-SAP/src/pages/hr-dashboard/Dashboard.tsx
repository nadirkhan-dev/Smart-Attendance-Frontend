import WeeklyAttendanceChart from "../../components/hr-dashboard/dashboard/WeeklyAttendanceChart";
import EmployeeList from "../../components/hr-dashboard/dashboard/EmployeeList";
import { Users, Clock, AlertCircle, Calendar } from "lucide-react";
import StatsGrid from "../../components/common/StatsGrid";
import type { DashboardStats } from "../../components/hr-dashboard/types/dashboard";
import GlobalLoader from "../../components/common/GlobalLoader";
import { useHrDashboard } from "../../store/hr-dashboard/hrDashboard.store";

export default function HRDashboard() {
  const { data, isLoading } = useHrDashboard("week");

  if (isLoading || !data) return <GlobalLoader />;

  const dashboardStatsConfig = [
    {
      icon: Users,
      label: "Total Employees",
      value: (s: DashboardStats) => s.totalEmployees,
      change: (s: DashboardStats) => s.totalEmployeesChange,
      color: "bg-blue-500",
    },
    {
      icon: Clock,
      label: "Checked In",
      value: (s: DashboardStats) => s.checkedIn,
      change: (s: DashboardStats) => `${s.checkedInPercent}%`,
      color: "bg-primary",
    },
    {
      icon: AlertCircle,
      label: "Absent Today",
      value: (s: DashboardStats) => s.absentToday,
      change: (s: DashboardStats) => s.absentChange,
      color: "bg-orange-500",
    },
    {
      icon: Calendar,
      label: "Late Arrivals",
      value: (s: DashboardStats) => s.lateArrivals,
      change: (s: DashboardStats) => s.lateChange,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="space-y-6 px-1 sm:px-2 md:px-0">
      <StatsGrid data={data.stats} config={dashboardStatsConfig} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="w-full lg:col-span-2 min-h-[300px]">
          <WeeklyAttendanceChart
            data={data.weeklyAttendance}
            totalEmployees={data.stats.totalEmployees}
          />
        </div>

        {/* Late Arrivals List with inner scroll */}
        <div className="w-full lg:col-span-1 min-h-[300px]">
          <EmployeeList
            employees={data.lateArrivals}
            title="Late Arrivals"
            subtitle="Today"
            className="max-h-[400px] overflow-y-auto"
          />

        </div>
      </div>

      {/* Recent Check-ins */}
      <div className="w-full overflow-x-auto">
        <EmployeeList
          employees={data.recentCheckIns}
          title="Recent Check-ins"
          subtitle="Latest activity"
        />
      </div>
    </div>
  );
}
