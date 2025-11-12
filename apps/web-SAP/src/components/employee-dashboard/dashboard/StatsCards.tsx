import { Calendar, Clock, Briefcase } from 'lucide-react';
import type { ElementType } from 'react';
import type { DashboardData } from '../types/dashboard';

interface Props {
  stats: DashboardData['stats'];
}

const colorMap = {
  primary: 'bg-primary text-white',
  orange: 'bg-orange-500 text-white',
  blue: 'bg-blue-500 text-white',
  purple: 'bg-purple-500 text-white',
} as const;

const statsConfig: Array<{
  icon: ElementType;
  label: string;
  getValue: (s: DashboardData['stats']) => string | number;
  color: keyof typeof colorMap;
  badge?: (s: DashboardData['stats']) => string | undefined;
}> = [
  {
    icon: Calendar,
    label: 'Days Present',
    getValue: (s) => `${s.daysPresent.current} / ${s.daysPresent.total}`,
    color: 'primary',
  },
  {
    icon: Clock,
    label: 'Late Arrivals',
    getValue: (s) => `${s.lateArrivals.current} / ${s.lateArrivals.total}`,
    color: 'orange',
    badge: (s) => s.lateArrivals.badge,
  },
  {
    icon: Briefcase,
    label: 'Total Hours',
    getValue: (s) => s.totalHours.value,
    color: 'blue',
    badge: (s) => s.totalHours.badge,
  },
  {
    icon: Briefcase,
    label: 'WFH Days',
    getValue: (s) => `${s.wfhDays.current} / ${s.wfhDays.total}`,
    color: 'purple',
    badge: (s) => s.wfhDays.badge,
  },
];

export default function StatsCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {statsConfig.map((config, index) => {
        const Icon = config.icon;
        const value = config.getValue(stats);
        const badge = config.badge?.(stats);

        return (
          <div
            key={index}
            className="bg-white rounded-xl px-4 py-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-2">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorMap[config.color]}`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              {badge && <span className="text-xs text-gray-600">{badge}</span>}
            </div>
            <p className="text-sm text-gray-500 mt-4">{config.label}</p>
            <p className="text-xl font-medium mt-4">{value}</p>
          </div>
        );
      })}
    </div>
  );
}
