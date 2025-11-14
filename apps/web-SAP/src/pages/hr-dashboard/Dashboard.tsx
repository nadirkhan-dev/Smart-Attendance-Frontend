import StatsCards from '../../components/hr-dashboard/dashboard/StatsCards';
import WeeklyAttendanceChart from '../../components/hr-dashboard/dashboard/WeeklyAttendanceChart';
import EmployeeList from '../../components/hr-dashboard/dashboard/EmployeeList';
import { mockDashboardData } from '../../components/hr-dashboard/data/dashboardData';
import type { DashboardData } from '../../components/hr-dashboard/types/dashboard';

export default function HRDashboard() {
  const data: DashboardData = mockDashboardData;

  return (
    <div className="space-y-6">
      <StatsCards stats={data.stats} />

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
