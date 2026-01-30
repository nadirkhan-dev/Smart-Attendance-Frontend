import { Calendar, Clock, Briefcase } from "lucide-react";
import type { ElementType } from "react";
import type { HomeStats } from "../types/attendanceStatus";

interface Props {
  stats: HomeStats;
}

const colorMap = {
  primary: "bg-primary text-white",
  orange: "bg-orange-500 text-white",
  blue: "bg-blue-500 text-white",
  purple: "bg-purple-500 text-white",
} as const;

const statsConfig: Array<{
  icon: ElementType;
  label: string;
  getValue: (s: HomeStats) => string;
  color: keyof typeof colorMap;
  badge?: (s: HomeStats) => string | undefined;
}> = [
    {
      icon: Calendar,
      label: "Days Present",
      getValue: (s) => `${s.daysPresent.current} / ${s.daysPresent.total}`,
      color: "primary",
    },
    {
      icon: Clock,
      label: "Total Hours",
      getValue: (s) => s.totalHours.value,
      color: "orange",
      badge: (s) => s.totalHours.badge,
    },
    {
      icon: Clock,
      label: "Today Hours",
      getValue: (s) => s.todayHours.value,
      color: "blue",
      badge: (s) => s.todayHours.badge,
    },
    {
      icon: Briefcase,
      label: "Average / Day",
      getValue: (s) => s.averagePerDay.value,
      color: "purple",
      badge: (s) => s.averagePerDay.badge,
    },
  ];

export default function StatsCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {statsConfig.map((config, index) => {
        const Icon = config.icon;
        const value = config.getValue(stats);
        const badge = config.badge?.(stats);

        return (
          <div
            key={index}
            className="bg-white rounded-xl px-4 py-4 sm:py-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-2">
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center ${colorMap[config.color]}`}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>

              {badge && (
                <span className="text-xs text-gray-600 whitespace-nowrap">
                  {badge}
                </span>
              )}
            </div>

            <p className="text-sm text-gray-500 mt-3 sm:mt-4">
              {config.label}
            </p>

            <p className="text-lg sm:text-xl font-medium mt-2 sm:mt-4">
              {value}
            </p>
          </div>
        );
      })}
    </div>
  );
}

