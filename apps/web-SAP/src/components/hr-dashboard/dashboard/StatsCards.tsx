import { Users, Clock, AlertCircle, Calendar } from 'lucide-react';
import type { DashboardStats } from '../types/dashboard';
interface Props {
  stats: DashboardStats;
}

const statsConfig = [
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
];

export default function StatsCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statsConfig.map((config, index) => {
        const Icon = config.icon;
        const value = config.value(stats);
        const change = config.change(stats);
        const isPositive = typeof change === 'number' ? change > 0 : true;
        const isPercent = typeof change === 'string' && change.includes('%');

        return (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl  border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${config.color} rounded-lg flex items-center justify-center`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <span
                className={`text-xs font-medium flex items-center gap-1 bg-gray-100 px-2 py-1 rounded ${
                  isPositive ? 'text-primary' : 'text-red-600'
                }`}
              >
                {isPositive ? '↑' : '↓'} {Math.abs(change as number)}{isPercent ? '' : ''}
                {isPercent && '%'}
              </span>
            </div>
            <p className="text-sm text-gray-600">{config.label}</p>
            <p className="text-xl font-medium text-gray-900 mt-4">{value}</p>
          </div>
        );
      })}
    </div>
  );
}