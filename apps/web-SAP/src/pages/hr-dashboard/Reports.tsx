import { Download, Calendar } from 'lucide-react';
import StatsCards from '../../components/hr-dashboard/reports/StatsCards';
import WeeklyBreakdownChart from '../../components/hr-dashboard/reports/WeeklyBreakdownChart';
import DepartmentDistributionChart from '../../components/hr-dashboard/reports/DepartmentDistributionChart';
import KeyInsights from '../../components/hr-dashboard/reports/KeyInsights';
import Button from '../../components/common/Button';
import { reportsData } from '../../components/hr-dashboard/data/reportsData';

export default function HRReports() {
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
      <StatsCards stats={reportsData.stats} />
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