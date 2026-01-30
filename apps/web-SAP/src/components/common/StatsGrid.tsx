import type { LucideIcon } from 'lucide-react';
import { TrendingDown, TrendingUp } from 'lucide-react';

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
    <div
      className="
        grid
        grid-cols-2
        sm:grid-cols-2
        md:grid-cols-2
        lg:grid-cols-4
        gap-3 sm:gap-4 md:gap-6
      "
    >
      {config.map((stat, index) => {
        const Icon = stat.icon;
        const value = stat.value(data);
        const change = stat.change ? stat.change(data) : null;

        const isPositive =
          change !== null && typeof change === "number" ? change > 0 : true;
        const showChangeBadge = change !== null && change !== 0;
        const changeValue =
          typeof change === "string" ? change : `${Math.abs(change as number)}%`;

        return (
          <div
            key={index}
            className="
              bg-white
              p-3 sm:p-4
              rounded-xl sm:rounded-2xl
              border border-gray-200
              hover:shadow-lg
              transition-shadow duration-200
            "
          >
            <div className="flex items-center justify-between mb-2 sm:mb-4">
              <div
                className={`
                  w-9 h-9 sm:w-10 sm:h-10
                  ${stat.color}
                  rounded-lg sm:rounded-xl
                  flex items-center justify-center
                `}
              >
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>

              {showChangeBadge && (
                <span
                  className={`
                    text-[10px] sm:text-xs
                    font-semibold
                    px-2 py-0.5 sm:px-2.5 sm:py-1
                    rounded-full
                    flex items-center gap-1
                    ${isPositive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                    }
                  `}
                >
                  {isPositive ? (
                    <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                  ) : (
                    <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" />
                  )}
                  {changeValue}
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-gray-600 font-medium truncate">
              {stat.label}
            </p>
            <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1 sm:mt-2">
              {value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
