import type { LucideIcon } from 'lucide-react';

interface StatConfig<T> {
  icon: LucideIcon;
  label: string;
  value: (data: T) => string | number;
  change?: (data: T) => number | string | null; 
  color: string; 
}

interface Props<T> {
  data: T;
  config: StatConfig<T>[];
}

export default function StatsGrid<T>({ data, config }: Props<T>) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {config.map((stat, index) => {
        const Icon = stat.icon;
        const value = stat.value(data);
        const change = stat.change ? stat.change(data) : null;

        const isPositive = change !== null && typeof change === 'number' ? change > 0 : true;
        const showChangeBadge = change !== null && change !== 0;
        const changeValue = typeof change === 'string' ? change : `${Math.abs(change as number)}%`;

        return (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>

              {showChangeBadge && (
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                    isPositive
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {isPositive ? 'Up' : 'Down'} {changeValue}
                </span>
              )}
            </div>

            <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          </div>
        );
      })}
    </div>
  );
}