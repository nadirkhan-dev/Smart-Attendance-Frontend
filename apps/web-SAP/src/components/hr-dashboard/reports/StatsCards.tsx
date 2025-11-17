import { Users, Clock, Home, Calendar } from 'lucide-react';
import type { ReportStats } from '../types/reportsTypes';

interface Props {
  stats: ReportStats;
}

const statsConfig = [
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

export default function StatsCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statsConfig.map((config, index) => {
        const Icon = config.icon;
        const value = config.value(stats);
        const change = config.change(stats);
        const isPositive = change > 0;

        return (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${config.color} rounded-lg flex items-center justify-center`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1 ${
                  isPositive
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {isPositive ? 'Up' : 'Down'} {Math.abs(change)}%
              </span>
            </div>
            <p className="text-sm text-gray-600">{config.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          </div>
        );
      })}
    </div>
  );
}